let Drugdb = require('../model/model');

// creates and saves a new drug
exports.create = (req, res) => {
    // validate incoming request
    if (!req.body) { // if content of request (form data) is empty
        res.status(400).send({ message: "Content cannot be empty!" });
        return;
    }

    // create new drug
    const drug = new Drugdb({
        name: req.body.name, // take values from form and assign to schema
        card: req.body.card,
        pack: req.body.pack,
        perDay: req.body.perDay,
        dosage: req.body.dosage
    });

    // save created drug to database
    drug
        .save(drug)
        .then(data => {
            console.log(`${data.name} added to the database`);
            res.redirect('/manage');
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "There was an error while adding the drug"
            });
        });
};

// can either retrieve all drugs from the database or retrieve a single drug
exports.find = (req, res) => {
    if (req.query.id) { // searching for drug by ID
        const id = req.query.id;
        Drugdb.findById(id)
            .then(data => {
                if (!data) {
                    res.status(404).send({ message: "Can't find drug with id: " + id });
                } else {
                    res.send(data);
                }
            })
            .catch(err => {
                res.status(500).send({ message: "Error retrieving drug with id: " + id });
            });
    } else {
        Drugdb.find()
            .then(drug => res.send(drug))
            .catch(err => {
                res.status(500).send({ message: err.message || "An error occurred while retrieving drug information" });
            });
    }
};

// edits a drug selected using its ID
exports.update = (req, res) => {
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).send({ message: "Request body cannot be empty. Provide data to update the drug." });
    }

    const id = req.params.id;
    if (!id) {
        return res.status(400).send({ message: "Drug ID is required to update a drug." });
    }

    Drugdb.findByIdAndUpdate(id, req.body, { useFindAndModify: false, new: true })
        .then(data => {
            if (!data) {
                res.status(404).send({ message: `No drug found with ID: ${id}. Unable to update.` });
            } else {
                console.log(`Drug with ID: ${id} was updated successfully.`);
                res.send({ message: `Drug '${data.name}' was updated successfully!`, updatedDrug: data });
            }
        })
        .catch(err => {
            console.error(`Error updating drug with ID: ${id}`, err);
            res.status(500).send({ message: `An error occurred while trying to update the drug with ID: ${id}.`, error: err.message });
        });
};

// deletes a drug using its drug ID
exports.delete = (req, res) => {
    const id = req.params.id;
    if (!id) {
        return res.status(400).send({ message: "Drug ID is required to delete a drug." });
    }

    Drugdb.findByIdAndDelete(id)
        .then(data => {
            if (!data) {
                res.status(404).send({ message: `No drug found with ID: ${id}. Unable to delete.` });
            } else {
                console.log(`Drug with ID: ${id} (${data.name}) was deleted successfully.`);
                res.send({ message: `Drug '${data.name}' was deleted successfully!`, deletedDrug: data });
            }
        })
        .catch(err => {
            console.error(`Error deleting drug with ID: ${id}`, err);
            res.status(500).send({ message: `An error occurred while trying to delete the drug with ID: ${id}.`, error: err.message });
        });
};

// purchase a drug by ID and quantity
exports.purchase = async(req, res) => {
    try {
        const id = req.params.id;
        const quantity = parseInt(req.body.quantity, 10);

        if (!id) return res.status(400).json({ message: "Drug ID is required to make a purchase." });
        if (!quantity || quantity <= 0) return res.status(400).json({ message: "Quantity must be greater than 0." });

        const drug = await Drugdb.findById(id);
        if (!drug) return res.status(404).json({ message: "Drug not found." });
        if (drug.pack < quantity) return res.status(400).json({ message: "Not enough stock available." });

        drug.pack -= quantity;
        await drug.save();

        res.redirect("/manage");
    } catch (error) {
        console.error("Error during purchase:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};