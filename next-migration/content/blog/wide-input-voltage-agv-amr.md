**Meta Title:** Wide Input Voltage Design for AGVs and AMRs | Coolyne
**Meta Description:** Learn how battery voltage varies in AGVs and AMRs, and how to select compatible motor drivers, DC/DC converters and onboard power equipment.
**URL Slug:** wide-input-voltage-agv-amr

H1: Wide-Input-Voltage Design for AGVs and AMRs: Battery Compatibility, Power Architecture, and Component Selection

The battery output voltage of an automated guided vehicle (AGV) or autonomous mobile robot (AMR) is not constant during operation. As the battery discharges, its terminal voltage changes. High current demand during a loaded start or lifting operation can also cause a temporary voltage drop, while regenerative braking may increase the DC bus voltage.

If a motor driver or onboard power module cannot accommodate these voltage variations, it may trigger undervoltage or overvoltage protection, causing the vehicle to slow down or stop.

A wide-input-voltage design uses motor drivers and power conversion equipment with input ranges matched to the battery’s operating voltage, allowing the onboard electrical system to accommodate voltage changes under different operating conditions.

H2: What Is Wide Input Voltage in AGVs and AMRs?

Wide input voltage refers to an electrical device’s ability to operate normally across a specified range of input voltages, rather than requiring the input to remain at a single fixed value.

For example, a device with a nominal input voltage of 24 V and an allowable input range of 18–30 V DC can operate normally while its actual input remains within that range.

Battery systems rated at 24 V and 48 V are common in AGVs and AMRs, but the actual output voltage varies with the battery chemistry, the number of cells connected in series, and the state of charge (SOC). When selecting onboard equipment, check its full allowable input-voltage range rather than relying on the battery’s nominal voltage alone.

H2: Why Does Voltage Vary During AGV/AMR Operation?

H3: Battery Discharge

As a battery discharges, its terminal voltage generally decreases with its state of charge. If a motor driver’s minimum operating voltage is higher than the voltage the battery may reach during normal discharge, the vehicle may trigger undervoltage protection while usable battery capacity remains.

