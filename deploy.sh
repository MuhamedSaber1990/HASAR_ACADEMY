#!/bin/bash

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}  Hasar Academy - Vercel Deployment${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""

# Check if logged in
echo -e "${YELLOW}Step 1: Checking Vercel login...${NC}"
vercel whoami &>/dev/null
if [ $? -ne 0 ]; then
    echo -e "${RED}Not logged in. Please run: vercel login${NC}"
    echo "Then run this script again."
    exit 1
fi
echo -e "${GREEN}✓ Logged in as $(vercel whoami)${NC}"
echo ""

# Deploy Backend
echo -e "${YELLOW}Step 2: Deploying Backend...${NC}"
echo "Configuring server for Vercel..."
cd server

echo "Enter your backend project name (e.g., hasar-academy-api):"
read -r backend_name

vercel --prod --yes --name "$backend_name" 2>&1
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Backend deployed!${NC}"
else
    echo -e "${RED}✗ Backend deployment failed${NC}"
    exit 1
fi
cd ..
echo ""

# Deploy Frontend
echo -e "${YELLOW}Step 3: Deploying Frontend...${NC}"
echo "Configuring client for Vercel..."

echo "Enter your frontend project name (e.g., hasar-academy):"
read -r frontend_name

echo "Enter your backend URL (e.g., https://hasar-academy-api.vercel.app):"
read -r backend_url

# Create env file for frontend
echo "VITE_API_URL=$backend_url" > client/.env.production

vercel --prod --yes --name "$frontend_name" 2>&1
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Frontend deployed!${NC}"
else
    echo -e "${RED}✗ Frontend deployment failed${NC}"
    exit 1
fi
echo ""

echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}  Deployment Complete!${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""
echo -e "Frontend: https://$frontend_name.vercel.app"
echo -e "Backend: $backend_url"
echo ""
echo -e "${YELLOW}Don't forget to update your backend's CLIENT_URL environment variable${NC}"
echo "in Vercel to point to your frontend URL!"
