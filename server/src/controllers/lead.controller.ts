import { Response } from "express";
import Lead from "../models/Lead.model";
import { AuthRequest } from "../middleware/auth.middleware";

// GET all leads with filter, search, sort, pagination
export const getLeads = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { status, source, search, sort, page = 1, limit = 10 } = req.query;

    const query: Record<string, unknown> = {
      createdBy: req.user?.id,
    };

    if (status) query.status = status;
    if (source) query.source = source;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }

    const sortOrder = sort === "oldest" ? 1 : -1;
    const skip = (Number(page) - 1) * Number(limit);
    const total = await Lead.countDocuments(query);

    const leads = await Lead.find(query)
      .sort({ createdAt: sortOrder })
      .skip(skip)
      .limit(Number(limit));

    res.status(200).json({
      leads,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// GET single lead
export const getLeadById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) {
      res.status(404).json({ message: "Lead not found" });
      return;
    }
    if (lead.createdBy.toString() !== req.user?.id) {
      res.status(403).json({ message: "Not authorized" });
      return;
    }
    res.status(200).json(lead);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// CREATE lead
export const createLead = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, email, status, source } = req.body;

    if (!name || !email || !source) {
      res.status(400).json({ message: "Name, email and source are required" });
      return;
    }

    const lead = await Lead.create({
      name,
      email,
      status: status || "New",
      source,
      createdBy: req.user?.id,
    });

    res.status(201).json(lead);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// UPDATE lead
export const updateLead = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) {
      res.status(404).json({ message: "Lead not found" });
      return;
    }
    if (lead.createdBy.toString() !== req.user?.id) {
      res.status(403).json({ message: "Not authorized" });
      return;
    }
    
    const updated = await Lead.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(updated);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// DELETE lead
export const deleteLead = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) {
      res.status(404).json({ message: "Lead not found" });
      return;
    }
    if (lead.createdBy.toString() !== req.user?.id) {
      res.status(403).json({ message: "Not authorized" });
      return;
    }

    await Lead.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Lead deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};