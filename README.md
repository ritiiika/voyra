# VOYRA — Know Your Room. Know Your Price.

\<p align="center">   \<strong>A transparent hotel discovery and booking experience.\</strong> \</p>

\<p align="center">   \<em>Making hotel booking more predictable through room-level clarity and transparent pricing.\</em> \</p>

---

## Overview

**VOYRA** is an independent Product Management case study and a working frontend prototype focused on improving the hotel booking experience.

When booking a hotel, travellers may face uncertainty about the room they are selecting, the facilities they will receive, and the actual amount they will pay at checkout.

VOYRA explores how these problems can be addressed through a more transparent booking journey, allowing users to understand room-specific information and the complete cost of their stay before confirming a reservation.

The product is built around two core principles:

- **Room Clarity:** Understand the room category, photographs, view, facilities and available attributes before booking.
- **Price Clarity:** Understand the starting room rate, taxes, mandatory charges, optional extras and total payable amount.

The project combines product strategy and documentation with a functional React-based prototype.

---

## The Problem

Hotel booking platforms provide extensive discovery and reservation capabilities, but travellers can still encounter uncertainty during the booking journey.

### 1. Room Expectation Mismatch

- Room photographs may not clearly correspond to the selected room category.
- Information about room views, balconies, bed configurations and facilities may be unclear.
- Customers may not know which room features are guaranteed and which are subject to availability.
- Static photographs may provide limited understanding of the actual room layout.

### 2. Price Uncertainty

- The advertised room rate may not represent the complete payable amount.
- Taxes and mandatory charges may appear separately during the booking journey.
- Optional services can change the booking total.
- Customers may find it difficult to compare the actual cost across platforms.

**Product opportunity:** Make room information easier to understand and the total booking cost easier to evaluate before checkout.

*These are initial problem hypotheses that require further validation through user interviews and competitor research.*

---

## Product Vision

To make hotel booking a more confident and transparent experience by helping travellers understand exactly what they are booking and what they will pay.

## Product Mission

To reduce uncertainty in hotel reservations through room-level information, transparent pricing, clear booking conditions and an intuitive discovery experience.

## Target Users

VOYRA is designed around three primary user archetypes:

| User persona                 | Primary need                                                                   |
| ---------------------------- | ------------------------------------------------------------------------------ |
| Careful Holiday Planner      | Wants accurate room information and fewer booking surprises.                   |
| Budget-Conscious Traveller   | Wants to understand the complete cost before booking.                          |
| Experience-Focused Traveller | Wants to explore room interiors, views and facilities before selecting a stay. |

---

## Core Product Features

### 1. Hotel Discovery

- Search hotels by destination.
- Select check-in and check-out dates.
- Configure guest and room counts.
- Browse hotel listings.
- Explore hotel details and available room categories.

### 2. Room Clarity

- Room-specific image galleries.
- Individual room-category descriptions.
- Room size and bed configuration.
- View direction and balcony information.
- Room amenities and facilities.
- Clear distinction between guaranteed attributes and preferences subject to availability.

### 3. Interactive 360° Room Preview

An immersive room-preview experience designed to help travellers explore room interiors before making a selection.

Planned capabilities:

- Interactive panoramic viewing.
- Drag and swipe navigation.
- Zoom controls.
- Fullscreen viewing.
- Room-specific panorama assets.
- Interactive hotspots for room features.

Genuine 360° functionality requires suitable panoramic image assets. Standard photographs should not be represented as real 360° tours.

### 4. Transparent Pricing

VOYRA uses a structured price breakdown to help customers understand the cost of their booking.

Example:

| Price component   |     Amount |
| ----------------- | ---------: |
| Room rate         |     ₹3,000 |
| Taxes             |       ₹540 |
| Mandatory fees    |       ₹160 |
| **Total payable** | **₹3,700** |

The application distinguishes:

- Starting room price.
- Estimated total price.
- Taxes and mandatory fees.
- Optional extras.
- Final demo booking total.

The starting room rate remains visible rather than being replaced by the total price.

### 5. Optional Customisation

Users can explore optional services such as:

- Breakfast.
- Extra bed.
- Airport transfer.
- Additional meal packages.

The booking total updates when optional services are selected or removed.

### 6. Checkout and Booking Confirmation

- Review selected hotel and room.
- Review travel dates and guest details.
- View the complete price breakdown.
- Review optional services.
- Complete a demonstration booking.
- Generate a booking reference.
- Access saved bookings through My Bookings.

**Note:** The current prototype demonstrates the booking experience. It does not process real payments or create actual hotel reservations.

---

## Product Management Work

VOYRA was developed as a product-thinking exercise, not just a frontend development project.

The product documentation covers the following areas:

| Product discipline   | Deliverable                                   |
| -------------------- | --------------------------------------------- |
| Product Strategy     | Vision, mission, goals and value proposition  |
| Problem Discovery    | Customer problem statement and hypotheses     |
| User Research        | Research plan and interview questionnaire     |
| User Understanding   | User personas and Jobs To Be Done             |
| Competitive Analysis | Competitor benchmarking framework             |
| Product Planning     | Product Requirements Document (PRD)           |
| Agile Requirements   | User stories and acceptance criteria          |
| Prioritisation       | MoSCoW framework                              |
| Product Analytics    | North Star metric and booking funnel          |
| Experimentation      | A/B testing hypotheses and guardrail metrics  |
| Product Planning     | MVP scope and product roadmap                 |
| Technical Planning   | Technical feasibility, dependencies and risks |

### Key Product Decisions

