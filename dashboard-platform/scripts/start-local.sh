#!/bin/bash

# Navigate to the admin dashboard
cd apps/admin-dashboard
# Install dependencies
npm install
# Start the admin dashboard
npm start &

# Navigate to the user dashboard
cd ../user-dashboard
# Install dependencies
npm install
# Start the user dashboard
npm start &

# Navigate to the nominee dashboard
cd ../nominee-dashboard
# Install dependencies
npm install
# Start the nominee dashboard
npm start &

# Wait for all dashboards to start
wait

echo "All dashboards are running locally."