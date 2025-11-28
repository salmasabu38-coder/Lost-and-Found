const User = require("../Modal/userschema")

const savedata = async (req, res) => {
    console.log(req.body);

    try {
        const emailExist = await User.findOne({ email: req.body.email });
        const usernameExist = await User.findOne({ username: req.body.username });

        if (emailExist) {
            return res.status(400).json({
                status: 400,
                message: "Email already registered"
            });
        }
        if (usernameExist) {
            return res.status(400).json({
                status: 400,
                message: "Username already taken"
            });
        }
        const u = new User({
            name: req.body.name,
            username: req.body.username,
            email: req.body.email,
            phone: req.body.phone,
            password: req.body.password,
            address: req.body.address,
            pincode: req.body.pincode,
            district: req.body.district,
            state: req.body.state,
            country: req.body.country,
            isActive: true,
            personalid: req.body.personalid
        })

        const user1 = await u.save()
        res.status(200).json({ data: user1, message: "register successfully" })

    } catch (err) {
        console.log(err);
        message: "An error occured"
        res.status(500).json({ err: err })
    }
}

const findall = async (req, res) => {
    try {
        const allusers = await User.find()

        console.log(allusers)
        res.json({
            data: allusers,
            status: 200,
            message: "find successfully"
        })
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ err: err })
    }
}

const login = async (req, res) => {
    try {
        const finduser = await User.findOne({ username: req.body.username })
        if (!finduser) {
            res.json({
                status: 404,
                message: "User not found"
            })
        }
        if (finduser.password == req.body.password) {
            res.json({
                data: finduser,
                status: 200,
                userid: User._id,
                message: "Login successful"

            })

        } else {
            res.json({
                data: finduser,
                status: 401,
                message: "incorrect password"
            })
        }
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ err: err })
    }
}

const findone = async (req, res) => {
    const id = req.params.id
    try {
        const userprofile = await User.findById({ _id: id })


        console.log(userprofile)
        res.json({
            data: userprofile,
            status: 200,
            message: "find successfully"
        })
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ err: err })
    }
}

const updateprofile = async (req, res) => {
    const { name, username, email, phone, address, pincode, district, state, country } = req.body
    try {
        const id = req.params.id
        const userupdate = await User.findByIdAndUpdate({ _id: id },
            { name, username, email, phone, address, pincode, district, state, country }, { new: true })
        console.log(userupdate)
        res.json({
            data: userupdate,
            status: 200,
            message: "saved successfully"
        })
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ err: err })
    }
}

const toactivate = async (req, res) => {
    try {
        const id = req.params.id
        const activateuser = await User.findByIdAndUpdate({ _id: id }, { isActive: true })
        res.json({
            data: activateuser,
            status: 200,
            message: "user activated successfully"
        })
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ err: err })
    }

}

const todeactivate = async (req, res) => {
    try {
        const id = req.params.id
        const deactivateuser = await User.findByIdAndUpdate({ _id: id }, { isActive: false })
        res.json({
            data: deactivateuser,
            status: 200,
            message: "user deactivated successfully"
        })
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ err: err })
    }
}

module.exports = { savedata, findall, login, findone, updateprofile, toactivate, todeactivate }