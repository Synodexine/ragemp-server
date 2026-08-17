from tortoise import Tortoise


async def register_database(tortoise_config):
    await Tortoise.init(config=tortoise_config)


async def close_database_connections():
    await Tortoise.close_connections()
