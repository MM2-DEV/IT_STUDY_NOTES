---
description: Network devices and internetworking - repeater, hub, bridge, switch, router, brouter, gateway, modem, NIC and access point, the OSI layer of each device, collision and broadcast domains, bridges vs routers, hub vs switch vs router, and network interconnection, and VLANs and trunking (VLAN types, access and trunk ports, 802.1Q tagging, inter-VLAN routing, VTP and DTP).
updated: 2026-11-08
---

## Network Devices Used at Each Layer {#network-devices-used-at-each-layer}

### Network Devices

Network (connecting) devices are **hardware devices that connect computers and networks and control the flow of data between them**.

Each device works at a particular layer of the OSI model, which decides what information it uses (signals, MAC addresses, IP addresses or application data).

![Network devices and the OSI layers at which they work](/diagrams/computer-networks/devices-layers.svg)

### Physical Layer Devices

#### Repeater

A repeater is a **physical-layer device that regenerates a weak or corrupted signal and retransmits it**, so that it can travel a longer distance.

It works with **signals (bits)** only: it does not read addresses, filter traffic or connect different types of networks. A repeater connects two segments of the **same LAN** (for example, extending an Ethernet cable). A **digital** repeater regenerates the original bit pattern, while an **analog** one only amplifies (including the noise).

#### Hub

A hub is a **physical-layer device that connects several devices in a star network and repeats every incoming signal to all its other ports** (a multiport repeater).

It does not check addresses, so all devices receive all data, and all ports share one **collision domain** and bandwidth; it works in half-duplex mode. Hubs are now largely replaced by switches.

Types of hubs:

1. **Passive hub** — only connects the cables; does not amplify or regenerate the signal (needs no power).
2. **Active hub** — regenerates (amplifies) the signal before sending it out; needs power.
3. **Intelligent (smart) hub** — an active hub with management features (such as SNMP monitoring).

#### Modem

A modem (modulator–demodulator) is a **device that converts digital data from a computer into analog signals for transmission (modulation) and converts received analog signals back into digital data (demodulation)**.

It connects a computer or LAN to an ISP over telephone lines (DSL modem), cable TV lines (cable modem) or fibre (ONT).

### Data Link Layer Devices

#### Network Interface Card (NIC)

A network interface card (NIC) is a **hardware component that connects a computer to a network**.

It has a unique 48-bit **MAC (physical) address** and works at the **physical and data link layers**. It can be wired (Ethernet) or wireless (Wi-Fi), internal (expansion slot or built into the motherboard) or external (USB).

#### Bridge

A bridge is a **data-link-layer device that connects two LAN segments and forwards or filters frames using their MAC addresses**.

It keeps a **table of MAC addresses** for each port: a frame is forwarded only if its destination is on the other segment, otherwise it is **filtered** (dropped). This divides the network into separate **collision domains** and reduces traffic. A bridge usually has only two (or a few) ports and forwards in software.

Types of bridges:

1. **Transparent (learning) bridge** — invisible to the stations; it **learns** the MAC addresses on each port automatically from the source addresses of frames and builds its table itself (used in Ethernet; the **spanning tree protocol** prevents loops).
2. **Source-routing bridge** — the **sending station** decides the route and puts it in the frame; the bridge simply follows it (used in Token Ring).

#### Switch

A switch is a **data-link-layer device that connects many devices and forwards each frame only to the port of its destination, using MAC addresses**.

It is a multiport bridge: it learns the MAC addresses on each port, works in **full duplex**, and gives each port its own **collision domain**, so many devices can communicate at the same time without collisions. It forwards frames in hardware (ASICs) by **store-and-forward**, **cut-through** or **fragment-free** switching. Switches are the main devices in modern LANs; managed switches support VLANs. A **layer-3 switch** can also route packets using IP addresses.

#### Access Point (AP)