1. Retain the advertised starting price while showing the estimated total payable amount when reliable pricing information is available.
2. Separate mandatory charges from optional services.
3. Distinguish hotel-confirmed room attributes from preferences subject to availability.
4. Treat the 360° room tour as a supporting decision-making feature rather than the sole product differentiator.
5. Prioritise accurate room information and price consistency over decorative functionality.
6. Avoid promising real-time room availability, specific room allocation or confirmed prices without supplier integrations.

---

## Product Metrics Framework

The proposed North Star Metric is:

**Confirmed bookings with transparent room and price information.**

Supporting metrics include:

- Search-to-detail conversion rate.
- Hotel detail-to-room-selection conversion.
- Room-selection-to-checkout conversion.
- Checkout completion rate.
- Overall search-to-booking conversion.
- Price-related checkout abandonment.
- Room preview engagement.
- Room information engagement.
- Price discrepancy complaints.
- Room expectation mismatch complaints.

### Proposed A/B Testing Experiments

**Experiment 1: Early Price Transparency**

Hypothesis: Showing the estimated total payable amount earlier in the booking journey may reduce price-related abandonment.

Control: Starting room price prominently displayed.

Variant: Starting price alongside estimated total payable amount.

Primary metric: Hotel detail-to-room-selection conversion.

**Experiment 2: Room-Specific Information**

Hypothesis: Room-specific galleries and structured room attributes may help users make more informed room selections.

Primary metric: Hotel detail-to-room-selection conversion.

**Experiment 3: 360° Room Preview**

Hypothesis: An interactive room tour may help travellers evaluate room options before booking.

Primary metric: Room-selection conversion among eligible users.

These are proposed experiments, not completed or validated test results.

---

## Technology Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React

### Application Functionality

- Reusable React components.
- Local JSON / TypeScript sample data.
- React state management.
- LocalStorage for demonstration booking persistence.
- Dynamic price calculation.
- Responsive user interface.

### 360° Viewer

Potential implementation using a React-compatible panoramic viewer such as Photo Sphere Viewer or Pannellum, depending on the integrated version.

---

## Application Flow

```text
Homepage
   |
   v
Hotel Search
   |
   v
Hotel Discovery Results
   |
   v
Hotel Details
   |
   v
Room Selection
   |
   v
Room Gallery / 360° Preview
   |
   v
Transparent Price Breakdown
   |
   v
Optional Customisation
   |
   v
Checkout
   |
   v
Demo Booking Confirmation
   |
   v
My Bookings
```

---

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project directory:

```bash
cd VOYRA
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the application:

```text
http://localhost:5173/
```

### Production Build

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## Project Structure

```text
VOYRA/
│
├── public/
│   └── assets/
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── data/
│   ├── hooks/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   └── main.tsx
│
├── product-documentation/
│   ├── 01-product-vision.md
│   ├── 02-problem-discovery.md
│   ├── 03-user-personas.md
│   ├── 04-user-research-plan.md
│   ├── 05-competitor-analysis.md
│   ├── 06-PRD.md
│   ├── 07-user-stories.md
│   ├── 08-feature-prioritisation.md
│   ├── 09-product-metrics.md
│   ├── 10-ab-testing.md
│   ├── 11-product-roadmap.md
│   ├── 12-technical-feasibility.md
│   └── 13-risk-analysis.md
│
├── research/
│   ├── interview-questionnaire.md
│   └── competitor-audit.md
│
├── package.json
└── README.md
```

*The structure above is a suggested organisation; adjust it to match the actual repository.*

---

## Current Scope and Limitations

VOYRA is currently an independent frontend prototype using demonstration hotel and pricing data.

It does not currently claim to provide:

- Live hotel inventory.
- Real-time room availability.
- Supplier-confirmed prices.
- Verified room-number allocation.
- Guaranteed physical room or floor assignment.
- Real hotel booking confirmations.
- Actual payment processing.
- Automated cancellations or refunds.

A production implementation would require backend services, hotel inventory integrations, reliable pricing data, supplier confirmation and secure payment infrastructure.

---

## Future Scope

Potential future improvements include:

- Hotel supplier and inventory integrations.
- Live room availability and date-specific pricing.
- Verified room-level information.
- Supplier-confirmed room attributes.
- Actual hotel booking and payment processing.
- Advanced room comparison.
- Personalised hotel recommendations.
- Hotel partner dashboard.
- Post-stay feedback and room-expectation tracking.

---

## Learning Outcomes

This project explores the end-to-end product development process:

- Identifying and structuring consumer problems.
- Defining product vision and value proposition.
- Translating customer needs into product requirements.
- Creating user stories and acceptance criteria.
- Prioritising MVP features.
- Defining measurable product outcomes.
- Designing A/B testing hypotheses.
- Evaluating technical feasibility and product trade-offs.
- Connecting product strategy with a working software prototype.

The central product insight behind VOYRA:

**Hotel booking transparency is not simply about displaying more information. It is about ensuring that the information customers see during discovery remains consistent with what they select and what they are asked to pay at checkout.**

---

## Project Information

**Project:** VOYRA
**Category:** Product Management / TravelTech
**Type:** Independent Product Case Study and Frontend Prototype
**Role:** Product Strategy, Requirements Definition and Frontend Development
**Status:** Prototype

**Live Demo:** ADD_YOUR_VERCEL_URL_HERE

**GitHub Repository:** ADD_YOUR_GITHUB_REPOSITORY_URL_HERE

---

\<p align="center">
&#x20; \<strong>VOYRA\</strong>\<br/>
&#x20; Know your room. Know your price.
\</p>
