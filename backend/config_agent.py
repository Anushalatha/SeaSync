import json
import os

CONFIG_PATH = os.path.join(os.path.dirname(__file__), 'config.json')

def get_api_token():
    """Retrieve the Global Fishing Watch API token from config.json."""
    try:
        with open(CONFIG_PATH, 'r') as f:
            config = json.load(f)
        return config.get('global_fishing_watch_api_token')
    except Exception as e:
        print(f"Error loading API token: {e}")
        return None