A wireless access point is a **device that connects wireless devices to a wired network (LAN) using Wi-Fi (IEEE 802.11)**. It works at the data link layer, acting as a bridge between the wireless and wired network.

### Network Layer Devices

#### Router

A router is a **network-layer device that connects different networks and forwards packets between them by choosing the best path using IP addresses**.

It keeps a **routing table**, built manually or by **routing protocols** (RIP, OSPF, BGP), and uses it to forward each packet towards its destination. A router separates both **collision domains** and **broadcast domains**, can connect LANs to WANs (and to the Internet), and often provides **NAT**, firewall and DHCP functions.

#### Brouter

A brouter (bridging router) is a **device that works as both a bridge and a router**: it **routes** packets of routable protocols (such as IP) and **bridges** frames of non-routable protocols.

It works at the data link and network layers and is rarely used today.

### Upper Layer Device

#### Gateway

A gateway is a **device that connects two networks using different protocols and converts data from one protocol to the other**.

It is a protocol converter and usually works at the **upper layers (transport to application)**, but can work at all seven layers. It is the entry and exit point of a network. Examples: an e-mail gateway between different mail systems, a VoIP gateway between the telephone network and an IP network, and an IoT gateway.

### Collision Domain and Broadcast Domain

1. **Collision domain** — the part of a network in which **frames sent at the same time can collide** (on a shared medium in half-duplex mode).
2. **Broadcast domain** — the part of a network that **receives every broadcast frame** sent by any device in it.