For more information about battery types and charging methods, see [Automated Guided Vehicle Battery](https://www.coolyne.com/blog/automated-guided-vehicle-battery).

H3: Vehicle Starts and Load Changes

When an AGV starts with a load, accelerates, climbs a slope, or lifts a load, its motors and actuators draw more current. Battery internal resistance causes the terminal voltage to drop under load, while resistance in cables and connectors creates additional voltage drop along the power circuit.

If the voltage at the equipment input falls below the motor driver’s or power module’s minimum operating voltage, the device may report an undervoltage fault, reduce its output, or shut down.

H3: Voltage Rise During Braking

Some AGV/AMR drive systems support regenerative braking. When a vehicle decelerates or travels downhill, its drive motor can act as a generator, converting some of the vehicle’s kinetic energy into electrical energy and feeding it back to the DC bus.

If the battery cannot absorb all of the returned energy because of a high state of charge, temperature limits, or BMS charge-current limits, the DC bus voltage may rise.

The onboard power system must therefore account for both the low voltage that can occur as the battery discharges and the risk of DC bus overvoltage during regenerative braking. Depending on the drive system, this may require a braking resistor, braking unit, or another form of energy management.

H2: Which Onboard AGV/AMR Components Require Wide-Voltage Consideration?

H3: AGV/AMR Onboard Power Architecture

The battery pack supplies the vehicle’s main power. Its output passes through the main fuse and contactor before reaching the DC bus. The battery management system (BMS) monitors battery conditions and manages charging and discharging according to the battery’s protection limits.

Power branches from the DC bus supply the traction motor driver, lifting mechanism, and other actuators. Another branch feeds a DC/DC converter, which provides the low-voltage power required by controllers, sensors, and communication devices.

H3: Motor Drivers

Some wide-voltage motor drivers designed for AGVs and AMRs can continue operating as the input voltage falls by limiting maximum speed and output torque. This can allow a vehicle to travel at reduced speed to a charging location.

For example, Oriental Motor’s BLV Series R Type is designed for battery-powered applications. Selected models include speed- and torque-limiting functions when the input voltage drops. The input-voltage range varies by model and power rating.

A driver’s speed, torque, and output power are affected by its input voltage. Selection should therefore be based on its output performance and derating characteristics at different input voltages.

H3: DC/DC Converters and Control Equipment

The onboard battery mainly supplies power to the drive system, while industrial computers, PLCs, LiDAR units, safety scanners, and communication devices typically require regulated supply voltages.

A DC/DC converter changes the battery’s DC input into the 24 V, 12 V, or 5 V supply required by onboard equipment. Common converter topologies include:

| Type | How It Works | Typical Application |
| --- | --- | --- |
| Buck converter (step-down) | Reduces a higher DC input voltage. | Supplying 24 V equipment from a 48 V battery. |
| Boost converter (step-up) | Raises a lower DC input voltage. | Supplying 48 V equipment from a 24 V source. |
| Buck-boost converter | Steps the input voltage down or up when it is above or below the target output voltage. | Supplying 24 V equipment from a battery whose voltage varies across 24 V. |

For example, if the battery voltage varies from 18–30 V while the control equipment requires a stable 24 V supply, a suitable buck-boost converter can maintain the required output across its specified input range.

H2: How Do Different AGV/AMR Types Affect Power Requirements?

The material-handling mechanism on each AGV/AMR adds its own power load, affecting the vehicle’s total power demand and peak current.

| AGV/AMR Type | Additional Power Load | Operating Conditions to Consider | Coolyne Product |
| --- | --- | --- | --- |
| Forklift AGV | Lifting motor | Lifting a full load; simultaneous travel and lifting | Forklift AGV |
| Lifting AGV | Lifting mechanism | Lifting start; simultaneous lifting and travel | Lifting AGV |
| Roller AGV | Roller conveyor motor | Roller start-up and load transfer | Roller AGV |
| Composite mobile robot | Robot arm and auxiliary actuators | Simultaneous mobile-base and robot-arm operation | Composite Mobile Robot |

Coolyne products: [Forklift AGV](https://www.coolyne.com/products/agv-forklift), [Lifting AGV](https://www.coolyne.com/products/lifting-agv), [Roller AGV](https://www.coolyne.com/products/agv-roller), [Composite Mobile Robot](https://www.coolyne.com/products/composite-mobile-robot).

H2: How to Select a Wide-Input-Voltage AGV/AMR Solution

H3: Determine the Actual Input-Voltage Range

Identify the battery’s minimum and maximum voltage when fully charged, at a low state of charge, and under load. Also account for voltage drop in the power wiring. For example, a current of 30 A flowing through a circuit with a total loop resistance of 0.02 Ω produces a voltage drop of 0.6 V. Use the voltage available at the equipment input to determine the required input range for the motor driver and DC/DC converter.

H3: Calculate Continuous Power and Peak Current Requirements

Include the continuous and peak power requirements of the traction motors, lifting mechanisms, roller conveyors, and other actuators. Account for loads that may operate at the same time.

For equipment requiring 600 W of DC input power, the theoretical input current is:

| Input Voltage | Theoretical Input Current |
| --- | --- |
| 24 V | 25 A |
| 18 V | 33.3 A |

The lower the voltage, the higher the current required for the same power. Check that the battery, BMS, cables, and connectors can handle the required current.

H3: Check Motor Driver and DC/DC Converter Specifications

Check that each device’s allowable input-voltage range covers the vehicle’s actual operating range. For motor drivers, review speed, torque, and power derating at low input voltages. For DC/DC converters, confirm that the required output power is available at the minimum input voltage.

Also check the undervoltage-lockout (UVLO) and overvoltage-protection (OVP) thresholds, and whether the equipment can resume normal operation after the voltage returns to its acceptable range.

H3: Check the Operating Environment and Electrical Compatibility

Confirm that the onboard power and drive equipment meet the required operating-temperature, ingress-protection, vibration, and EMC specifications for the AGV’s installation and operating environment.

H3: Validate the Power Configuration Through Vehicle Testing

Testing should cover low-battery operation, loaded starts, simultaneous operation of multiple actuators, and regenerative braking. Monitor battery-terminal voltage, equipment input voltage, DC bus voltage, and DC/DC output voltage to identify undervoltage, overvoltage, or output derating.

If you are planning an AGV/AMR automation project, [contact Coolyne](https://www.coolyne.com/contact) to discuss vehicle selection and system integration requirements.
