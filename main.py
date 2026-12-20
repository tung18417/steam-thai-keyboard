import decky


class Plugin:
    # No backend logic yet: everything runs in the frontend (Steam UI).
    async def _main(self):
        decky.logger.info("Thai Keyboard backend started")

    async def _unload(self):
        decky.logger.info("Thai Keyboard backend unloaded")

    async def _uninstall(self):
        pass