| Device | Breaks collision domains | Breaks broadcast domains |
| --- | --- | --- |
| Repeater | No | No |
| Hub | No | No |
| Bridge | Yes | No |
| Switch | Yes (each port is one) | No (unless VLANs are used — see [VLANs and Trunking](#vlans-and-trunking)) |
| Router | Yes | Yes (each interface is one) |

### Hub vs Switch vs Router

| Basis | Hub | Switch | Router |
| --- | --- | --- | --- |
| OSI layer | Physical (1) | Data link (2) | Network (3) |
| Address used | None | MAC address | IP address |
| Data unit | Bits / signals | Frames | Packets |
| Forwarding | Broadcasts to all ports | Sends only to the destination port | Sends along the best path to another network |
| Collision domain | One shared | One per port | One per interface |
| Broadcast domain | One | One | One per interface |
| Duplex | Half | Full | Full |
| Used to connect | Devices in a LAN | Devices in a LAN | Different networks (LAN–WAN, Internet) |
| Intelligence | None ("dumb") | Learns MAC addresses | Routing table, routing protocols |

## Bridges and Routers {#bridges-and-routers}

### Bridge vs Router

| Basis | Bridge | Router |
| --- | --- | --- |
| OSI layer | Data link (2) | Network (3) |
| Address used | MAC (physical) address | IP (logical) address |
| Connects | Segments of the same LAN (same network) | Different networks (LANs and WANs) |
| Table | MAC address (bridging) table, learned | Routing table (static or dynamic) |
| Path selection | No routing; one path | Chooses the best of several paths |
| Broadcasts | Forwarded (one broadcast domain) | Not forwarded (separate broadcast domains) |
| Collision domains | Separated | Separated |
| Protocol dependence | Transparent to upper-layer protocols | Must understand the network-layer protocol (such as IP) |
| Ports | Usually two | Several |
| Speed | Faster (simple filtering) | Slower (more processing per packet) |

### Switch vs Bridge

| Basis | Bridge | Switch |
| --- | --- | --- |
| Ports | Few (usually 2) | Many (8, 24, 48 …) |
| Forwarding | Software | Hardware (ASIC), faster |
| Switching method | Store-and-forward | Store-and-forward, cut-through, fragment-free |
| Buffers and error checking | Limited | Yes |

## Network Interconnection {#network-interconnection}

### Internetworking

Internetworking is the **connection of two or more separate networks — possibly of different types — so that devices on them can communicate as one larger network (an internet)**.

The network formed is called an **internetwork (internet)**; the global Internet is the largest example. Different interconnecting devices are used depending on how different the networks are:

1. **Repeaters and hubs** — join cable **segments of the same LAN** at the physical layer; they extend the network but do not reduce traffic.
2. **Bridges and switches** — join **LAN segments** at the data link layer into an **extended LAN**, filtering frames by MAC address and dividing collision domains.
3. **Routers** — join **different networks** (LANs, MANs, WANs) at the network layer, routing packets by IP address and dividing broadcast domains; the Internet is built from routers.
4. **Gateways** — join networks that use **completely different protocols** (for example, different addressing or message formats), converting between them at the upper layers.

### Need for Internetworking

1. To let users in different networks (offices, branches, organizations) share data and resources.
2. To extend a network beyond the limits of distance and number of devices of one LAN.
3. To divide a large network into smaller segments for better performance and security.
4. To connect private networks to the Internet.

## VLANs and Trunking {#vlans-and-trunking}

### Definition of VLAN

**A VLAN (Virtual Local Area Network)** is a logical group of devices that communicate as if they were on the same LAN, even though they may be connected to different physical switches, created by configuring switches rather than by cabling.

A normal switch puts all its ports in one **broadcast domain**: a broadcast sent by any computer reaches every computer. A VLAN divides one physical switch (or several switches) into several **logical networks**, and **each VLAN is a separate broadcast domain**. For example, the computers of the Accounts department can be put in VLAN 10 and those of the HR department in VLAN 20, even if they sit on the same floor and use the same switches; a broadcast in VLAN 10 never reaches VLAN 20. VLANs work at the **data link layer (Layer 2)** and are defined by the standard **IEEE 802.1Q**.

![Two VLANs (10 and 20) spread over two switches; PCs connect to access ports, and a trunk link with 802.1Q tags joins the switches](/diagrams/computer-networks/vlan-trunk.svg)

### Why VLANs Are Used (Advantages)

1. VLANs **reduce broadcast traffic**, because each VLAN is a smaller broadcast domain, so the network performs better.
2. VLANs **improve security**, because the traffic of one group (for example, Accounts) is kept separate from other groups.
3. VLANs give **flexibility**, because users are grouped by department or function, not by location, and a user who moves to another desk can be kept in the same VLAN by configuration, without recabling.
4. VLANs **reduce cost**, because separate physical networks and extra switches are not needed for each department.
5. VLANs make it **easy to give priority** to some traffic, for example by putting IP telephones in a voice VLAN with higher priority.

### Disadvantages of VLANs

1. VLANs make the network **more complex** to configure and troubleshoot.
2. Devices in different VLANs **cannot communicate without a router or a Layer 3 switch**.
3. A wrong configuration can let an attacker jump from one VLAN to another (**VLAN hopping**).
4. The number of VLANs is limited to **4,094**, which can be too few for very large networks.

### Types of VLAN

#### By Purpose

1. **Default VLAN:** the VLAN to which all switch ports belong when the switch is first started; it is **VLAN 1** and cannot be deleted or renamed.
2. **Data (user) VLAN:** a VLAN that carries only the traffic generated by users; it is the most common type.
3. **Voice VLAN:** a VLAN that carries voice-over-IP (VoIP) traffic and is given priority, so that calls have low delay and jitter.
4. **Management VLAN:** a VLAN used to manage the switches (for example, through SSH or SNMP); by default it is VLAN 1, but a different VLAN is safer.
5. **Native VLAN:** the VLAN whose frames are sent **without a tag** on an 802.1Q trunk; by default it is VLAN 1, and it must be the same on both ends of the trunk.

#### By Membership

1. **Static (port-based) VLAN:** the administrator assigns each switch port to a VLAN, and every device connected to that port belongs to that VLAN.
2. **Dynamic VLAN:** the switch decides the VLAN of a device automatically, from its MAC address, its protocol type or the user's login (using a server or policy database).

| Basis | Static VLAN | Dynamic VLAN |
| --- | --- | --- |
| Basis of membership | In a static VLAN, membership is decided by the switch port. | In a dynamic VLAN, membership is decided by the device's MAC address, protocol or user login. |
| Configuration | A static VLAN is configured manually on each port by the administrator. | A dynamic VLAN is assigned automatically by the switch, using a server or policy database. |
| Moving a device | When a device moves to another port, a static VLAN must be reconfigured. | When a device moves to another port, it keeps its dynamic VLAN automatically. |
| Complexity | A static VLAN is simple and secure. | A dynamic VLAN is flexible but needs extra setup (a server or database). |

#### VLAN ID Ranges

A VLAN is identified by a **12-bit VLAN ID**, which gives 2¹² = 4,096 values. IDs **0 and 4095 are reserved**, so **4,094 VLANs (1 to 4094)** can be used:

1. VLAN 1 is the default VLAN.
2. VLANs 2–1001 are the **normal range**.
3. VLANs 1002–1005 are reserved for old FDDI and Token Ring networks.
4. VLANs 1006–4094 are the **extended range**.

### Access Ports and Trunk Ports

**An access port** is a switch port that belongs to only one VLAN and connects an end device, such as a computer or printer; its frames carry no VLAN tag.

**A trunk port** is a switch port that carries the traffic of many VLANs over a single link, between two switches or between a switch and a router; its frames carry an 802.1Q VLAN tag (except those of the native VLAN).

**Trunking** is needed because, without it, a separate cable would be required between two switches for every VLAN. With a trunk, one link carries all the VLANs, and the tag on each frame tells the receiving switch which VLAN the frame belongs to.

| Basis | Access port | Trunk port |
| --- | --- | --- |
| VLANs carried | An access port carries the traffic of only one VLAN. | A trunk port carries the traffic of many VLANs. |
| Connected device | An access port connects an end device such as a PC or printer. | A trunk port connects a switch to another switch or to a router. |
| Frames | An access port sends and receives untagged frames. | A trunk port sends tagged (802.1Q) frames, except for the native VLAN. |
| Cisco command | An access port is set with `switchport mode access` and `switchport access vlan 10`. | A trunk port is set with `switchport mode trunk`. |

### IEEE 802.1Q VLAN Tagging

**IEEE 802.1Q** is the open standard for VLAN tagging: it inserts a 4-byte tag into each Ethernet frame sent on a trunk, to show which VLAN the frame belongs to.

The 4-byte (32-bit) tag is inserted between the **source MAC address** and the **EtherType/Length** field, and the frame check sequence (FCS) is recalculated. The tag has four fields:

1. **TPID (Tag Protocol Identifier), 16 bits:** always **0x8100**; it tells the switch that the frame is tagged.
2. **PCP (Priority Code Point), 3 bits:** the frame's priority (0–7, eight levels), defined by IEEE 802.1p and used for QoS.
3. **DEI (Drop Eligible Indicator), 1 bit:** shows that the frame may be dropped first during congestion.
4. **VID (VLAN Identifier), 12 bits:** the VLAN number (1–4094).

Because of the tag, the largest Ethernet frame grows from 1,518 bytes to **1,522 bytes**. Cisco's older trunking protocol, **ISL (Inter-Switch Link)**, is proprietary: it encapsulates the whole frame with a 26-byte header and a 4-byte trailer and has no native VLAN, so 802.1Q has replaced it.

![The 802.1Q tag inserted after the source MAC address, with its TPID, PCP, DEI and VID fields](/diagrams/computer-networks/dot1q-tag.svg)

### Inter-VLAN Routing

Devices in different VLANs are in different networks, so a **Layer 3 device** is needed for them to communicate. This is called **inter-VLAN routing**. There are two common methods:

1. **Router-on-a-stick:** one router interface is connected to the switch by a trunk and divided into **sub-interfaces**, one for each VLAN. Each sub-interface is configured with `encapsulation dot1q <VLAN number>` and an IP address that is the default gateway of that VLAN (for example, sub-interface fa0/0.10 for VLAN 10 with 192.168.10.1). It is cheap, but the single link can become a bottleneck.
2. **Layer 3 switch:** the switch itself routes between VLANs, using one **switched virtual interface (SVI)** per VLAN (for example, `interface vlan 10` with 192.168.10.1) after `ip routing` is enabled. It is faster than router-on-a-stick, because switching and routing are done in one device.

### VTP and DTP

1. **VTP (VLAN Trunking Protocol):** a Cisco protocol that keeps the list of VLANs the same on all switches of a domain by sending advertisements over the trunks. A switch can be a **server** (creates, changes and deletes VLANs), a **client** (receives the VLAN list but cannot change it) or **transparent** (forwards advertisements but keeps its own VLAN list).
2. **DTP (Dynamic Trunking Protocol):** a Cisco protocol that negotiates whether a link between two switches becomes a trunk. Its modes are access, trunk, dynamic auto and dynamic desirable; two ports in dynamic auto mode do **not** form a trunk, while dynamic desirable forms a trunk with a trunk, desirable or auto port.

### Differences Between LAN and VLAN

| Basis | LAN | VLAN |
| --- | --- | --- |
| Nature | A LAN is a physical network in a limited area. | A VLAN is a logical network created by configuring switches. |
| Broadcast domain | A LAN is one broadcast domain. | VLANs create several broadcast domains on the same hardware. |
| Grouping | In a LAN, devices are grouped by where they are physically connected. | In a VLAN, devices are grouped by department or function, wherever they are. |
| Changes | Moving a user in a LAN may need recabling. | Moving a user in a VLAN needs only a configuration change. |
| Cost | Separate LANs need separate hardware, which costs more. | VLANs reuse the same switches, which costs less. |
| Security | A LAN is separated from others physically. | A VLAN is separated from others logically. |
| Standard | A LAN is defined by Ethernet (IEEE 802.3). | A VLAN is defined by IEEE 802.1Q. |

## References {#references}

**TutorialsPoint**

- [Repeaters](https://www.tutorialspoint.com/data_communication_computer_network/repeaters.htm), [Bridges](https://www.tutorialspoint.com/data_communication_computer_network/bridges.htm), [Switches](https://www.tutorialspoint.com/data_communication_computer_network/switches.htm), [Gateways](https://www.tutorialspoint.com/data_communication_computer_network/gateways.htm), [Network Interface Card](https://www.tutorialspoint.com/data_communication_computer_network/network_interface_card_nic.htm) and [Basic Network Hardware](https://www.tutorialspoint.com/data_communication_computer_network/basic_network_hardware.htm) — accessed 2026-11-06 (functions and types of each device; transparent and source-routing bridges). Its bridge page says a bridge "accepts all the packets and amplifies all of them" and then that it passes "only selective packets"; a bridge filters frames, as described above.
- [What are the types of Virtual LAN (VLAN)?](https://www.tutorialspoint.com/article/what-are-the-types-of-virtual-lan-vlan) — accessed 2026-11-08
- [Access and trunk ports](https://www.tutorialspoint.com/article/access-and-trunk-ports) — accessed 2026-11-08
- [Understanding ISL and IEEE 802.1Q VLAN Tagging Protocol](https://tutorialspoint.com/understanding-inter-switch-link-isl-and-ieee-802-1q-vlan-tagging-protocol) — accessed 2026-11-08
- [Difference between LAN and VLAN](https://www.tutorialspoint.com/article/difference-between-lan-and-vlan) — accessed 2026-11-08

**GeeksforGeeks**

- [Network Devices (Hub, Repeater, Bridge, Switch, Router, Gateways)](https://www.geeksforgeeks.org/computer-networks/network-devices-hub-repeater-bridge-switch-router-gateways/) — accessed 2026-11-06 (layer of each device, hub vs switch vs router table, brouter, access point). It heads the gateway section "Layer 4–7" but says in the text that a gateway works at all seven layers; both are reflected above.
- [Difference between Switch and Bridge](https://www.geeksforgeeks.org/computer-networks/difference-between-switch-and-bridge/) and [Difference between Router and Switch](https://www.geeksforgeeks.org/computer-networks/difference-between-router-and-switch/) — accessed 2026-11-06. The router–switch page gives speeds such as "1–10 Mbps" for routers, which are outdated and are not used.
- [Virtual LAN (VLAN)](https://www.geeksforgeeks.org/computer-networks/virtual-lan-vlan/) — accessed 2026-11-08
- [Types of Virtual LAN (VLAN)](https://www.geeksforgeeks.org/computer-networks/types-of-virtual-lan-vlan/) — accessed 2026-11-08
- [Difference Between Trunk Port and Access Port](https://www.geeksforgeeks.org/computer-networks/difference-between-trunk-port-and-access-port/) — accessed 2026-11-08
- [Inter-Switch Link (ISL) and IEEE 802.1Q](https://www.geeksforgeeks.org/computer-networks/inter-switch-link-isl-ieee-802-1q/) — accessed 2026-11-08
- [Difference Between Default VLAN and Native VLAN](https://www.geeksforgeeks.org/computer-networks/difference-between-default-vlan-and-native-vlan/) — accessed 2026-11-08
- [Configuration of Router on a stick](https://www.geeksforgeeks.org/computer-networks/configuration-of-router-on-a-stick/) and [Inter VLAN Routing by Layer 3 Switch](https://www.geeksforgeeks.org/computer-networks/inter-vlan-routing-layer-3-switch/) — accessed 2026-11-08
- [VLAN Trunking Protocol (VTP)](https://www.geeksforgeeks.org/computer-networks/vlan-trunking-protocol-vtp/) and [Dynamic Trunking Protocol (DTP)](https://www.geeksforgeeks.org/computer-networks/dynamic-trunking-protocol-dtp/) — accessed 2026-11-08

**TpointTech**

- [Collision Domain and Broadcast Domain](https://www.tpointtech.com/collision-domain-and-broadcast-domain), [Router vs Bridge](https://www.tpointtech.com/router-vs-bridge) and [Switch vs Router](https://www.tpointtech.com/switch-vs-router) — accessed 2026-11-06 (which devices separate collision and broadcast domains; bridge vs router table)
- [VLAN (Virtual LAN)](https://www.tpointtech.com/vlan-virtual-lan) — accessed 2026-11-08 (802.1Q tag fields; static and dynamic VLANs)

**Programiz**

- Programiz has no page on network devices (checked 2026-11-06).

**Additional sources**

- [IEEE 802.1Q](https://en.wikipedia.org/wiki/IEEE_802.1Q) — Wikipedia (tag fields, reserved VLAN IDs 0 and 4095, the 1,522-byte maximum frame) — accessed 2026-11-08

Issues found on the reference websites (VLANs and trunking) and how they were resolved:

1. TpointTech, TutorialsPoint and one GeeksforGeeks list say 4,096 VLANs are available; the 12-bit VLAN ID has 4,096 values, but 0 and 4095 are reserved, so 4,094 VLANs can be used (GeeksforGeeks' main VLAN page and the IEEE 802.1Q standard, through Wikipedia).
2. GeeksforGeeks' LAN-vs-VLAN table has wrong rows (for example, that VLANs were "developed in 2003" and use "ISP and VTP" protocols); TutorialsPoint's comparison was used instead.
3. GeeksforGeeks' types page says there are five types and then lists eight, and describes the native VLAN incorrectly; TutorialsPoint's five purpose-based types and the static/dynamic membership types are used.
4. GeeksforGeeks' trunk-vs-access table says an access port "uses 802.1Q" while also saying it does not support tagging; access ports carry untagged frames.
