#!/bin/bash

# Formspree Setup Script for Practitioner Website Template
# This script helps you quickly configure your contact form with Formspree

set -e

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Header
echo ""
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${BLUE}  📬 Formspree Contact Form Setup${NC}"
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo -e "${RED}❌ Error: This script must be run from the project root directory.${NC}"
    exit 1
fi

# Step 1: Instructions
echo -e "${YELLOW}📋 Step 1: Get Your Formspree Form ID${NC}"
echo ""
echo "If you don't have a Formspree account yet:"
echo "  1. Go to https://formspree.io and sign up (free tier available)"
echo "  2. Click '+ New Form' to create a new form"
echo "  3. Give it a name (e.g., 'Practitioner Website Contact Form')"
echo "  4. Copy your Form ID from the endpoint URL"
echo ""
echo "Your Formspree endpoint will look like:"
echo -e "  ${BLUE}https://formspree.io/f/YOUR_FORM_ID${NC}"
echo ""
echo "You only need the Form ID part (e.g., 'xyzabc12')"
echo ""

# Step 2: Prompt for Form ID
echo -e "${YELLOW}📝 Step 2: Enter Your Form ID${NC}"
echo ""
read -p "Enter your Formspree Form ID: " FORM_ID

# Validate input
if [ -z "$FORM_ID" ]; then
    echo -e "${RED}❌ Error: Form ID cannot be empty.${NC}"
    exit 1
fi

# Remove any whitespace
FORM_ID=$(echo "$FORM_ID" | xargs)

# Build the full endpoint URL
FORM_ENDPOINT="https://formspree.io/f/${FORM_ID}"

# Step 3: Create or update .env.local
echo ""
echo -e "${YELLOW}⚙️  Step 3: Configuring Environment Variables${NC}"
echo ""

ENV_FILE=".env.local"
ENV_LINE="NEXT_PUBLIC_FORM_ENDPOINT=${FORM_ENDPOINT}"

if [ -f "$ENV_FILE" ]; then
    # Check if the variable already exists
    if grep -q "NEXT_PUBLIC_FORM_ENDPOINT=" "$ENV_FILE"; then
        # Update existing line
        if [[ "$OSTYPE" == "darwin"* ]]; then
            # macOS
            sed -i '' "s|NEXT_PUBLIC_FORM_ENDPOINT=.*|${ENV_LINE}|" "$ENV_FILE"
        else
            # Linux
            sed -i "s|NEXT_PUBLIC_FORM_ENDPOINT=.*|${ENV_LINE}|" "$ENV_FILE"
        fi
        echo -e "${GREEN}✓ Updated existing NEXT_PUBLIC_FORM_ENDPOINT in .env.local${NC}"
    else
        # Append to existing file
        echo "" >> "$ENV_FILE"
        echo "# Formspree Contact Form Configuration" >> "$ENV_FILE"
        echo "$ENV_LINE" >> "$ENV_FILE"
        echo -e "${GREEN}✓ Added NEXT_PUBLIC_FORM_ENDPOINT to .env.local${NC}"
    fi
else
    # Create new file
    cat > "$ENV_FILE" << EOF
# Environment Variables for Practitioner Website Template

# Formspree Contact Form Configuration
$ENV_LINE

# Add other environment variables below as needed
EOF
    echo -e "${GREEN}✓ Created .env.local with NEXT_PUBLIC_FORM_ENDPOINT${NC}"
fi

# Step 4: Final instructions
echo ""
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${GREEN}  ✅ Setup Complete!${NC}"
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""
echo "Your Formspree endpoint has been configured:"
echo -e "  ${BLUE}${FORM_ENDPOINT}${NC}"
echo ""
echo -e "${YELLOW}📌 Next Steps:${NC}"
echo ""
echo "1. Restart your development server:"
echo -e "   ${BLUE}npm run dev${NC}"
echo ""
echo "2. Test your contact form:"
echo "   • Visit http://localhost:3000"
echo "   • Scroll to the Contact section"
echo "   • Fill out and submit the form"
echo ""
echo "3. Check your email for the test submission from Formspree"
echo ""
echo -e "${YELLOW}💡 Pro Tips:${NC}"
echo ""
echo "• Configure Formspree settings at https://formspree.io/forms"
echo "  - Set up email notifications"
echo "  - Customize auto-reply messages"
echo "  - Add spam protection (reCAPTCHA)"
echo "  - Set up integrations (Slack, Zapier, etc.)"
echo ""
echo "• Your .env.local file is already in .gitignore (won't be committed)"
echo ""
echo -e "${GREEN}Need help? Check FORM-SETUP.md for detailed documentation.${NC}"
echo ""

