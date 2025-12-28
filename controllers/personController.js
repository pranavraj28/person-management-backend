const Person = require('../models/Person');

// Get all persons
exports.getAllPersons = async (req, res) => {
  try {
    const persons = await Person.find().sort({ createdAt: -1 });
    res.status(200).json(persons);
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching persons', 
      error: error.message 
    });
  }
};

// Get single person by ID
exports.getPersonById = async (req, res) => {
  try {
    const person = await Person.findById(req.params.id);
    
    if (!person) {
      return res.status(404).json({ 
        success: false, 
        message: 'Person not found' 
      });
    }
    
    res.status(200).json(person);
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching person', 
      error: error.message 
    });
  }
};

// Create new person
exports.createPerson = async (req, res) => {
  try {
    const { name, age, gender, mobileNumber } = req.body;
    
    const person = await Person.create({
      name,
      age,
      gender,
      mobileNumber
    });
    
    res.status(201).json({
      success: true,
      message: 'Person created successfully',
      data: person
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation Error',
        errors: messages
      });
    }
    
    res.status(500).json({ 
      success: false, 
      message: 'Error creating person', 
      error: error.message 
    });
  }
};

// Update person by ID
exports.updatePerson = async (req, res) => {
  try {
    const { name, age, gender, mobileNumber } = req.body;
    
    const person = await Person.findByIdAndUpdate(
      req.params.id,
      { name, age, gender, mobileNumber },
      { 
        new: true, 
        runValidators: true 
      }
    );
    
    if (!person) {
      return res.status(404).json({ 
        success: false, 
        message: 'Person not found' 
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Person updated successfully',
      data: person
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation Error',
        errors: messages
      });
    }
    
    res.status(500).json({ 
      success: false, 
      message: 'Error updating person', 
      error: error.message 
    });
  }
};

// Delete person by ID
exports.deletePerson = async (req, res) => {
  try {
    const person = await Person.findByIdAndDelete(req.params.id);
    
    if (!person) {
      return res.status(404).json({ 
        success: false, 
        message: 'Person not found' 
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Person deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error deleting person', 
      error: error.message 
    });
  }
};