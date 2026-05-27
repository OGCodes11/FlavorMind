# FlavorMind — Product Architecture & System Design

---

## 1. Product Overview
FlavorMind is a consumer-first AI web platform that ingests multiple input types (text, recipes, images) and routes them through a centralized **Flavor Intelligence Engine** to generate outputs such as optimized recipes, substitutions, and recommendations.

Core principle:
> All user inputs are transformed into a structured representation of ingredients, flavor attributes, and constraints, then processed by the same underlying engine.

---

## 2. High-Level System Diagram (Conceptual)

User Input → Input Router → Preprocessing Layer → Flavor Intelligence Engine → Output Generator → UI Display

---

## 3. Input Layer (User Entry Points)

### A. Recipe Input
- Paste full recipe text
- Enter ingredient list manually

### B. Craving Input
- Natural language input ("spicy, comforting, cheesy")

### C. Ingredient Input
- Single ingredient (for substitution)

### D. Image Input
- Food photo
- Pantry / fridge photo

---

## 4. Input Router

Determines input type and routes to appropriate preprocessing pipeline.

Logic:
- if text contains cooking structure → Recipe Pipeline
- if short descriptive text → Craving Pipeline
- if single item → Substitution Pipeline
- if image → Vision Pipeline

---

## 5. Preprocessing Layer

### A. Recipe Parser
- extract ingredients
- normalize quantities
- identify cooking steps

### B. Craving Interpreter (NLP)
- map descriptive words to flavor vectors
- classify into taste dimensions (spicy, creamy, acidic, etc.)

### C. Ingredient Normalizer
- map user input to known ingredient database entries

### D. Vision Processor
- object detection (ingredients / dishes)
- classification (dish type)

---

## 6. Flavor Intelligence Engine (Core System)

### Subsystems:

#### 1. Ingredient Knowledge Graph
- nodes: ingredients
- edges: co-occurrence, substitution, similarity

#### 2. Flavor Vector Model
- represents ingredients/dishes in a multi-dimensional flavor space
- dimensions: sweetness, acidity, umami, fat, spice, aroma

#### 3. Recipe Graph Model
- relationships between ingredients, cuisines, techniques

#### 4. Substitution Engine
- finds closest ingredient matches based on:
  - flavor similarity
  - function (fat, acid, binder, etc.)

#### 5. Optimization Engine
- evaluates recipe and suggests improvements:
  - balance adjustments
  - technique changes
  - ingredient tweaks

#### 6. Recommendation Engine
- maps cravings → dishes
- ranks based on similarity score

---

## 7. Output Generator

Formats results into structured responses:

### A. Optimization Output
- list of improvements
- reasoning per suggestion

### B. Substitution Output
- ranked substitutes
- similarity score

### C. Recommendation Output
- dish list
- cuisine tags

### D. Vision Output
- detected ingredients
- suggested recipes
- estimated macros (optional/approximate)

---

## 8. Frontend Application Structure

### Pages / Views

1. Home Dashboard
   - input options (text, recipe, image)

2. Recipe Optimizer Page
   - input recipe
   - display improvements

3. Substitution Tool Page
   - input ingredient
   - show alternatives

4. Craving Explorer Page
   - input cravings
   - show dishes

5. Pantry Scanner Page
   - upload image
   - show recipes

6. Results View
   - unified display format

---

## 9. Backend Services

### API Endpoints (Example)

POST /optimize-recipe
POST /substitute-ingredient
POST /recommend-by-craving
POST /analyze-image

### Responsibilities
- handle requests
- call AI modules
- return structured JSON responses

---

## 10. Data Flow Example

### Example: Recipe Optimization

User → enters recipe → API → Recipe Parser → Flavor Engine → Optimization Engine → Output → UI

### Example: Pantry Image

User → uploads image → Vision Model → ingredient list → Recipe Generator → Output → UI

---

## 11. MVP vs Future Architecture

### MVP (Simplified)
- rule-based optimization
- basic similarity scoring
- external APIs for vision
- limited datasets

### Future
- learned flavor embeddings
- reinforcement learning optimization
- proprietary datasets
- real-time feedback loops

---

## 12. Key Design Principles

- modular architecture
- scalable AI components
- single core intelligence engine
- multi-input flexibility
- user-first simplicity

---

## 13. Notes on Implementation

For initial build:
- prioritize substitution + craving modules
- keep optimization rules simple
- use existing APIs for vision
- iterate based on user feedback

---

## 14. Summary

FlavorMind is structured as a modular AI system where all features connect through a shared flavor intelligence engine. This architecture allows gradual scaling from a simple web prototype into a full AI culinary platform.

