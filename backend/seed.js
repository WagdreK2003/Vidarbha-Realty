const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
dotenv.config();

const User = require('./models/User');
const Property = require('./models/Property');
const Admin = require('./models/Admin');
const Message = require('./models/Message');

const connectDB = require('./config/db');

const seed = async () => {
  await connectDB();

  await User.deleteMany();
  await Property.deleteMany();
  await Admin.deleteMany();
  await Message.deleteMany();

  console.log('🧹 Cleared existing data');

  // Create Admin
  const admin = await Admin.create({ name: 'Super Admin', email: 'admin@vidarbharealty.com', password: 'admin123' });
  console.log('✅ Admin created:', admin.email);

  // Create Users
  const users = await User.create([
    { name: 'Rajesh Sharma', email: 'rajesh@example.com', password: 'password123', contactNumber: '9876543210', city: 'Nagpur' },
    { name: 'Priya Deshmukh', email: 'priya@example.com', password: 'password123', contactNumber: '9876543211', city: 'Amravati' },
    { name: 'Sunil Thakre', email: 'sunil@example.com', password: 'password123', contactNumber: '9876543212', city: 'Yavatmal' },
    { name: 'Anita Wankhede', email: 'anita@example.com', password: 'password123', contactNumber: '9876543213', city: 'Akola' },
    { name: 'Vikram Patil', email: 'vikram@example.com', password: 'password123', contactNumber: '9876543214', city: 'Washim' },
    { name: 'Meena Ingole', email: 'meena@example.com', password: 'password123', contactNumber: '9876543215', city: 'Nagpur' },
  ]);
  console.log('✅ Users created:', users.length);

  // Create Properties
  const properties = await Property.create([
    { title: '3 BHK Independent House in Dharampeth', description: 'Spacious 3 BHK house with modern amenities, parking space, and beautiful garden. Close to schools and markets.', price: 7500000, city: 'Nagpur', area: 'Dharampeth', propertyType: 'House', bedrooms: 3, bathrooms: 2, squareFeet: 1800, owner: users[0]._id, status: 'Available', images: ['/uploads/House 1.jpeg'] },
    { title: 'Commercial Plot Near Wardha Road', description: 'Prime commercial plot available near Wardha Road. Excellent connectivity and high footfall area. MIDC approved.', price: 4500000, city: 'Nagpur', area: 'Wardha Road', propertyType: 'Plot', squareFeet: 2400, owner: users[0]._id, status: 'Available', images: ['/uploads/Plot 1.jpeg'] },
    { title: '2 BHK Flat in Sitabuldi', description: 'Ready-to-move 2 BHK flat in central Nagpur. Walking distance from Sitabuldi market. Fully furnished.', price: 4200000, city: 'Nagpur', area: 'Sitabuldi', propertyType: 'Flat', bedrooms: 2, bathrooms: 2, squareFeet: 1100, owner: users[5]._id, status: 'Available', images: ['/uploads/Flat 1.jpeg'] },
    { title: 'Luxury Villa in Amravati Civil Lines', description: 'Premium 4 BHK villa with swimming pool and modern interior design. Gated community with 24/7 security.', price: 12000000, city: 'Amravati', area: 'Civil Lines', propertyType: 'Villa', bedrooms: 4, bathrooms: 3, squareFeet: 3200, owner: users[1]._id, status: 'Available', images: ['/uploads/villa 1.jpeg'] },
    { title: 'Agricultural Land in Amravati Outskirts', description: '5-acre fertile agricultural land with bore well facility. Suitable for farming and cultivation.', price: 2500000, city: 'Amravati', area: 'Amravati Outskirts', propertyType: 'Farm Land', squareFeet: 21780, owner: users[1]._id, status: 'Available', images: ['/uploads/Farm 3.jpg'] },
    { title: '1 BHK Flat Near Amravati University', description: 'Affordable 1 BHK flat ideal for students and working professionals. Well connected to university campus.', price: 1800000, city: 'Amravati', area: 'University Road', propertyType: 'Flat', bedrooms: 1, bathrooms: 1, squareFeet: 600, owner: users[1]._id, status: 'Available', images: ['/uploads/Flat 2.jpeg'] },
    { title: 'House with Large Courtyard in Yavatmal', description: 'Traditional style house with large courtyard. 4 rooms, attached bathroom, and vastu-compliant design.', price: 3200000, city: 'Yavatmal', area: 'Main Town', propertyType: 'House', bedrooms: 4, bathrooms: 2, squareFeet: 1600, owner: users[2]._id, status: 'Available', images: ['/uploads/House 2.jpeg'] },
    { title: 'Residential Plot in Yavatmal MIDC', description: 'Residential NA plot in developing area. All permissions in order. Ready for construction.', price: 900000, city: 'Yavatmal', area: 'MIDC Road', propertyType: 'Plot', squareFeet: 1200, owner: users[2]._id, status: 'Available', images: ['/uploads/Plot 2.jpeg'] },
    { title: 'Shop Space in Akola Ramdaspeth', description: 'Prime commercial shop space in busy Ramdaspeth market. Ground floor, high visibility location.', price: 3500000, city: 'Akola', area: 'Ramdaspeth', propertyType: 'Shop', squareFeet: 450, owner: users[3]._id, status: 'Available', images: ['/uploads/Shop.jpeg'] },
    { title: '2 BHK Flat in Akola Gandhi Chowk', description: 'Well-maintained 2 BHK apartment with parking and security. Near all civic amenities.', price: 2800000, city: 'Akola', area: 'Gandhi Chowk', propertyType: 'Flat', bedrooms: 2, bathrooms: 1, squareFeet: 950, owner: users[3]._id, status: 'Available', images: ['/uploads/Flat 3.jpeg'] },
    { title: 'Affordable Home in Washim Town', description: 'Budget-friendly 3-room house suitable for family. Own compound, water connection and electricity.', price: 1500000, city: 'Washim', area: 'Washim Main Road', propertyType: 'House', bedrooms: 3, bathrooms: 1, squareFeet: 900, owner: users[4]._id, status: 'Available', images: ['/uploads/House.jpg'] },
    { title: 'Open Plot for Sale in Washim', description: 'Clear title residential plot available. Quiet neighbourhood. Road access available.', price: 750000, city: 'Washim', area: 'Shivaji Nagar', propertyType: 'Plot', squareFeet: 1000, owner: users[4]._id, status: 'Sold', images: ['/uploads/Plot 3.jpeg'] },
  ]);
  console.log('✅ Properties created:', properties.length);

  // Create a sample message
  await Message.create({
    property: properties[0]._id,
    sender: users[1]._id,
    receiver: users[0]._id,
    subject: 'Inquiry about 3 BHK House in Dharampeth',
    message: 'Hello, I am interested in this property. Could you please share more details about the water supply and parking availability? Also, is the price negotiable?',
    isRead: false
  });
  console.log('✅ Sample message created');

  console.log('\n🎉 Seeding complete!');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('👤 Admin Login:');
  console.log('   Email: admin@vidarbharealty.com');
  console.log('   Password: admin123');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('👥 Sample User Login:');
  console.log('   Email: rajesh@example.com');
  console.log('   Password: password123');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  process.exit(0);
};

seed().catch(err => { console.error(err); process.exit(1); });
