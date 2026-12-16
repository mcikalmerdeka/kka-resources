"""Logger for the backend."""
import logging
import sys

logger = logging.getLogger()

formatter = logging.Formatter(
    fmt="%(asctime)s - %(levelname)s - %(message)s"
)

if not any(getattr(handler, "_kka_handler", False) for handler in logger.handlers):
    stream_handler = logging.StreamHandler(sys.stdout)
    stream_handler.setFormatter(formatter)
    stream_handler._kka_handler = True  # type: ignore[attr-defined]

    file_handler = logging.FileHandler("app.log")
    file_handler.setFormatter(formatter)
    file_handler._kka_handler = True  # type: ignore[attr-defined]

    logger.addHandler(stream_handler)
    logger.addHandler(file_handler)

logger.setLevel(logging.INFO)
