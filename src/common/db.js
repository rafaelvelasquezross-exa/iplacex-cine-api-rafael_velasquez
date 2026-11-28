import { MongoClient, ServerApiVersion } from 'mongodb';

const uri = "mongodb://rafaelvelasquezross_db_user:Admin1234@ac-d9ehkh7-shard-00-00.avlmehx.mongodb.net:27017,ac-d9ehkh7-shard-00-01.avlmehx.mongodb.net:27017,ac-d9ehkh7-shard-00-02.avlmehx.mongodb.net:27017/?ssl=true&replicaSet=atlas-2rksu0-shard-0&authSource=admin";

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

export default client;