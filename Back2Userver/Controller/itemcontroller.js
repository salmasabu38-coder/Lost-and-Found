const Item = require("../Modal/itemschema")
const multer = require("multer")

const storage = multer.diskStorage({
    destination: function (req, res, cb) {
        cb(null, "./imageupload");
    },
    filename: function (req, file, cb) {
        cb(null, file.originalname)
    },
});

const upload = multer({ storage: storage }).single("image");

const saveitem = async (req, res) => {
    console.log(req.body);
    try {
        const i = new Item({
            image: req.file,
            itemname: req.body.itemname,
            category: req.body.category,
            brand: req.body.brand,
            colour: req.body.colour,
            date: req.body.date,
            time: req.body.time,
            landmark: req.body.landmark,
            locality: req.body.locality,
            district: req.body.district,
            state: req.body.state,
            country: req.body.country,
            name: req.body.name,
            contact: req.body.contact,
            email: req.body.email,
            place: req.body.place,
            itemmode: req.body.itemmode,
            personalid: req.body.personalid
        })

        const items = await i.save()
        res.status(200).json({ data: items, message: "item registered successfully" })
    } catch (err) {
        console.log(err);
        res.status(500).json({ err: err })
    }

}

const founditems = async (req, res) => {
    try {
        const all = await Item.find({ itemmode: "founditem" })
        console.log(all)
        res.json({
            data: all,
            status: 200,
            message: "find successfully"
        })
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ err: err })
    }
}

const lostitems = async (req, res) => {
    try {
        const all = await Item.find({ itemmode: "lostitem" })
        console.log(all)
        res.json({
            data: all,
            status: 200,
            message: "find successfully"
        })
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ err: err })
    }
}

const viewdetail = async (req, res) => {
    const id = req.params.id
    try {
        const view = await Item.findById({ _id: id })


        console.log(view)
        res.json({
            data: view,
            status: 200,
            message: "find successfully"
        })
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ err: err })
    }
}

const regperson = async (req, res) => {
    try {
        const reg = await Item.find().populate("personalid")

        console.log(req.body)
        res.json({
            data: reg,
            status: 200,
            message: "find successfully"
        })
    } catch (err) {
        console.log(err);
        res.status(500).json({ err: err })
    }
}

const allitems = async (req, res) => {
    try {
        const all = await Item.find()
        console.log(all)
        res.json({
            data: all,
            status: 200,
            message: "find successfully"
        })
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ err: err })
    }
}

const category = async (req, res) => {
    const cat = req.params.category
    try {
        const all = await Item.find({ category: cat })
        console.log(all)
        res.json({
            data: all,
            status: 200,
            message: "find successfully"
        })
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ err: err })
    }
}

const onlythree = async (req, res) => {
    try {
        const three = await Item.find().limit(3)
        console.log(three);
        res.json({
            data: three,
            status: 200,
            message: "three items displayed successfully"
        })
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ err: err })
    }
}

const useritems = async (req, res) => {
    const id = req.params.personalid;

    try {
        const items = await Item.find({ personalid: id });

        res.json({
            data: items,
            status: 200,
            message: "User items fetched successfully"
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({ err: err });
    }
}


module.exports = { saveitem, founditems, lostitems, upload, viewdetail, regperson, allitems, category, onlythree, useritems }