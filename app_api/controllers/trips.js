const mongoose = require('mongoose');
const Trip = require('../models/travlr'); // Register model
const Model = mongoose.model('trips');

// GET: /trips - lists all trips
// Fetches every record from the database collection
const tripsList = async (req, res) => {
    try {
        const trips = await Model.find({}).exec();
        
        if (!trips || trips.length === 0) {
            return res
                .status(404)
                .json({ message: "No trips found in the database" });
        }
        
        return res
            .status(200)
            .json(trips);
            
    } catch (err) {
        return res
            .status(500)
            .json({ message: "Error retrieving trips list", error: err.message });
    }
};

// GET: /trips/:tripCode - lists a single trip
// Filters by the specific route parameter code
const tripsFindByCode = async (req, res) => {
    try {
        const q = await Model
            .find({ 'code' : req.params.tripCode }) // Return single record
            .exec();

        // Check if the query returned an empty array or null
        if (!q || q.length === 0) { 
            return res
                .status(404)
                .json({ message: `Trip with code '${req.params.tripCode}' not found` });
        } else { 
            return res
                .status(200)
                .json(q);
        }
    } catch (err) {
        return res
            .status(500)
            .json({ message: "Error executing trip search", error: err.message });
    }
};

// POST: /trips - Adds a new Trip
// Regardless of outcome, response must include HTML status code
// and JSON message to the requesting client
const tripsAddTrip = async (req, res) => {
    const newTrip = new Trip({
        code: req.body.code,
        name: req.body.name,
        length: req.body.length,
        start: req.body.start,
        resort: req.body.resort,
        perPerson: req.body.perPerson,
        image: req.body.image,
        description: req.body.description
    });

    try {
        const q = await newTrip.save();

        if (!q) {
            // Database returned no data
            return res
                .status(400)
                .json({ message: "Error saving trip" });
        } else {
            // Return new trip
            return res
                .status(201)
                .json(q);
        }

        // Uncomment the following line to show results of operation
        // on the console
        // console.log(q);
    } catch (err) {
        return res
            .status(400)
            .json(err);
    }
};

// ======= START NEW UPDATE: EDIT/UPDATE TRIP =======
// PUT: /trips/:tripCode - Updates an existing Trip 
// Regardless of outcome, response must include HTML status code
// and JSON message to the requesting client 
const tripsUpdateTrip = async (req, res) => { 

    // Uncomment for debugging 
    // console.log(req.params); 
    // console.log(req.body); 

    try {
        const q = await Model 
            .findOneAndUpdate( 
                { 'code' : req.params.tripCode }, 
                { 
                    code: req.body.code, 
                    name: req.body.name, 
                    length: req.body.length, 
                    start: req.body.start, 
                    resort: req.body.resort, 
                    perPerson: req.body.perPerson, 
                    image: req.body.image, 
                    description: req.body.description 
                },
                { new: true } // Returns the updated document
            ) 
            .exec(); 
            
        if (!q) { 
            // Database returned no data / trip code not found
            return res 
                .status(400) 
                .json({ message: `Trip with code '${req.params.tripCode}' not found or could not be updated.` });
        } else { 
            // Return resulting updated trip 
            return res 
                .status(201) 
                .json(q); 
        }     
                    
        // Uncomment the following line to show results of operation on the console 
        // console.log(q); 
    } catch (err) {
        return res
            .status(500)
            .json(err);
    }
};
// ======= END NEW UPDATE =======

// Exporting functions so they can be mapped to your routes
module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAddTrip,
    // ======= START NEW UPDATE =======
    tripsUpdateTrip
    // ======= END NEW UPDATE =======
};