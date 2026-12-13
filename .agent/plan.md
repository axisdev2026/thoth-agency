# Project Plan

Crear una página web moderna para una agencia tecnológica llamada "THOTH" (Build, Automate, Scale). La web debe tener animaciones (utilizando los componentes instalados como Magic UI/Motion) y ajustarse a la identidad visual proporcionada en las imágenes. La empresa se dedica a hacer aplicaciones a medida, CRM, ERP, automatización y programación TI. El diseño debe reflejar los colores de la marca (negro, rojo, gris, blanco) y la tipografía sugerida.

## Project Brief

# Project Brief: THOTH Tech Agency App

## Features
1. **Services Showcase & Portfolio:** A dynamic catalog displaying the agency's core offerings (custom apps, CRM, ERP, automation, and IT programming) to demonstrate expertise.
2. **Interactive Brand Experience:** A visually engaging interface featuring smooth transitions and animations that reflect the agency's tech-forward motto ("Build, Automate, Scale"), utilizing the brand's color palette (black, red, gray, white).
3. **Contact & Consultation Flow:** A streamlined form for potential clients to reach out, request quotes, or schedule consultations directly through the app.

## High-Level Technical Stack
* **Language & UI:** Kotlin, Jetpack Compose
* **Architecture & Asynchrony:** MVVM (ViewModel), Kotlin Coroutines
* **Navigation & Adaptive Strategy:** Jetpack Navigation 3 (state-driven), Compose Material Adaptive library (for responsive layouts across phones, tablets, and foldables).

## Implementation Steps

### Task_1_Setup_Architecture: Set up Theme (black, red, gray, white), Navigation 3, and basic Adaptive Layout structure.
- **Status:** IN_PROGRESS
- **Acceptance Criteria:**
  - Theme colors are configured
  - Navigation routing is set up
  - Adaptive scaffold is present
- **StartTime:** 2026-12-12 21:25:14 CST

### Task_2_Home_Services: Implement Home screen with brand motto and dynamic catalog of services (custom apps, CRM, ERP, automation, IT) featuring animations.
- **Status:** PENDING
- **Acceptance Criteria:**
  - Home screen displays motto
  - Services catalog is scrollable/dynamic
  - Animations and brand colors are applied

### Task_3_Contact_Form: Implement Contact & Consultation Flow with a form and ViewModel for state management.
- **Status:** PENDING
- **Acceptance Criteria:**
  - Contact form is accessible via navigation
  - ViewModel manages form state
  - Mock submission works

### Task_4_Run_Verify: Run and Verify. Instruct critic_agent to verify application stability, confirm alignment with user requirements, and report critical UI issues.
- **Status:** PENDING
- **Acceptance Criteria:**
  - project builds successfully, api working, integration of feature x with UI
  - make sure all existing tests pass
  - build pass
  - app does not crash

