# 🌍 AirWatch – IoT-Based Air Quality and Pollution Monitoring System

## 📌 Project Overview

**AirWatch** is an IoT-based air quality and pollution monitoring system designed to monitor environmental conditions and help identify air pollution levels.

The proposed system combines IoT sensors, cloud connectivity, and a web-based dashboard to provide meaningful insights into air quality.

This repository currently contains the **AirWatch dashboard prototype**. Hardware integration and real-time sensor connectivity are planned for future development.

## 🎯 Objectives

- Monitor air quality parameters.
- Track PM2.5 and PM10 levels.
- Display temperature and humidity.
- Visualize pollution trends.
- Provide an interface for future sensor integration.
- Support timely awareness of changing environmental conditions.

## 🖥️ Dashboard Preview

![AirWatch Dashboard](screenshots/airwatch.png)

## ✨ Dashboard Features

- Air Quality Index (AQI) overview.
- PM2.5 and PM10 monitoring cards.
- Gas index visualization.
- Temperature and humidity indicators.
- Pollution trend charts.
- Sensor status preview.
- Pollution alert preview.
- Professional and responsive dashboard interface.

## 🛠️ Technologies Used

### Current Dashboard Prototype
- React.js
- Vite
- JavaScript
- CSS
- Recharts
- Lucide React

### Proposed IoT Technologies
- ESP32 microcontroller
- MQ-135 gas sensor
- SDS011 / PMS5003 particulate matter sensor
- DHT22 temperature and humidity sensor
- MQTT communication
- ThingSpeak / AWS IoT
- Node-RED / Grafana

## 🏗️ Proposed System Architecture

1. Sensors collect environmental data.
2. ESP32 processes sensor readings.
3. Data is transmitted using MQTT.
4. Cloud services store and process the readings.
5. The dashboard visualizes the collected information.
6. Alerts can notify users about unhealthy air quality.

## 🚀 Running the Dashboard Locally

Clone the repository:

```bash
git clone https://github.com/megha-cse/IoT-Based-Air-Quality-Monitoring.git
```

Navigate into the project:

```bash
cd IoT-Based-Air-Quality-Monitoring
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## 📈 Future Enhancements

- Integrate real-time IoT sensor readings.
- Connect ESP32 hardware.
- Implement cloud-based data storage.
- Add live AQI updates.
- Develop pollution threshold notifications.
- Include historical data analysis.
- Deploy the complete system.

## ⚠️ Current Project Status

The current version is a dashboard prototype using demonstration data. It is not yet connected to physical sensors or a live cloud data source.

## 👩‍💻 Developer

**Megha**  
B.Tech – Computer Science and Engineering

GitHub: [megha-cse](https://github.com/megha-cse)

---

*Building technology for a cleaner and healthier environment.* 🌱