from pymongo import MongoClient
from pprint import pprint

MONGO_URL = "mongodb://localhost:27017/"
client = MongoClient(MONGO_URL)
db = client.admin
dbs_list = db.list_database_names()
pprint(dbs_list)
