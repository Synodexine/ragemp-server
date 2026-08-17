import sys
from pathlib import Path

# Generated gRPC modules use imports relative to the protobuf output directory.
sys.path.insert(
    0,
    str(Path(__file__).parent / "api" / "rpc" / "protobuf"),
)
