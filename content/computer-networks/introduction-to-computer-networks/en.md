---
description: Introduction to computer networks - computer network and its uses, the Internet and its history, networking protocols and their elements, network edge (end systems and access networks) and network core (packet and circuit switching), delays and throughput, protocol layers and encapsulation, and types of networks (PAN, LAN, MAN, WAN), and network delays, throughput, goodput and the bandwidth-delay product with worked examples.
updated: 2026-11-08
---

## Overview of the Internet {#overview-of-the-internet}

### Computer Network

A computer network is a **collection of interconnected computers and other devices that communicate with each other to share data and resources**.

The devices (nodes) are connected by wired or wireless **links** and follow common rules called **protocols**. Data is divided into **packets**, and each device is identified by an address (such as an IP address).

#### Components of a Computer Network

1. **Nodes (end devices)** — computers, servers, phones, printers.
2. **Network interface card (NIC)** — connects a device to the network; wired (Ethernet) or wireless (Wi-Fi); it has a unique **MAC address**.
3. **Transmission media** — twisted-pair cable, coaxial cable, optical fibre, or wireless (radio).
4. **Connecting devices** — hub, switch, router, bridge, gateway, modem, access point.
5. **Protocols and software** — rules and programs that control communication.

#### Uses of Computer Networks

1. **Resource sharing** — printers, storage and software are shared by many users.
2. **Information sharing and communication** — e-mail, messaging, file transfer, the web, video conferencing, IP telephony.
3. **Centralized data management** and backup.
4. **Remote access** and cloud computing.
5. **Reliability and cost saving** — data can be replicated, and expensive equipment is shared.

#### Advantages and Disadvantages of Computer Networks

1. **Advantages:**
   1. Resource sharing.
   2. Lower cost.
   3. Fast communication.
   4. Centralized data.
   5. Scalability.
   6. Remote access.
2. **Disadvantages:**
   1. Security threats (viruses, hacking).
   2. Cost of setting up and maintaining the network.
   3. Dependence on the network (a failure affects many users).
   4. The need for skilled administrators.

### The Internet

The Internet is a **worldwide network of networks** that connects billions of computing devices using the **TCP/IP protocol suite**.

It can be described in two ways:

1. **Nuts-and-bolts view** — the Internet consists of **end systems (hosts)** such as PCs, phones and servers, connected by **communication links** (copper, fibre, radio) and **packet switches** (routers and link-layer switches); end systems reach it through **Internet service providers (ISPs)**, and everything runs on **protocols** such as TCP, IP and HTTP, defined by **Internet standards** (RFCs of the IETF).
2. **Services view** — the Internet is an **infrastructure that provides services to distributed applications** (web, e-mail, video streaming, social media); it provides a **socket interface** through which a program on one end system asks the Internet to deliver data to a program on another end system.

#### ISPs

End systems access the Internet through **Internet service providers (ISPs)** — residential, corporate, university and mobile ISPs. Lower-tier (**access**) ISPs connect to **regional ISPs**, which connect to **tier-1 ISPs** (global backbone providers); ISPs also connect directly to each other at **Internet exchange points (IXPs)**. So the Internet is a **network of networks**.

### History of the Internet

1. **1969 — ARPANET:** the US Department of Defense's Advanced Research Projects Agency (ARPA) built **ARPANET**, the first operational **packet-switched** network, connecting four nodes: UCLA, Stanford Research Institute (SRI), UC Santa Barbara and the University of Utah. The first message was sent from UCLA to SRI on **29 October 1969**.
2. **1971–1972 — e-mail:** Ray Tomlinson wrote the first network e-mail program and introduced the **@** sign.
3. **1974 — TCP/IP:** **Vinton Cerf and Robert Kahn** designed the TCP/IP protocols for connecting different networks.
4. **1 January 1983 — TCP/IP adopted:** ARPANET switched to TCP/IP; the **Domain Name System (DNS)** was also introduced in 1983–1984.
5. **1986 — NSFNET:** the US National Science Foundation's network became the backbone connecting universities; ARPANET was decommissioned in **1990**.
6. **1989–1991 — World Wide Web:** **Tim Berners-Lee** at CERN proposed the Web in 1989 (with HTML, HTTP and URLs) and made it public in 1991.
7. **1990s onwards — commercial Internet:** commercial ISPs, web browsers (Mosaic 1993, Netscape 1994), e-commerce, and later broadband, wireless, smartphones and cloud services.

