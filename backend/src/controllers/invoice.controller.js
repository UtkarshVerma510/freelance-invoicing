const Invoice = require('../models/invoice.model');
const Proposal = require('../models/proposal.model');

const createInvoice = async (req, res) => {
    try{
        const {proposalId} = req.params;

    const proposal = await Proposal.findById(proposalId);
    if(!proposal){
        return res.status(404).json({
            message: "Proposal not found"
        })
    }
    if(proposal.freelancerId.toString() !== req.user.userId){
        return res.status(403).json({
            message: "You are not authorized to create invoice for this proposal"
        })
    }
    if(proposal.status !== "ACCEPTED"){
        return res.status(400).json({
            message: "Proposal is not accepted yet, you cannot create invoice for this proposal"
        })
    }
    const exist = await Invoice.findOne({proposalId});
    if(exist){
        return res.status(409).json({
            message: "Invoice is already created for this proposal"
        })
    }
    const invoice = await Invoice.create({
        proposalId,
        freelancerId: proposal.freelancerId,
        clientId: proposal.clientId,
        amount: proposal.price,
        dueDate: new Date(Date.now() + 7*24 *60*60*1000) // 7days from now

    })

    return res.status(201).json({
        invoice,
        message: "Invoice created successfully"
    })
    } catch (error) {
        console.log("Error in creating the invoice:", error);
        return res.status(500).json({
            message: "Server error"
        })
    }
}

const getMyInvoices = async (req,res)=>{
    try {

        const freelancerId = req.user.userId;
        
    const invoices = await Invoice.find({ freelancerId })
        .populate("proposalId", "title description price timeline")
        .populate("clientId", "username email");   

    return res.status(200).json({
                invoices
    })
    } catch (error) {
        console.log("Error in fetching invoices:", error);
        return res.status(500).json({
            message: "Server error"
        })
    }
}

const receivedInvoices = async (req,res)=>{
    try {
        const clientId = req.user.userId;
        const invoices = await Invoice.find({clientId}).populate("proposalId", "title description price timeline").populate("freelancerId", "username email");
        return res.status(200).json({
            invoices
        })
    } catch (error) {
        console.log("Error in fetching invoices:", error);
        return res.status(500).json({
            message: "Server error"
        })
    }
}

const getInvoiceById = async (req,res)=>{
    try {
        const {id} = req.params;
        const invoiceId = await Invoice.findById(id);
        if(!invoiceId){
            return res.status(404).json({
                message: "Invoice not found"
            })
        }

        const invoice = await Invoice.findById(invoiceId).populate("proposalId", "title description price timeline").populate("freelancerId", "username email").populate("clientId", "username email");
        if(!invoice){
            return res.status(404).json({
                message: "Invoice not found"
            })
        }
        if(invoice.freelancerId._id.toString() !== req.user.userId && invoice.clientId._id.toString() !== req.user.userId){
            return res.status(403).json({
                message: "You are not authorized to view this invoice"
            })
        }
        return res.status(200).json({
            invoice
        })
    } catch (error) {
        console.log("Error in fetching invoice:", error);
        return res.status(500).json({
            message: "Server error"
        })
    }
}

module.exports = {
    createInvoice,
    getMyInvoices,
    receivedInvoices,
    getInvoiceById
}