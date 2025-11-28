const Request = require("../Modal/requestschema")

const saverequest = async (req, res) => {
    const { userid, itemid, personalid } = req.body;

    try {
        const check = await Request.findOne({ userid, itemid, personalid })
        if (check) {
            res.json({
                data: check,
                status: 404,
                message: "You have already requested"
            })
        } else {
            const r = new Request({
                userid: req.body.userid,
                itemid: req.body.itemid,
                personalid: req.body.personalid,
                status: "pending"
            })

            const reqq = await r.save()
            res.status(200).json({ data: reqq, message: "requested successfully" })
        }

    } catch (err) {
        console.log(err);
        res.status(500).json({ err: err })

    }
}

const viewall = async (req, res) => {
    const { userid } = req.params;
    try {

        const allrequests = await Request.find({ userid }).populate("userid itemid personalid")

        console.log(allrequests)
        res.json({
            data: allrequests,
            status: 200,
            message: "all requests find successfully"
        })
    } catch (err) {
        console.log(err);
        res.status(500).json({ err: err })
    }
}

const view = async (req, res) => {
    const { personalid } = req.params;
    console.log('Got personalid:', personalid);
    try {

        const allrequests = await Request.find({ personalid }).populate("userid itemid personalid")

        console.log(allrequests)
        res.json({
            data: allrequests,
            status: 200,
            message: "all requests find successfully"
        })
    } catch (err) {
        console.log(err);
        res.status(500).json({ err: err })
    }
}

const updatestatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const updated = await Request.findByIdAndUpdate(
            id,
            { status: status },
            { new: true })
        res.json({
            data: updated,
            message: "Status updated"

        })
    } catch (err) {
        console.log(err);
        res.status(500).json({ err: err })
    }
}

const viewrequests = async (req, res) => {
    const { id } = req.params
    try {

        const allrequests = await Request.find({ itemid: id }).populate("userid itemid personalid")

        console.log(allrequests)
        res.json({
            data: allrequests,
            status: 200,
            message: "all requests find successfully"
        })
    } catch (err) {
        console.log(err);
        res.status(500).json({ err: err })
    }
}

module.exports = { saverequest, viewall, view, updatestatus, viewrequests }