## Overview of Networking Protocols {#overview-of-networking-protocols}

### Definition of Protocol

A protocol is a **set of rules that governs data communication between devices**, defining the format and order of messages exchanged and the actions taken on sending and receiving them.

Without a common protocol, two devices can be connected but cannot understand each other — just as two people need a common language.

### Key Elements of a Protocol

1. **Syntax** — the **structure or format** of the data: the order and meaning of fields (for example, the first 8 bits are the sender's address).
2. **Semantics** — the **meaning** of each section of bits and the **action** to be taken (for example, what a particular control field means).
3. **Timing** — **when** data should be sent and **how fast** (speed matching and sequencing).

### Examples of Protocols

| Protocol | Full form | Use | Port |
| --- | --- | --- | --- |
| HTTP / HTTPS | Hypertext Transfer Protocol (Secure) | Web pages | 80 / 443 |
| FTP | File Transfer Protocol | File transfer | 20 (data), 21 (control) |
| SMTP | Simple Mail Transfer Protocol | Sending e-mail | 25 |
| POP3 / IMAP | Post Office Protocol / Internet Message Access Protocol | Receiving e-mail | 110 / 143 |
| DNS | Domain Name System | Name to IP address | 53 |
| DHCP | Dynamic Host Configuration Protocol | Automatic IP addresses | 67, 68 |
| Telnet / SSH | — / Secure Shell | Remote login | 23 / 22 |
| SNMP | Simple Network Management Protocol | Network management | 161, 162 (UDP) |
| TCP | Transmission Control Protocol | Reliable, connection-oriented transport | — |
| UDP | User Datagram Protocol | Fast, connectionless transport | — |
| IP | Internet Protocol | Addressing and routing of packets | — |

### Standards Organizations

Protocols are standardized so that equipment from different makers can work together:

1. **IETF** (Internet Engineering Task Force) — Internet standards published as **RFCs** (TCP/IP, HTTP).
2. **IEEE** (Institute of Electrical and Electronics Engineers) — LAN standards such as **802.3 (Ethernet)** and **802.11 (Wi-Fi)**.
3. **ISO** (International Organization for Standardization) — the **OSI model**.
4. **ITU-T** — telecommunication standards.
5. **W3C** (World Wide Web Consortium) — web standards such as HTML and CSS.

## Network Edge and Network Core {#network-edge-and-network-core}

### Network Edge

The network edge is the **part of the network where the end systems (hosts) and their access networks are located**.

1. **End systems (hosts)** — computers, phones, servers and other devices that run applications. They work either as **clients and servers** (a client requests and a server provides a service) or as **peers** (peer-to-peer).
2. **Access network** — the network that **connects an end system to its first (edge) router**:
   - **Home access:** **DSL** (over the telephone line), **cable** (over the cable TV network, HFC), **FTTH** (fibre to the home) and fixed wireless.
   - **Enterprise and campus access:** **Ethernet** LANs and **Wi-Fi** (wireless LAN).
   - **Wide-area wireless access:** **cellular** networks (4G LTE, 5G).
3. **Physical media** — **guided** (twisted-pair copper, coaxial cable, optical fibre) and **unguided** (terrestrial radio, satellite).

### Network Core

The network core is the **mesh of interconnected packet switches (routers) and links that connects the access networks of the Internet**.

Data is moved through the core by one of two switching methods:

1. **Packet switching** — messages are broken into **packets**, which are sent through the network independently. Routers use **store-and-forward transmission**: a router must receive the **whole packet** before it starts sending it on the outgoing link. Packets wait in **output queues (buffers)** when the link is busy, which causes **queuing delay**, and **packet loss** if the buffer is full. Each router uses a **forwarding table** (filled by **routing protocols**) to choose the output link. Links are shared on demand, so resources are used efficiently. The Internet uses packet switching.
2. **Circuit switching** — a **dedicated end-to-end path (circuit)** with reserved bandwidth is set up for the whole duration of a communication, as in the traditional telephone network. Transmission rate is guaranteed, but the reserved capacity is wasted during silent periods. A link is shared among circuits by **FDM** (frequency-division multiplexing — each circuit gets a frequency band) or **TDM** (time-division multiplexing — each circuit gets a time slot in every frame).

![The Internet: end systems and access networks at the edge, connected by routers in the network core](/diagrams/computer-networks/internet-structure.svg)

| Basis | Packet switching | Circuit switching |
| --- | --- | --- |
| Path | No dedicated path; packets routed independently | Dedicated path set up before communication |
| Resource reservation | None; shared on demand | Bandwidth reserved for the whole call |
| Setup | Not needed | Call setup needed |
| Efficiency | High (no idle reserved capacity) | Low for bursty data |
| Delay | Variable (queuing) | Constant after setup |
| Example | The Internet | Traditional telephone network |

### Delay, Loss and Throughput

A packet travelling from one node to the next suffers four delays:

1. **Processing delay (d_proc)** — time to examine the packet header and decide where to send it (microseconds).
2. **Queuing delay (d_queue)** — time waiting in the output buffer for the link; it depends on the traffic (congestion).
3. **Transmission delay (d_trans)** — time to **push all the bits of the packet onto the link**.
4. **Propagation delay (d_prop)** — time for a bit to **travel along the link** from one end to the other.

> **d_nodal = d_proc + d_queue + d_trans + d_prop**

> **d_trans = L ÷ R**

> **d_prop = d ÷ s**

Here:

1. **L** — packet length in bits.
2. **R** — transmission rate (bandwidth) of the link in bits per second.
3. **d** — length of the physical link in metres.
4. **s** — propagation speed of the signal in the medium (about 2 × 10⁸ m/s in copper or fibre).

**Worked example:** a 1,500-byte packet is sent over a 10 Mbps link 2,000 km long (s = 2 × 10⁸ m/s), ignoring processing and queuing.

1. L = 1,500 × 8 = 12,000 bits.
2. d_trans = 12,000 ÷ (10 × 10⁶) = **1.2 ms**.
3. d_prop = (2,000 × 10³) ÷ (2 × 10⁸) = **10 ms**.
4. Total delay = 1.2 + 10 = **11.2 ms**.

**Throughput** is the **rate (bits per second) at which data is actually delivered** from sender to receiver.

For a path of several links, the throughput is the rate of the slowest link — the **bottleneck link**: throughput = **min(R₁, R₂, …, Rₙ)**. **Example:** a server link of 2 Mbps and a client link of 1 Mbps give a throughput of 1 Mbps, so a 4 MB file (32 Mbit) takes 32 ÷ 1 = **32 seconds**.

## Protocol Layers and Service Models {#protocol-layers-and-service-models}

### Protocol Layering

Protocol layering is the **organization of the protocols of a network into layers, where each layer provides services to the layer above it using the services of the layer below it**.

Each layer performs a set of related functions; the protocols of a layer communicate with the same layer on the other machine. This **service model** makes a complex system easier to design, understand and change: a layer's implementation can be changed without affecting the other layers.

**Advantages of layering:**

1. It breaks a complex task into smaller parts.
2. Makes the system modular.
3. Allows standardization and independent updating of each layer.

**Disadvantage:**

1. Some functions may be repeated in several layers.
2. A layer may need information that is hidden in another layer.

### The Five-Layer Internet Protocol Stack

1. **Application layer** — network applications and their protocols (HTTP, SMTP, FTP, DNS); data unit: **message**.
2. **Transport layer** — delivers messages between application processes (TCP, UDP); data unit: **segment**.
3. **Network layer** — moves datagrams from source host to destination host through routers (IP, routing protocols); data unit: **datagram (packet)**.
4. **Link layer** — moves frames between neighbouring nodes over a single link (Ethernet, Wi-Fi, PPP); data unit: **frame**.
5. **Physical layer** — moves the individual **bits** over the medium (cable, fibre, radio).

The seven-layer **OSI model** adds a **presentation** and a **session** layer between the application and transport layers; it is explained in [OSI and TCP/IP Models](/topics/computer-networks/osi-and-tcp-ip).

### Encapsulation

At the sender, each layer **adds its own header** (control information) to the data received from the layer above, and passes the result to the layer below; this is called **encapsulation**. At the receiver, each layer **removes its header** (decapsulation) and passes the data up. So an application message becomes a transport-layer segment, then a network-layer datagram, then a link-layer frame, and finally bits on the medium.

![Encapsulation: the application message M gets a transport header, a network header and a link header as it moves down the layers](/diagrams/computer-networks/encapsulation.svg)

## Types of Networks: LAN, MAN, WAN {#types-of-networks-lan-man-wan}

### Types of Networks by Area

There are four main types of computer networks by geographical area:

1. **PAN (Personal Area Network)** — a network for **one person's devices** within a range of about **10 metres**, for example a phone connected to earbuds, a smartwatch or a laptop by **Bluetooth**, USB or infrared. A Bluetooth PAN of up to 8 devices is called a **piconet**.
2. **LAN (Local Area Network)** — a network covering a **small area such as a room, building, school or campus** (up to a few kilometres), usually **privately owned**, with **high speed** (100 Mbps–10 Gbps and more), low error rate and low cost. It uses **Ethernet** and **Wi-Fi**. Example: an office or school computer lab network.
3. **MAN (Metropolitan Area Network)** — a network covering a **city or town** (about 5–50 km), connecting several LANs, often owned by a service provider or government. It uses optical fibre, Metro Ethernet and wireless links. Example: a city's cable TV network or a city-wide network of bank branches.
4. **WAN (Wide Area Network)** — a network covering a **large geographical area such as a country or continent**, connecting LANs and MANs through leased lines, satellite links, SONET and other public or shared links. It has lower speed and higher delay and error rate than a LAN, and is expensive. Example: **the Internet** (the largest WAN), and the networks of banks and airlines.

A **CAN (Campus Area Network)** connects the LANs of a university or company campus.

### LAN vs MAN vs WAN

| Basis | LAN | MAN | WAN |
| --- | --- | --- | --- |
| Full form | Local Area Network | Metropolitan Area Network | Wide Area Network |
| Area | Building or campus (up to a few km) | City (about 5–50 km) | Country, continent or world |
| Ownership | Private (one organization) | Private or public | Usually public / many organizations |
| Speed | High | Moderate to high | Lower |
| Delay and errors | Low | Moderate | High |
| Cost | Low | Moderate | High |
| Media | Twisted pair, Ethernet, Wi-Fi | Fibre, Metro Ethernet, microwave | Leased lines, fibre, satellite |
| Example | School lab network | City cable network | The Internet |

### Other Classifications

1. **By transmission:** **point-to-point** networks (a dedicated link between two devices) and **broadcast** networks (one channel shared by all devices, such as Wi-Fi).
2. **By architecture:** **client-server** and **peer-to-peer** networks.
3. **By access:** **intranet** (a private network inside an organization using Internet technologies), **extranet** (an intranet partly opened to partners and customers) and the **Internet** (public).

## Network Delays, Throughput, Goodput and Bandwidth-Delay Product {#network-delays-throughput-goodput-and-bandwidth-delay-product}

### Delay (Latency)

**Delay (latency)** is the time a packet takes to travel from its source to its destination.

When a packet travels through a network, it passes through several routers. At each router (node), the packet is delayed for four reasons, so the delay at one node is the sum of four delays. A short introduction is also given in [Network Edge and Network Core](#network-edge-and-network-core).

#### Types of Delay

There are four types of delay at each node:

1. **Processing delay (d_proc):** the time the router takes to examine the packet header, check it for bit errors and decide to which output link the packet must go. It is usually a few microseconds.
2. **Queuing delay (d_queue):** the time the packet waits in the router's output queue (buffer) before it can be transmitted. It is zero when the queue is empty, and it becomes large when the network is congested. It has no fixed formula, because it depends on how much traffic arrives.
3. **Transmission delay (d_trans):** the time needed to push all the bits of the packet onto the link. It depends on the packet length and the link's bandwidth, **not** on the distance.
4. **Propagation delay (d_prop):** the time a bit takes to travel along the link from one end to the other. It depends on the distance and the propagation speed of the medium, **not** on the packet size or the bandwidth.

> **d_trans = L ÷ R** and **d_prop = d ÷ s**
>
> **d_nodal = d_proc + d_queue + d_trans + d_prop**

where:

1. **L** = packet length (bits),
2. **R** = transmission rate (bandwidth) of the link (bits per second),
3. **d** = length of the link (metres),
4. **s** = propagation speed in the medium (about 2 × 10⁸ m/s in copper or fibre).

**Difference between transmission delay and propagation delay:** transmission delay is the time to put the whole packet on the link, like the time a line of cars takes to pass through a toll gate; propagation delay is the time one car takes to drive from one toll gate to the next.

**Example 1 (nodal delay):** a 1,000-byte packet is sent on a 1 Mbps link that is 200 km long; the processing delay is 1 ms and the queuing delay is 2 ms.

1. Transmission delay = L ÷ R = (1,000 × 8) bits ÷ 10⁶ bps = 0.008 s = **8 ms**.
2. Propagation delay = d ÷ s = 200,000 m ÷ (2 × 10⁸ m/s) = 0.001 s = **1 ms**.
3. Nodal delay = 1 + 2 + 8 + 1 = **12 ms**.

#### End-to-End Delay

If a packet crosses **N links** (with N − 1 routers between the source and the destination), each link adds its own delays. When the network is not congested (no queuing) and all links are identical:

> **d_end-to-end = N × (d_proc + d_trans + d_prop)**

If the links are different, the delays of each link are added one by one.

**Example 2:** a 1,500-byte packet crosses **3 links** of 10 Mbps, each 100 km long; the processing delay is 0.1 ms at each node and there is no queuing.

1. Transmission delay per link = (1,500 × 8) ÷ (10 × 10⁶) = 0.0012 s = **1.2 ms**.
2. Propagation delay per link = 100,000 ÷ (2 × 10⁸) = 0.0005 s = **0.5 ms**.
3. Delay per link = 0.1 + 1.2 + 0.5 = **1.8 ms**.
4. End-to-end delay = 3 × 1.8 = **5.4 ms**.

#### Traffic Intensity

**Traffic intensity** is the ratio of the rate at which bits arrive at a link to the rate at which the link can send them.

> **Traffic intensity = L × a ÷ R**

where **a** is the average arrival rate of packets (packets per second), **L** is the packet length (bits) and **R** is the link rate (bits per second).

1. If **La/R > 1**, bits arrive faster than they can be sent, so the queue grows without limit; in practice the buffer fills and packets are lost. A network must therefore be designed so that the traffic intensity is not greater than 1.
2. If **La/R is close to 1**, the queuing delay becomes very large.
3. If **La/R is close to 0**, packets rarely find a queue, so the queuing delay is almost zero.

**Example 3:** packets are 1,500 bytes (12,000 bits) and the link is 10 Mbps.

1. At 500 packets per second: 12,000 × 500 ÷ 10⁷ = **0.6**, so the queue stays small.
2. At 800 packets per second: 12,000 × 800 ÷ 10⁷ = **0.96**, so the queuing delay becomes very large.
3. At 1,000 packets per second: 12,000 × 1,000 ÷ 10⁷ = **1.2**, which is more than 1, so the queue grows without limit and packets are dropped.

### Throughput

**Throughput** is the actual rate at which data is successfully delivered from the source to the destination, measured in bits per second.

Throughput is usually lower than the bandwidth, because of congestion, errors and the delays above. When data passes through several links, the throughput is limited by the slowest link, called the **bottleneck link**:

> **Throughput = min(R₁, R₂, …, R_N)**

**Example 4:** a path has three links of 100 Mbps, 20 Mbps and 50 Mbps.

1. The throughput is min(100, 20, 50) = **20 Mbps**, set by the bottleneck link.
2. A 50 MB file (400 megabits) therefore takes 400 ÷ 20 = **20 seconds** to transfer.

**Example 5:** a 10 Mbps link carries 12,000 frames per minute, each of 10,000 bits. Throughput = 12,000 × 10,000 ÷ 60 = **2 Mbps**, which is exactly one-fifth of the bandwidth.

### Goodput

**Goodput** is the rate at which useful application data is delivered to the destination, not counting protocol overhead and retransmitted data.

Goodput is always lower than throughput, for these reasons:

1. Every packet carries **headers and trailers** (Ethernet, IP and TCP), which are not user data.
2. Packets that are lost or damaged are **retransmitted**, so the same data is sent more than once.
3. **Flow control and congestion control** (for example, TCP slow start) slow down the sending rate.

> **Goodput = Useful data delivered (bits) ÷ Time taken**

**Example 6:** a 10 MB file (8 × 10⁷ bits) is delivered in 10 s, so the goodput is 8 × 10⁷ ÷ 10 = **8 Mbps**.

**Example 7 (overhead):** with TCP/IP over Ethernet, each full frame carries 1,460 bytes of data but occupies 1,538 bytes on the wire (1,500 bytes of IP packet + 38 bytes of Ethernet header, trailer, preamble and gap). So only 1,460 ÷ 1,538 = **94.9%** of the bits are useful, and the best goodput on a 100 Mbps link is about **94.9 Mbps**.

**Example 8 (retransmission):** 1,000 frames of 1,500 bytes (1,460 bytes of data each) are sent in 0.5 s, and 50 of them are retransmissions.

1. Throughput = 1,000 × 1,500 × 8 ÷ 0.5 = **24 Mbps**.
2. Goodput = 950 × 1,460 × 8 ÷ 0.5 = **22.192 Mbps**.

### Bandwidth-Delay Product (BDP)

**The bandwidth-delay product (BDP)** is the product of a link's bandwidth and its round-trip time (RTT); it is the maximum amount of data that can be "in flight" — sent but not yet acknowledged — on the link.

> **BDP = Bandwidth × RTT**

The link can be imagined as a **pipe**: the bandwidth is its width and the delay is its length, so the BDP is the volume of the pipe in bits. (Bandwidth × one-way delay gives the bits on the wire in one direction; bandwidth × RTT, which is about twice as much, gives the data the sender must send before the first acknowledgement returns.)

**Why the BDP matters:**

1. To keep the link fully used, the sender's **window** (the data it may send without waiting for an acknowledgement) must be at least as large as the BDP.
2. If the window is smaller than the BDP, the sender stops and waits for acknowledgements, and the link stays idle part of the time.
3. A network with a large BDP is called a **long fat network** (for example, a high-speed satellite link); it needs large windows, such as TCP window scaling.

**Example 9:** bandwidth = 100 Mbps and RTT = 20 ms.

1. BDP = 100 × 10⁶ × 0.020 = **2,000,000 bits = 250,000 bytes**.
2. Without window scaling, TCP's window is at most 65,535 bytes, so the throughput is at most 65,535 × 8 ÷ 0.020 = **26.2 Mbps** — only about 26% of the 100 Mbps link.
3. To use the whole link, the window must be at least 250,000 bytes (about 167 packets of 1,500 bytes).

**Example 10 (stop-and-wait over a satellite):** the one-way propagation delay is 250 ms, the link is 1 Mbps and a frame is 1,000 bytes.

1. Transmission time = 8,000 ÷ 10⁶ = **8 ms**; a = propagation delay ÷ transmission time = 250 ÷ 8 = **31.25**.
2. Stop-and-wait efficiency = 1 ÷ (1 + 2a) = 1 ÷ 63.5 = **1.575%**.
3. A sliding window of at least 1 + 2a = 63.5, that is **64 frames**, is needed to keep the link busy.

### Differences Between Latency, Bandwidth and Throughput

| Basis | Latency (delay) | Bandwidth | Throughput |
| --- | --- | --- | --- |
| Meaning | Latency is the time data takes to travel from the source to the destination. | Bandwidth is the maximum amount of data the link can carry per second. | Throughput is the amount of data actually delivered per second. |
| Unit | Latency is measured in seconds, milliseconds or microseconds. | Bandwidth is measured in bits per second (bps). | Throughput is measured in bits per second (bps). |
| Nature | Latency is a measure of time. | Bandwidth is the theoretical (potential) capacity. | Throughput is the practical (achieved) rate. |
| Depends on | Latency depends on distance, the medium, packet size, queuing and processing. | Bandwidth depends on the physical medium and technology. | Throughput depends on bandwidth, congestion, errors, devices and latency. |
| Desired value | Low latency is desired. | High bandwidth is desired. | High throughput is desired. |
| Relationship | Latency limits how quickly a response arrives. | Bandwidth is the upper limit of throughput. | Throughput is always less than or equal to the bandwidth, and goodput is less than or equal to throughput. |

## References {#references}

**TutorialsPoint**

- [Data Communication and Computer Network](https://www.tutorialspoint.com/data_communication_computer_network/) and [Computer Network Types](https://www.tutorialspoint.com/data_communication_computer_network/computer_network_types.htm) — accessed 2026-11-06 (uses, PAN, LAN, MAN, WAN, internetwork). The LAN section says a LAN can have "as least as two to as much as 16 million" systems, which is a garbled figure and is not used.
- [Internet Overview](https://www.tutorialspoint.com/internet_technologies/internet_overview.htm) and [History of Networking](https://www.tutorialspoint.com/communication_technologies/communication_technologies_history_of_networking.htm) — accessed 2026-11-06 (ARPANET, TCP/IP, DNS, decommissioning of ARPANET)
- [What are transmission and propagation delay?](https://www.tutorialspoint.com/article/what-are-transmission-and-propagation-delay) — accessed 2026-11-08
- [What is delay, the performance metric of the network layer?](https://www.tutorialspoint.com/article/what-is-delay-the-performance-metric-of-the-network-layer) — accessed 2026-11-08
- [Bandwidth Delay Product](https://www.tutorialspoint.com/bandwidth-delay-product) — accessed 2026-11-08

**GeeksforGeeks**

- [Basics of Computer Networking](https://www.geeksforgeeks.org/computer-networks/basics-computer-networking/) — accessed 2026-11-06 (definition, working, devices, uses)
- [Types of Computer Networks](https://www.geeksforgeeks.org/computer-networks/types-of-computer-networks/) — accessed 2026-11-06 (PAN, LAN, CAN, MAN, WAN, transmission and ownership classification)
- [Protocols in Application Layer](https://www.geeksforgeeks.org/computer-networks/protocols-application-layer/) — accessed 2026-11-06 (protocols and port numbers). It gives SNMP as "161 (TCP), 162 (UDP)"; SNMP uses UDP ports 161 and 162.
- [Delays in Computer Network](https://www.geeksforgeeks.org/computer-networks/delays-in-computer-network/) — accessed 2026-11-08
- [Performance of a Network](https://www.geeksforgeeks.org/computer-networks/performance-of-a-network/) — accessed 2026-11-08
- [Packet Switching and Delays in Computer Network](https://www.geeksforgeeks.org/computer-networks/packet-switching-and-delays-in-computer-network/) — accessed 2026-11-08
- [Latency and Throughput](https://geeksforgeeks.org/difference-between-latency-and-throughput) — accessed 2026-11-08
- [Steps to Diagnose and Resolve a Slow Network](https://www.geeksforgeeks.org/computer-networks/steps-to-diagnose-and-resolve-a-slow-network/) — accessed 2026-11-08 (goodput)

**TpointTech**

- [Computer Network Introduction](https://www.tpointtech.com/computer-network-introduction), [Types of Computer Network](https://www.tpointtech.com/types-of-computer-network), [Protocol in Computer Network](https://www.tpointtech.com/protocol-in-computer-network) and [History of the Internet](https://www.tpointtech.com/history-of-the-internet) — accessed 2026-11-06 (components, advantages, network ranges, protocol elements, standards organizations). Its types page calls WAN "very slow", which is an overstatement; WANs are slower than LANs.
- [Network Criteria](https://www.tpointtech.com/network-criteria) — accessed 2026-11-08
- [Bandwidth vs Throughput](https://www.tpointtech.com/bandwidth-vs-throughput) — accessed 2026-11-08

**Programiz**

- Programiz has no page on computer networks (checked 2026-11-06).

**Additional sources**

- J. F. Kurose and K. W. Ross, *Computer Networking: A Top-Down Approach*, chapter 1 — nuts-and-bolts and services views, ISP structure, network edge and access networks, network core, store-and-forward packet switching, circuit switching with FDM and TDM, the four delays and their formulas, end-to-end delay over N links, traffic intensity, throughput, the five-layer stack and encapsulation (not covered on the reference websites). The worked example was checked with a script.
- [Goodput](https://en.wikipedia.org/wiki/Goodput) and [Bandwidth-delay product](https://en.wikipedia.org/wiki/Bandwidth-delay_product) — Wikipedia — accessed 2026-11-08
- All worked examples were recomputed with a script.

Issues found on the reference websites (delays, throughput, goodput and BDP) and how they were resolved:

1. GeeksforGeeks' "Performance of a Network" page defines the bandwidth-delay product as "bandwidth × delay" without saying which delay, while TutorialsPoint and the worked examples elsewhere use the round-trip time; the notes define BDP with the RTT and explain the one-way version.
2. GeeksforGeeks lists "context switch" as a factor of transmission delay and places queuing and processing delays only at the destination; transmission delay depends only on packet length and bandwidth, and queuing and processing delays occur at every node.
3. TpointTech's "Network Criteria" page says throughput and delay are always proportional; this is not true, so it was not used.
4. End-to-end delay over N links, traffic intensity and the goodput formula are not on any of the reference websites; they are taken from Kurose and Ross, Computer Networking: A Top-Down Approach, and Wikipedia ("Goodput", "Bandwidth-delay product").
