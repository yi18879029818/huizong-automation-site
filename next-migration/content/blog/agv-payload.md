**Meta Title:** AGV Payload Capacity: Load Types and Selection Guide
**Meta Description:** Learn how AGV payload capacity varies by vehicle type, load characteristics, and operating conditions, and how to select the right load capacity.
**Excerpt:** Explore AGV payload capacity, load calculations, vehicle-specific limitations, and the factors that influence AGV selection and transport performance.
**Primary Keyword:** AGV Payload
**Related Keywords:** AGV Payload Capacity, AGV Load Capacity
**URL Slug:** agv-payload

H1: AGV Payload: Load Capacity and Selection Guide

In warehouses and factories, AGVs can transport pallets, racks, bins, and large industrial materials. Even when these loads weigh the same, differences in handling methods, load centers of gravity, and operating heights may require different AGV types and payload capacities.

H2: What Counts Toward an AGV's Payload?

AGV payload refers to the external load actually carried by an [automated guided vehicle (AGV)](https://www.coolyne.com/blog/agv-guide), typically expressed in kilograms (kg) or metric tons (t). Manufacturers generally use rated payload capacity to specify how much an AGV can carry under defined operating conditions.

The actual payload includes the goods and any pallets, bins, racks, fixtures, or other load carriers transported with them. For mobile robot bases intended for further integration, robotic arms, conveyor modules, and other equipment mounted on the base must also be included in its payload.

H2: AGV Payload Requirements for Different Material Handling Tasks

The way materials are carried, lifted, transferred, or towed determines which load specifications matter for a given task.

| Handling task / AGV | Key load specifications | Other relevant parameters |
| --- | --- | --- |
| Rack transport / Lifting AGV | Rated payload capacity | Lifting platform dimensions, lifting stroke |
| Conveyor transfer / Roller AGV | Vehicle payload capacity, roller conveyor capacity | Conveyor platform dimensions |
| Pallet handling / Forklift AGV | Rated capacity, residual capacity | Load center distance, lifting height |
| Multi-bin transport / Bin handling AGV | Per-bin payload, total vehicle payload | Load handling mechanism capacity |
| Cart towing / Tugger AGV | Maximum towing weight | Starting and continuous tractive force |
| Heavy loads / Heavy-duty AGV | Rated or project-specific design load | Load-bearing structure, support points |

H3: Rack and Mobile Shelving Transport

When loaded racks or mobile shelving units need to be moved between production areas, lifting AGVs carry the entire rack along with its contents.

If a factory plans to deploy AGVs using its existing racks, the vehicle dimensions and height must fit the clearance beneath the racks, and the lifting platform must match their supporting structure.

H3: Material Transfer Between Conveyors

When materials need to be transferred automatically between an AGV and a fixed conveyor or production equipment, the payload capacity of a [roller AGV](https://www.coolyne.com/blog/conveyor-agv-roller-agv-automated-load-transfer) is also limited by the capacity of its onboard roller conveyor module.

For example, installing a 200 kg roller conveyor module on a mobile robot base with a rated payload of 1,000 kg leaves a theoretical payload capacity of 800 kg. If the roller module is rated for 600 kg, the combined weight of the goods and their carriers cannot exceed 600 kg, provided all other loading conditions are met.

For a factory-integrated roller AGV whose rated payload is specified for the complete vehicle configuration, the weight of the roller module does not need to be deducted again.

H3: Pallet Transport and High-Level Rack Handling

Floor-level pallet transport and high-level rack storage impose different load requirements on forklift AGVs, even when the vehicles have identical rated capacities.

A forklift’s rated capacity generally corresponds to a specified load center distance, measured horizontally from the vertical face of the forks to the load’s center of gravity. When handling longer pallets or goods with a center of gravity closer to the fork tips, the allowable load may decrease.

For pallet storage in high-level racks, consult the manufacturer’s load capacity chart or residual capacity table based on the actual lifting height, load center distance, and attachment configuration.

H3: Multi-Bin Handling

When several bins need to be transported in a single trip, both the payload per bin and the total vehicle payload must be considered.

Suppose a bin handling AGV has six bin storage positions, a maximum payload of 30 kg per bin, and a total payload limit of 150 kg. If each of the six loaded bins weighs 30 kg, the total payload reaches 180 kg, exceeding the vehicle’s capacity.

For robots that automatically retrieve and store bins on racks, the maximum capacity of the load handling mechanism must also be considered.

H3: Multi-Cart Towing

[Tugger AGVs](https://www.coolyne.com/blog/tugger-agv-types-features-navigation-applications) are commonly used to deliver materials between production lines and can tow multiple carts at once. Their handling capability is generally expressed in terms of maximum towing weight and tractive force.

Even when the combined weight of the carts and goods is the same, cart wheel type, rolling resistance, and gradients along the transport route can affect the vehicle’s actual towing capacity.

H3: Large and Heavy Load Handling

When handling heavy materials such as large molds and metal rolls, the load-bearing structure of a [heavy-duty AGV](https://www.coolyne.com/blog/heavy-load-agvs-in-heavy-manufacturing) typically needs to be designed around the weight, dimensions, and support requirements of the load.

In a [heavy-roll AGV logistics project](https://www.coolyne.com/blog/how-we-designed-heavy-roll-agv-logistics-for-six-coating-lines) designed by Coolyne for six coating lines, raw material rolls measured up to approximately 3,300 mm in length, with a combined roll and air shaft weight of up to 2,500 kg. Both the roll and the air shaft were accounted for when determining the vehicle’s payload capacity.

H2: Rated Payload vs. Actual Load Capacity

H3: Load Center of Gravity

When transporting tall racks, large equipment, or other loads with a high center of gravity, the elevated center of gravity reduces AGV stability during turning, acceleration, and braking.

If the load’s center of gravity falls outside the vehicle’s permitted range, wheel loads may become uneven, potentially overloading individual wheels. Stability can be improved by repositioning the load, lowering the load platform, or using a more suitable vehicle design.

H3: Load Distribution

AGV load platforms typically have specified load distribution requirements.

For example, a large mold may rest on only a few small support points. Even if its weight is below the AGV’s rated payload, the concentrated loads at these points may exceed the local load-bearing capacity of the platform.

When transporting racks with support feet, molds, or large mechanical components, the local load-bearing capacity of the platform must be checked at the actual support points.

H3: Floor and Operating Conditions

If an AGV transport route includes ramps, vehicle selection should account for the permissible gradient under the actual load. Uneven floors can also cause uneven wheel loading and affect vehicle stability.

When deploying heavy-duty AGVs, the floor along the transport route must also be able to withstand the wheel loads resulting from the combined weight of the vehicle and its payload.

H2: How to Determine the Required AGV Payload Capacity

H3: Calculate the Maximum Actual Load

If an AGV needs to transport racks loaded with production materials, the payload calculation should include the weight of the materials, the rack, and any fixtures transported with it.

For example:

| Load component | Weight |
| --- | --- |
| Maximum material weight | 800 kg |
| Rack weight | 120 kg |
| Fixture weight | 30 kg |
| Total actual payload | 950 kg |

This transport task requires an AGV capable of carrying at least 950 kg under actual operating conditions. If material weights may increase or load carriers may change in the future, an appropriate payload margin should be allowed for during vehicle selection.

H3: Match the Load Capacity of Material Transfer Equipment

In automated production lines and warehouse systems, AGVs frequently transfer materials to and from conveyors, lifts, and other automated equipment. The weight that can be transported in a single trip is limited by the allowable loads of the equipment along the transport route.

In Coolyne’s [composite AGV feeding and handling project](https://www.coolyne.com/blog/how-we-designed-a-composite-agv-feeding-and-handling-cell), the roller conveyor system was designed around a load capacity of 300 kg. The onboard roller modules, transfer stations, and equipment-side transfer interfaces all needed to meet the corresponding load requirements.

H3: Payload Capacity and Transport Efficiency

For large-volume material transport between warehouses and production areas, a higher payload capacity can increase the amount carried per trip and reduce the number of transport tasks.

For frequent, small-batch deliveries to multiple production workstations, the actual load is often limited by workstation material requirements and available buffer space.

AGVs may operate under different speed, acceleration, and deceleration limits when loaded and unloaded. Increasing the payload also generally increases energy consumption during travel and lifting, affecting battery runtime and charging frequency.

Use the actual loaded operating speeds, acceleration and deceleration times, and charging requirements to estimate transport cycle times and fleet size. Together with the quantity delivered per trip and delivery frequency, these parameters help determine the required payload capacity.

H2: Find the Right AGV for Your Material Handling Needs

Coolyne provides AGV solutions tailored to your material weights, load carrier dimensions, handling methods, and site operating conditions, including vehicle selection, payload specifications, and transport efficiency assessments.

[Contact Coolyne](https://www.coolyne.com/contact) for a free project feasibility assessment and ROI analysis.
