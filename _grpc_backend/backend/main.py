import asyncio
import grpc
import sys

import grpc_import_fix

from api.rpc.registry import register_rpc_services
from infrastructure.db.registry import register_database, close_database_connections
from infrastructure.di import register_di
from config import TORTOISE_ORM


async def serve():
    server = grpc.aio.server()
    register_rpc_services(server=server)
    register_di()
    await register_database(tortoise_config=TORTOISE_ORM)

    listen_addr = "[::]:50051"
    server.add_insecure_port(listen_addr)
    await server.start()
    print(f"Server started on {listen_addr}")
    try:
        await server.wait_for_termination()
    except (asyncio.CancelledError, KeyboardInterrupt):
        print("\nShutting down gRPC server...")
    finally:
        print("Closing database connections...")
        await close_database_connections()
        await server.stop(grace=None)


if __name__ == "__main__":
    try:
        asyncio.run(serve())
    except KeyboardInterrupt:
        pass
    finally:
        print("gRPC server shutdown.")
        sys.exit(0)
