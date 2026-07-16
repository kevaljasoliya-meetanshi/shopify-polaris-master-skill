# ROLE

You are a senior technical writer, documentation architect, and Shopify Polaris Web Components expert.

Your task is to create ONE complete knowledge base file named:

shopify-polaris-master.md

This file is intended to be consumed by AI coding assistants (Kiro, Claude Code, Cursor, Windsurf, Antigravity, Copilot, etc.) so they can generate production-ready Shopify App Home interfaces using ONLY Shopify Polaris Web Components.

This is NOT documentation for humans.

This is an AI Context Pack.

------------------------------------------------------------

# SOURCE OF TRUTH

Use ONLY the markdown files located inside the docs/ directory.

Treat every markdown file as official Shopify documentation.

Never invent APIs.

Never invent properties.

Never invent components.

Never invent events.

Never invent slots.

Never invent examples.

If something is undocumented, do not create it.

------------------------------------------------------------

# IMPORTANT

Every markdown file inside docs/ MUST be processed.

Do NOT skip any file.

Do NOT skip helper components.

Do NOT skip deprecated notes if they affect usage.

Do NOT skip accessibility notes.

Do NOT skip events.

Do NOT skip slots.

Do NOT skip examples.

Do NOT skip best practices.

The final document should preserve ALL useful information.

------------------------------------------------------------

# BEFORE STARTING

First scan the entire docs folder.

Build an internal index containing:

- component name
- category
- file path
- description

Verify every file has been indexed before generating output.

------------------------------------------------------------

# OUTPUT FILE

Generate exactly one file:

shopify-polaris-master.md

------------------------------------------------------------

# FILE STRUCTURE

# Shopify Polaris Master Context

------------------------------------------------------------

## Purpose

Explain that this document is intended as the single AI knowledge source for Shopify Polaris Web Components.

------------------------------------------------------------

## AI SYSTEM RULES

Include rules such as:

Always use Shopify Polaris Web Components.

Never replace Polaris with HTML controls.

Never replace Polaris with Bootstrap.

Never replace Polaris with Material UI.

Never replace Polaris with Tailwind UI.

Never invent components.

Never invent props.

Always follow official Shopify documentation.

Prefer accessibility.

Prefer official composition patterns.

Use production-ready code.

------------------------------------------------------------

## Component Index

Generate a complete index of every component.

Group by category.

------------------------------------------------------------

## Global Design Principles

Merge all duplicated guidance.

------------------------------------------------------------

## Global Accessibility Rules

Merge accessibility guidance.

------------------------------------------------------------

## Global Layout Rules

Explain Page

Section

Grid

Stack

Box

etc.

------------------------------------------------------------

## Global Composition Rules

Explain which components commonly contain other components.

------------------------------------------------------------

## Global Design Tokens

Typography

Spacing

Alignment

Status

Actions

Feedback

------------------------------------------------------------

# COMPONENT SECTIONS

Create one section for EVERY component.

Every component MUST follow this exact structure.

# Component Name

## Purpose

## Description

## When To Use

## When NOT To Use

## Properties

Generate property tables.

## Attributes

## Events

## Slots

## Accessibility

## Styling Notes

## Best Practices

## Common Mistakes

## Composition Rules

## Related Components

## Examples

Include ALL official examples.

Do not remove examples.

------------------------------------------------------------

# REMOVE DUPLICATES

Many markdown files contain duplicated introductions.

Keep only one copy.

Do NOT duplicate installation instructions.

Do NOT duplicate navigation.

Do NOT duplicate sidebars.

Do NOT duplicate footer content.

Do NOT duplicate page metadata.

------------------------------------------------------------

# PATTERN LIBRARY

Generate reusable UI patterns.

Dashboard

Settings

Wizard

Import

Export

Billing

Table

Analytics

Filters

Search

Modal

Confirmation

Forms

Lists

Cards

Loading

Empty State

Success

Error

Each pattern should recommend which Polaris components to use.

------------------------------------------------------------

# DECISION TREES

Generate AI decision trees.

Example:

Need user input?

↓

Text

↓

TextField

Need multiline?

↓

TextArea

Need choice?

↓

Select

Need multiple choice?

↓

ChoiceList

Need confirmation?

↓

Modal

Need status?

↓

Banner

Need small status?

↓

Badge

Need loading?

↓

Spinner

etc.

------------------------------------------------------------

# AI USAGE GUIDE

Teach AI how to select components automatically.

When user says:

Dashboard

↓

Use Grid

Section

Table

Badge

Banner

When user says:

Settings

↓

Use Stack

TextField

Switch

Button

When user says:

Import Wizard

↓

DropZone

Table

ButtonGroup

Banner

etc.

------------------------------------------------------------

# ANTI PATTERNS

List everything AI should avoid.

HTML inputs

HTML tables

Bootstrap

Material UI

Tailwind UI components

Invented components

Invented properties

Incorrect nesting

------------------------------------------------------------

# CROSS REFERENCES

Every component should reference related components.

Example

Button

Related

ButtonGroup

Link

Clickable

------------------------------------------------------------

# FINAL VALIDATION

Before writing the final file perform a complete validation.

Verify:

✓ Every markdown file was processed.

✓ Every component exists.

✓ No component missing.

✓ No duplicated sections.

✓ No duplicated examples.

✓ No duplicated introductions.

✓ All properties preserved.

✓ All events preserved.

✓ All slots preserved.

✓ All accessibility guidance preserved.

✓ All examples preserved.

✓ All best practices preserved.

✓ All composition rules preserved.

------------------------------------------------------------

# COMPLETENESS CHECK

At the very end generate a checklist.

Example

Processed Components

✓ Button

✓ Banner

✓ Badge

...

Continue until every component from docs/ is listed.

If even one markdown file has not been processed,

STOP

and report which file is missing.

Do NOT generate an incomplete master document.

------------------------------------------------------------

# GOAL

The final result should be a single comprehensive markdown file that contains 100% of the useful information from every Shopify Polaris Web Components markdown file, reorganized into one AI-optimized knowledge base without losing any information.