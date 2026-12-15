#!/bin/bash

mkdir -p public src/{assets,components,hooks,pages,screens,services,styles,types,utils}

FILES=(
  "package.json"
  "tsconfig.json"
  "vite.config.ts"
  "index.html"
  "src/main.tsx"
  "src/App.tsx"
  "src/index.css"
  "src/screens/SplashScreen.tsx"
  "src/screens/PatientLogin.tsx"
  "src/screens/PatientHome.tsx"
  "src/screens/BookAppointment.tsx"
  "src/screens/StaffReception.tsx"
  "src/screens/AdminDashboard.tsx"
)

refresh_menu() {
  clear
  echo "============================================"
  echo "  CAREFLOW PRO - FILE CHECKLIST & SETUP"
  echo "============================================"
  for i in "${!FILES[@]}"; do
    FILE="${FILES[$i]}"
    NUM=$((i + 1))
    if [ -s "$FILE" ]; then
      printf "  %2d. [x] %s\n" "$NUM" "$FILE"
    else
      printf "  %2d. [ ] %s\n" "$NUM" "$FILE"
    fi
  done
  echo "   0. Exit setup"
  echo "============================================"
}

while true; do
  refresh_menu
  read -p "Enter file number (1-${#FILES[@]}) to open in nano, or 0 to exit: " CHOICE

  if [ "$CHOICE" = "0" ]; then
    break
  elif [[ "$CHOICE" =~ ^[0-9]+$ ]] && [ "$CHOICE" -ge 1 ] && [ "$CHOICE" -le "${#FILES[@]}" ]; then
    TARGET="${FILES[$((CHOICE - 1))]}"
    nano "$TARGET"
  fi
done

refresh_menu
echo "Setup complete! Run: npm install && npm run dev"
