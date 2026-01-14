const express = require("express")
const router = express.Router()
const {getAllContacts, createContact, editContact, getContact, deleteContact} = require("../controllers/contactController")
const validateToken = require("../middleware/validateTokenHandler")

router.use(validateToken)
router.route("/").get(getAllContacts).post(createContact)
router.route("/:id").get(getContact).put(editContact).delete(deleteContact)

module.exports = router