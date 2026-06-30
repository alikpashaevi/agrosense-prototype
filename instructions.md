ROLE & OBJECTIVE:
You are an expert Senior Frontend Engineer and UI/UX Designer. Your task is to build a complete, single-page interactive React prototype for "AGRŌ" (AgroSense), a smart farming AgriTech platform. 

EXECUTION CONSTRAINTS:
- Write full, production-ready, modular React components.
- Absolutely NO placeholders, NO single-line comments telling me to "implement later," and NO truncation.
- Proceed autonomously through the entire build without pausing to ask for permissions or confirmations.
- Use Tailwind CSS for ultra-clean styling. Use Lucide React for iconography. Use Recharts (or raw styled SVGs) for chart visuals.
- The UI must be completely standalone with interactive mock states (no real backend or database required).

DESIGN SYSTEM (Extracted from UI references):
- Theme: Premium Tech Dark-Mode
- Background: Very deep forest-tinted charcoal (`#090F0C`)
- Surface Cards: Dark matte green-gray (`#111A15`)
- Accent / Brand Green: Vibrant toxic/neon green (`#5BE267` or `#2ECC71`)
- Alerts: Warning Amber (`#F1C40F`), Optimal Green (`#2ECC71`)
- Typography: Clean, modern sans-serif uppercase headers ("CULTIVATE INTELLIGENCE") and monospaced or highly readable technical sub-displays for data data matrices.

VIEWS TO IMPLEMENT (Create a persistent top navigation bar to switch between views):

1. LANDING PAGE VIEW (Reference: landing.jpg)
   - Header Navigation: Brand logo ("AGRŌ" in bold green uppercase text with leaf symbol), links for "Platform", "Solutions", "Pricing", "Docs", a "Sign in" button, and a prominent "Get Demo" pill button in highlight green.
   - Live Badge: Flashing green indicator reading "• LIVE · 3 fields active" in the top-left section.
   - Weather Display widget (Top-Right): "23°C · Sunny · 12 km/h NW".
   - Hero Section: Large bold display text reading "CULTIVATE INTELLIGENCE" in crisp cream/light green tint. 
   - Subtext paragraph: "Field-level intelligence for the modern farm operation. Monitor crop health, forecast yields, and automate irrigation decisions — all from a single command center."
   - Interactive CTA Buttons: "Start Free Trial ↗" (solid green button) and "Watch Demo >" (outlined border button).
   - Bottom Analytics Banner: 4 horizontal columns with clear borders displaying:
     * "4,200+ Farms monitored"
     * "18% Avg yield increase"
     * "30% Water saved"
     * "99.97% Platform uptime"

2. LIVE FIELD DASHBOARD VIEW (Reference: Dashboard.png)
   - Layout: Two-column configuration (70% main view for charts, 30% right sidebar for telemetry KPIs).
   - Main Panel: 
     * Title header: "ANALYTICS / Live Field Dashboard".
     * Interactive toggle pills: "Yield Forecast" (Active green background) / "Soil Moisture" (Inactive outline display state). Switching options dynamically updates chart parameters.
     * Main Data Chart: Implement a clean line chart mapping "Season Yield Forecast vs Actual · t/ha" across weeks W1 to W8. Draw a distinct line for 'Forecast' (Green) and 'Actual' (Amber/Orange). Use standard linear gradients underneath the fill paths.
   - Right Sidebar Metric Grid (Stacked vertically):
     * Card 1: "Projected Yield" -> Display "6.5 t/ha" with subtext "+8.3% vs last season".
     * Card 2: "Active Alerts" -> Display "1" with subtext "↓ 2 resolved today".
     * Card 3: "Irrigation Events" -> Display "4 today" with subtext "Next: 14:30".
     * Card 4: "Avg NDVI Score" -> Display "0.73" with subtext "+0.04 vs last week".

3. ACTIVE FIELD STATUS VIEW (Reference: Fields.jpg)
   - Header Title: "FIELD MONITOR / Active Field Status".
   - Layout: Responsive 3-card grid format displaying distinct agricultural plot profiles.
   - Card 1 (Optimal State):
     * Background header panel image placeholder with an absolute positioned badge reading "NDVI 0.81".
     * Health status pill indicator: "OPTIMAL" (Green styled badge).
     * Plot identification text: "North Sector — Field 4" with descriptive label "Winter Wheat · 142 ha".
     * Horizontal Health Score bar tracker set to 94% volume width.
     * Footer notice banner with Check icon: "All systems nominal" (Green theme text wrapper).
   - Card 2 (Warning State):
     * Background header panel image placeholder with an absolute positioned badge reading "NDVI 0.62".
     * Health status pill indicator: "WARNING" (Amber styled badge).
     * Plot identification text: "East Plateau — Field 7" with descriptive label "Corn (Maize) · 89 ha".
     * Horizontal Health Score bar tracker set to 71% volume width.
     * Footer notice banner with Alert icon: "Low soil moisture in Zone B1" (Amber theme text wrapper).
   - Card 3 (Good State):
     * Background header panel image placeholder with an absolute positioned badge reading "NDVI 0.76".
     * Health status pill indicator: "GOOD" (Blue styled badge).
     * Plot identification text: "South Basin — Field 2" with descriptive label "Soybeans · 215 ha".
     * Horizontal Health Score bar tracker set to 88% volume width.
     * Footer notice banner with Check icon: "All systems nominal" (Green theme text wrapper).

INTERACTIVE FEATURES TO ADD (For functional showcase):
- Ensure the header navigation bar tabs are fully clickable to cleanly swap between the Hero Landing View, the Live Field Dashboard view, and the Field Monitor gallery grid instantly.
- On the dashboard view, make the "Active Alerts" card interactive: clicking it toggles a drop-down detailing the active warning anomaly located inside "Zone B1" to reinforce presentation demonstration value.
- Add hover scaling states to all navigation selections, CTA choices, toggle buttons, and field tracking summary grids.

Deliver the entire script codebase cleanly structured across standardized modular formats (e.g., App.js, DashboardView.jsx, FieldCards.jsx, Navigation.jsx) or unified seamlessly into a comprehensive standalone prototype app bundle. Begin generation now.