"""Optional, real HazyResearch XSum inference. Not a chat model."""
import contextlib
import json
import os
from pathlib import Path
import sys
from types import SimpleNamespace

root = Path(os.environ["NCM_ROOT"]).resolve()
sys.path.insert(0, str(root))
os.chdir(root)
with contextlib.redirect_stdout(sys.stderr):
    import torch
    from omegaconf import OmegaConf
    from utils.generation import Generator
    if not torch.cuda.is_available():
        raise RuntimeError("The upstream NCM inference runtime requires CUDA")
    config = OmegaConf.load(root / "config/eval/xsum.yaml")
    options = SimpleNamespace(kv_cache=False, resize_matmul=False, compile=False,
                              cuda_graphs=False, precision=os.getenv("NCM_PRECISION", "bf16"))
    checkpoints = Path(os.getenv("NCM_CHECKPOINTS", str(root / "artifacts/xsum"))).resolve()
    runtime = Generator(config, checkpoints, options)
    prefix_len = int(config.model.prefix_len)
for line in sys.stdin:
    try:
        req = json.loads(line)
        with contextlib.redirect_stdout(sys.stderr):
            ids = runtime.tokenizer.pre_tokenizer.encode(req["text"])
            prefix = ids[:prefix_len]
            prefix += [runtime.pad] * (prefix_len - len(prefix))
            tokens = runtime.generate_tokens(torch.tensor([prefix], dtype=torch.long, device="cuda"))
            result = {"text": runtime.decode(tokens[0].tolist()), "truncated": len(ids) > prefix_len}
        print(json.dumps(result, ensure_ascii=False), flush=True)
    except Exception as exc:
        print(json.dumps({"error": str(exc)}), flush=True)
