const express = require('express')
const router = express.Router()
const data = require("./Controller/usercontroller")
const list = require("./Controller/itemcontroller")
const req = require("./Controller/requestcontroller")

router.post("/users", data.savedata)
router.post("/all",data.findall)
router.post("/login", data.login)
router.post("/find/:id", data.findone)
router.post("/profile/:id", data.updateprofile)
router.post("/activate/:id",data.toactivate)
router.post("/deactivate/:id", data.todeactivate)
router.post("/items",list.upload,list.saveitem)
router.get("/found", list.founditems)
router.get("/lost", list.lostitems)
router.get("/view/:id", list.viewdetail)
router.post("/request", req.saverequest)
router.get("/viewall/:userid", req.viewall)
router.post("/person", list.regperson)
router.get("/notification/:personalid", req.view)
router.get("/allitems", list.allitems)
router.get("/category/:category", list.category)
router.get("/display", list.onlythree)
router.put("/updatestatus/:id", req.updatestatus)
router.get("/useritems/:personalid", list.useritems);
router.get("/requests/:id", req.viewrequests)



module.exports = router
