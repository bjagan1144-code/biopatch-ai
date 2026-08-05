# predict.py (starter version)

import sys
import json

drug = float(sys.argv[1])
polymer = float(sys.argv[2])
ph = float(sys.argv[3])
temp = float(sys.argv[4])

# simple physics-inspired formula
release = (drug * 0.5) + (polymer * 0.3) - (ph * 0.2)
total = release * (temp * 0.1)

print(json.dumps({
    "release_rate": release,
    "total_release": total
}))