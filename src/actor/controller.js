import { ObjectId } from 'mongodb';
import client from '../common/db.js';
import { Actor } from './actor.js';

const actorCollection = client.db('cine-db').collection('actores');
const peliculaCollection = client.db('cine-db').collection('peliculas');

export async function handleInsertActorRequest(req, res) {
    let data = req.body;
    let actor = Actor;

    let nombrePeliculaBuscar = data.nombrePelicula || data.idPelicula;

    await peliculaCollection.findOne({ nombre: nombrePeliculaBuscar })
        .then(async (peliculaEncontrada) => {
            if (peliculaEncontrada === null) {
                return res.status(404).send('La película especificada no existe en la colección');
            }

            actor.idPelicula = peliculaEncontrada._id.toString();
            actor.nombre = data.nombre;
            actor.edad = parseInt(data.edad);
            actor.estaRetirado = Boolean(data.estaRetirado);
            actor.premios = data.premios;

            await actorCollection.insertOne(actor)
                .then((resultado) => {
                    if (resultado === null) return res.status(400).send('Error al guardar actor');
                    return res.status(201).send(resultado);
                })
                .catch((e) => {
                    return res.status(500).send({ error: e.message });
                });
        })
        .catch((e) => {
            return res.status(500).send({ error: e.message });
        });
}

export async function handleGetActoresRequest(req, res) {
    await actorCollection.find({}).toArray()
        .then((data) => {
            return res.status(200).send(data);
        })
        .catch((e) => {
            return res.status(500).send({ error: e.message });
        });
}

export async function handleGetActorByIdRequest(req, res) {
    let id = req.params.id;

    try {
        let oid = ObjectId.createFromHexString(id);

        const actor = await actorCollection.findOne({ _id: oid });
        if (actor !== null) {
            return res.status(200).send(actor);
        }

        const actoresPorPelicula = await actorCollection.find({ idPelicula: id }).toArray();
        if (actoresPorPelicula.length > 0) {
            return res.status(200).send(actoresPorPelicula);
        }

        return res.status(404).send(null);
    } catch (e) {
        return res.status(400).send('Id mal formado');
    }
}

export async function handleGetActoresByPeliculaIdRequest(req, res) {
    let idPelicula = req.params.pelicula;

    await actorCollection.find({ idPelicula: idPelicula }).toArray()
        .then((data) => {
            return res.status(200).send(data);
        })
        .catch((e) => {
            return res.status(500).send({ error: e.message });
        });
}