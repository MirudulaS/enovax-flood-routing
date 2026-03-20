# E-NovaX: AI-Powered Flood Routing System

## Overview
E-NovaX is a real-time flood-aware navigation system designed for Chennai(intially). It computes safe routes by considering road networks, elevation, and flood risk.

## Tech Stack
- Frontend: React + Mapbox GL JS
- Backend: Node.js + Express
- Database: PostgreSQL + PostGIS
- AI: YOLOv8 (FastAPI)
- Routing: Custom A* Algorithm

## Features
- Smart route calculation avoiding flood-prone areas
- Real-time data integration (simulated)
- Geospatial graph-based routing
- Modular architecture

## How It Works
1. OSM data → graph (nodes + edges)
2. Stored in PostGIS
3. A* algorithm computes optimal path
4. Mapbox visualizes route

## Status
20% of the work completed
