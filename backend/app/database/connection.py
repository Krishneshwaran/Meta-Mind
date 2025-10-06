from pymongo import MongoClient
import os

MONGODB_URL = os.getenv("MONGODB_URL", "mongodb+srv://krish:krish@study.po9dv.mongodb.net/")
DATABASE_NAME = os.getenv("DATABASE_NAME", "vayadi")

client = MongoClient(MONGODB_URL)
db = client[DATABASE_NAME]
