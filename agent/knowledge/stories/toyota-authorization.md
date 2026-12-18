---
status: draft
audience: public-after-approval
source: owner-supplied prior interview-preparation reconstruction, story 2; src/pages/Experience.jsx
---

# Discussing authorization architecture at Toyota

## Evidence status

The owner has explicitly confirmed four events: the initial shared-model/field-level-permissions proposal, his dedicated protected-document model and authorization alternative, the discussion with senior stakeholders, and adoption of his proposal. The file remains a draft pending overall publication review. References in the supplied account to recovering earlier conversations do not mean Hobbes accessed those conversations. Unspecified meeting details remain unknown.

## Background supported by the supplied material

During a December 2023–March 2024 software engineering internship in Bangalore, Janardhana worked on a Django/PostgreSQL logistics incident platform with REST APIs, direct incident reporting, and workflow tracking. Different stakeholders required different access to incident information. The website describes his work on separating protected data and enforcing role-specific authorization.

## Owner-confirmed disagreement

The account describes an initial proposal to keep sensitive documents and ordinary incident records in the same model, controlling access at the field level. Janardhana reportedly raised concerns with senior stakeholders about consistent permission enforcement across serializers, queries, and future endpoints.

His proposed alternative separated protected documents into a dedicated model with dedicated authorization around those resources. The rationale was accepting some upfront complexity for clearer responsibilities and maintainability. The owner confirms that he discussed the tradeoffs with senior stakeholders and the team adopted his alternative.

Separating database tables alone does not guarantee security. Dedicated endpoints still require role- and resource-level authorization. The account does not establish that field-level authorization is inherently unsafe.

## Outcomes and limits

The broader incident platform reportedly reduced resolution time by 30%. Do not attribute that number to the authorization change alone. The separate 35% processing improvement, 15% error reduction, and 20 hours/week verification savings concern other inventory and validation work; they are not results of this disagreement.

No original schema, formal comparison, proof of concept, decision matrix, meeting attendees, exact objections, or security incident was provided. Do not invent these or claim a measured reduction in data exposure.

## Relevant use after publication approval

A story about respectfully challenging a decision through technical tradeoffs, ownership, security, and maintainability. “Have Backbone; Disagree and Commit” is an interview framing, not evidence of particular meeting events. Keep a balanced account of the original proposal and avoid disparaging colleagues.

## Owner review needed

- The initial proposal, his alternative, senior-stakeholder discussion, and adoption are confirmed. Do not reconstruct quotes or attendees.
- Decide whether FIR terminology and internal workflow details can be public; use a general protected-document description otherwise.
- Confirm whether the source's approximate 35-person team figure is accurate and useful before including it.
