#!/bin/bash
# Simple smoke tests for the Parking POS API
BASE="http://localhost:8080/api/tickets"

echo "Check DB and API..."

# 1. Clean: try checkout for a plate that doesn't exist
curl -s -X POST $BASE/checkout -H "Content-Type: application/json" -d '{"plate":"SMOKETEST1"}' || true

# 2. Check-in
curl -s -X POST $BASE/checkin -H "Content-Type: application/json" -d '{"plate":"SMOKETEST1"}' | jq .

# 3. Preview (should return ticket)
curl -s -X POST $BASE/preview -H "Content-Type: application/json" -d '{"plate":"SMOKETEST1"}' | jq .

# 4. Checkout
PRICE=$(curl -s -X POST $BASE/preview -H "Content-Type: application/json" -d '{"plate":"SMOKETEST1"}' | jq -r '.price')
if [ "$PRICE" = "null" ] || [ -z "$PRICE" ]; then
	PRICE=3000
fi
echo "Price: $PRICE"
# pay with a larger amount to test change
PAY=50000
curl -s -X POST $BASE/checkout -H "Content-Type: application/json" -d "{\"plate\":\"SMOKETEST1\",\"amountPaid\":$PAY}" | jq .

# 5. Try to checkin same plate again (should succeed now as previous finished)
curl -s -X POST $BASE/checkin -H "Content-Type: application/json" -d '{"plate":"SMOKETEST1"}' | jq .

echo "Smoke tests finished"
