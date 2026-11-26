---
description: Operating system fundamentals - definition and overview, goals and components, functions, characteristics, evolution, types of operating system, DOS, Windows, and the hardware concepts related to an OS (CPU states, I/O channels, memory hierarchy and microprogramming).
updated: 2026-11-08
---

## Overview of Operating System {#overview-of-operating-system}

### Definition

**An operating system (OS)** is system software that acts as an interface (intermediary) between the user and the computer hardware, and manages all the hardware and software resources of the computer.

It provides an environment in which a user can run programs **conveniently** (easily) and **efficiently** (without wasting resources). The reference books describe the OS in three ways:

1. It is the **low-level software** that supports the basic functions of a computer, such as scheduling tasks and controlling peripheral devices.
2. It is a **program that acts as an interface** between the user and the computer hardware and **controls the execution of all kinds of programs**.
3. It is **system software that manages computer hardware and software resources** and provides common services for computer programs.

**Simple explanation:** the hardware of a computer understands only machine language (patterns of 0s and 1s), which is meaningless to an ordinary user. The OS stands between the two: the user gives an instruction in an easy form (a click or a command), and the OS turns it into the low-level operations that the hardware performs. The OS is the **first program loaded** when the computer starts (by a small boot program), and it then controls every other program until the computer is shut down.

### Why an Operating System Is Needed

1. The OS **provides an interface** between the user and the computer, so a user does not need to know machine language or hardware details.
2. The OS **makes booting possible**: it is loaded first when the computer is switched on, and then it lets the user log on and start programs.
3. The OS **provides a platform for application programs**: a program such as a word processor asks the OS for services (reading a file, printing a page) instead of controlling the hardware itself.
4. The OS **manages the resources** — CPU, memory, files and I/O devices — and shares them fairly among many programs and users.
5. The OS **supports multitasking**, so that a user can, for example, listen to music while editing a document and browsing the web.
6. The OS **protects** the system and the users' data from unauthorized access and from one another's errors.

For these reasons, no application program can run on a general-purpose computer without an operating system.

### Views of an Operating System

The OS can be studied from two points of view.

#### 1. Operating System as a Resource Manager

In this view, the OS is the **manager of all the resources** of the computer: the processor, main memory, secondary storage and I/O devices.

Resources are limited, and in a modern system many programs and users want them at the same time, so their requests often conflict. The OS provides an **orderly and controlled allocation** of the resources. For this it performs these tasks:

1. It **keeps track** of every resource: which resource is free and which program is using it.
2. It **enforces a policy** that decides who gets which resource, when, and for how long.
3. It **grants (allocates)** a resource to a program that requests it.
4. It **resolves conflicting requests**, for example when two programs want the printer at the same time.
5. It **reclaims (de-allocates)** a resource when the program has finished with it, so that others can use it.

A resource is shared in two ways:

1. In **time multiplexing (time sharing)**, programs take turns to use the resource; for example, the CPU runs one program for a short time, then another.
2. In **space multiplexing (space sharing)**, each program gets a part of the resource; for example, main memory and disk space are divided among several programs.

**Example:** if two programs send output to one printer at the same time, the pages would be mixed. The OS (resource manager) gives the printer to one program at a time and keeps the other output waiting on the disk, so both outputs are printed correctly, one after the other.

#### 2. Operating System as an Extended (Virtual) Machine

In this view, the OS is a layer of software that **hides the complicated details of the hardware** and gives programmers a simpler, more convenient machine to work with, called an **extended machine** or **virtual machine**.

The real hardware has a difficult interface: interrupts, timers, memory management and the exact control of devices. The OS hides these details behind easy abstractions such as **files**, **processes** and **system calls**.

**Example:** to read data from a disk, the hardware must be told the track, the sector, how to move the head and how to wait for the disk to rotate. A programmer does not do any of this. The program simply asks the OS to "read this file", and the OS performs all the hardware steps. In the same way, a program that wants to print just places its file in the **print queue**, and the OS's print service prints it.

The two views together explain why the OS is sometimes called a **control program**: it controls the execution of all programs and the use of all devices, so that errors and improper use of the computer are prevented.

### Place of the OS in a Computer System

A general-purpose computer system has the following layers, from the bottom to the top:

1. **Hardware** provides the basic computing resources: the CPU, main memory, storage devices and I/O devices.
2. **The operating system** controls the hardware and provides services to all the software above it.
3. **System programs** — compilers, assemblers, loaders, editors, utilities and command interpreters — help users develop and run programs.
4. **Application programs** — such as word processors, web browsers, database programs and games — perform the users' specific tasks.
5. **Users** (people, or other computers) work with the application programs.

![Layers of a computer system: users, application programs, system programs, operating system and hardware](/diagrams/operating-systems/computer-system-layers.svg)

The user works with application programs; the application programs request services from the operating system; and only the operating system controls the hardware directly.

### Parts of an Operating System: Kernel and Shell

An operating system is usually described as having two main parts: the **kernel** (the inner core) and the **shell** (the outer layer that the user meets).

![The user gives a command to the shell; the shell makes a system call to the kernel; the kernel controls the hardware and the result returns to the user](/diagrams/operating-systems/shell-kernel.svg)

#### Kernel

**The kernel** is the core part of the operating system that directly controls the hardware and manages the CPU, memory, files and devices.

It is a bridge between the application programs and the hardware: programs never touch the hardware themselves; they ask the kernel to do it. The kernel is the **first part of the OS loaded into memory** at start-up (after the boot loader), and it **stays in memory** until the computer is shut down. It is kept in a **protected area of memory** so that other programs cannot damage it.

**How the kernel works:**

1. When the computer starts, the boot loader loads the kernel into memory, and the kernel stays there.
2. The kernel runs in a privileged mode called **kernel mode**, while ordinary programs run in **user mode**, where they cannot access the hardware directly.
3. When a program needs a service (for example, to read a file), it makes a **system call**.
4. The CPU switches from user mode to kernel mode, and the kernel performs the requested operation on the hardware.
5. The kernel returns the result (or an error) to the program, and the CPU switches back to user mode.
6. By **context switching** between processes, the kernel lets many programs share the CPU.

**Functions of the kernel:**

1. It performs **process management**: it creates, schedules and terminates processes.
2. It performs **memory management**: it allocates and frees memory, provides virtual memory and protects each process's memory.
3. It performs **device management**: it communicates with the devices through their device drivers.
4. It performs **file system management**: it stores and retrieves files on the disks.
5. It performs **resource management**: it shares CPU time, disk space and network bandwidth among processes.
6. It provides **security and access control**, so that no program uses a resource without permission.
7. It provides **inter-process communication (IPC)**, so that processes can exchange data.

#### Shell

**The shell** is the part of the operating system that accepts the user's commands, interprets them and passes them to the kernel for execution; it is the interface between the user and the kernel.

The shell is also called the **command interpreter**. It is the outer layer of the OS: the user never talks to the kernel directly, but always through the shell.

**Types of shell (2):**

1. A **command-line shell** accepts typed text commands. Examples are **Bash**, **sh** (the original UNIX Bourne shell), **csh** (C-Shell), **zsh** and the Windows **Command Prompt**.
2. A **graphical shell** lets the user work with windows, icons and menus. Examples are **Windows Explorer** and **GNOME Shell** on Linux.

**Functions of the shell:**

1. It accepts the commands typed (or clicked) by the user.
2. It interprets each command and checks its syntax and options.
3. It converts the command into the system calls needed and sends the request to the kernel.
4. It displays the output or the error message to the user.
5. It supports **scripts** (files of commands), so that repeated tasks can be automated.
6. It supports input/output **redirection** (`>`, `<`, `>>`) and **pipes** (`|`), which connect the output of one command to the input of another.

#### Difference between Shell and Kernel

| Basis | Shell | Kernel |
| --- | --- | --- |
| Meaning | The shell is the interface that accepts and interprets the user's commands. | The kernel is the core of the OS that manages the hardware and resources. |
| Layer | The shell is the outer layer of the operating system. | The kernel is the inner core of the operating system. |
| Interacts with | The shell interacts with the user. | The kernel interacts directly with the hardware. |
| Mode | The shell runs in user mode. | The kernel runs in kernel (privileged) mode. |
| Main job | The shell translates the user's commands into requests to the kernel. | The kernel carries out the requests by controlling the CPU, memory and devices. |
| Loading | The shell is started when a user logs in or opens a terminal. | The kernel is loaded first at start-up and stays in memory until shutdown. |
| Examples | Examples of shells are Bash, C-Shell and Command Prompt. | Examples of kernels are the Linux kernel and the Windows NT kernel. |

### Types of User Interfaces

**A user interface (UI)** is the part of the operating system through which a user communicates with the computer.

The main types of user interface are:

1. Command-line interface (CLI)
2. Graphical user interface (GUI)
3. Touch-based user interface
4. Voice user interface

#### 1. Command-Line Interface (CLI)

**A command-line interface (CLI)** is a text-based interface in which the user types commands with the keyboard and the system replies with text.

It is also called a **character user interface (CUI)**. Examples are MS-DOS, the Windows Command Prompt and PowerShell, and the Bash terminal on Linux. Typical commands are `ls -la` (list files), `mkdir` (make a directory) and `cp` (copy).

**Advantages:**

1. It gives the user **direct and precise control** over the system.
2. It is **faster for experienced users**, because one command can do what needs many clicks in a GUI.
3. It allows **automation**, because commands can be saved in scripts and run again.
4. It **uses few resources** (memory and processing power), because no graphics are drawn.

**Disadvantages:**

1. It is **hard to learn**, because the user must remember the commands and their exact syntax.
2. A **small typing mistake** can produce an error or even a harmful result.
3. It gives **no visual feedback**, so beginners find it difficult to use.

#### 2. Graphical User Interface (GUI)

**A graphical user interface (GUI)** is an interface in which the user works with windows, icons, menus and buttons by using a pointing device such as a mouse.

Its main components are the **desktop**, the **start menu**, the **taskbar**, **icons and shortcuts**, and **windows**. Examples are the Microsoft Windows desktop, macOS (Finder) and the GNOME desktop on Linux.

**Advantages:**

1. It is **easy to learn and use**, because the user only needs to point and click.
2. The user does **not need to remember commands**, because the choices are shown on the screen.
3. Several programs can be seen and used at the same time in separate windows.

**Disadvantages:**

1. It **needs more memory and processing power**, because graphics must be drawn.
2. It is **slower for expert users** for many tasks than typing a command.
3. It is **less flexible** than the CLI for automating repeated work.

#### 3. Touch-Based User Interface

**A touch-based user interface** is an interface in which the user controls the device by touching the screen with gestures such as taps, swipes and pinches. It is used on smartphones and tablets running **Android** and **iOS**.

#### 4. Voice User Interface

**A voice user interface** is an interface in which the user controls the device by spoken commands. Examples are **Siri**, **Google Assistant** and **Alexa**. It allows hands-free use and helps users with disabilities.

#### Difference between CLI and GUI

| Basis | CLI | GUI |
| --- | --- | --- |
| Full form | CLI stands for Command-Line Interface. | GUI stands for Graphical User Interface. |
| Interaction | In a CLI, the user interacts by typing text commands. | In a GUI, the user interacts with graphics such as windows, icons and menus. |
| Ease of use | A CLI is difficult for beginners, because commands must be remembered. | A GUI is easy to use, even for beginners. |
| Navigation | Navigation in a CLI is difficult. | Navigation in a GUI is easy. |
| Input devices | A CLI needs only a keyboard. | A GUI needs a keyboard and a pointing device such as a mouse. |
| Speed | A CLI is fast for an expert user. | A GUI is slower for many tasks. |
| Memory | A CLI needs little memory. | A GUI needs much more memory. |
| Precision | A CLI gives high precision, because the exact command is stated. | A GUI gives lower precision. |
| Flexibility | A CLI is flexible for automation through scripts. | A GUI is less flexible for automation. |
| Appearance | The appearance of a CLI cannot be changed much. | The appearance of a GUI can be customized easily. |
| Examples | MS-DOS, Command Prompt and the Linux terminal are examples of CLIs. | Windows, macOS and the GNOME desktop are examples of GUIs. |

### Examples of Operating Systems

1. **Microsoft Windows** is developed by Microsoft and is used for personal computing, business, education and gaming.
2. **macOS** is developed by Apple for Mac computers and is popular for graphic design, video editing and music.
3. **Linux** was created by Linus Torvalds and is developed by an open-source community; it is used in servers, cloud systems, embedded systems and personal computers.
4. **UNIX** was developed at AT&T Bell Labs; it is one of the earliest multi-user operating systems and is used in servers, workstations and research.
5. **Android** (by Google) and **iOS** (by Apple) are operating systems for smartphones and tablets.
6. **MS-DOS** is an early command-line operating system for IBM PC-compatible computers.
7. **IBM z/OS**, **OS/400**, **AIX** and **VMS** are operating systems for mainframes, servers and minicomputers.

Operating systems run on many kinds of devices: mobile phones, personal computers, mainframes, cars, televisions and even toys.

## Goals and Components of Operating System {#goals-and-components-of-operating-system}

### Goals of an Operating System

**The goals of an operating system** are the aims that an OS is designed to achieve: to make the computer convenient to use and to use its resources efficiently.

The reference books classify the goals in three ways: (1) primary and secondary goals, (2) user goals and system goals, and (3) the three objectives given in textbooks.

#### Primary and Secondary Goals

**Primary goals** — the purpose of these goals is to provide an easy-to-use and convenient environment for running user programs:

1. **User convenience:** the OS makes the computer easy to use by giving a user-friendly interface (GUI or simple commands) and helpful error messages, and by hiding the complexity of the hardware.
2. **Program execution:** the OS provides the environment and services that programs need to run: it loads a program into memory, gives it the resources it needs, runs it, and makes sure that it does not disturb other programs.
3. **Resource management:** the OS allocates the CPU, memory, disk storage and I/O devices to users and programs fairly.
4. **Security:** the OS protects the system and the users' data from unauthorized access through user authentication, file permissions and access control, so that the **confidentiality, integrity and availability** of information are maintained.

**Secondary goals** — the purpose of these goals is to improve the overall performance and stability of the system:

1. **Efficient resource utilization:** the OS gets the maximum work out of the CPU, memory and I/O devices and avoids wasting them, so that the system runs smoothly.
2. **Reliability:** the OS runs continuously with few failures; it detects errors, handles unexpected situations gracefully and keeps the system stable.

#### Objectives of an Operating System

The four objectives of an OS are:

1. **Convenient to use:** the OS hides the complexity of the hardware, so that users can operate the computer easily.
2. **User-friendly interface:** the OS provides a GUI or a CLI through which the user communicates with the computer.
3. **Easy access to resources:** the OS acts as an intermediary that lets application programs use the hardware resources efficiently.
4. **Fair resource sharing:** the OS shares the resources fairly among many users and programs.

#### User Goals and System Goals

**User goals** are what the users expect from an OS:

1. The OS should be **convenient** to use.
2. The OS should be **easy to learn and use**.
3. The OS should be **safe and secure**, so that the users' data is protected.
4. The OS should be **responsive (fast)**, so that the user does not wait long for a result.
5. The OS should be **reliable**, so that it does not fail or lose data.

**System goals** are what the designers and maintainers expect from an OS:

1. The OS should be **easy to design, implement and maintain**; a modular design helps this.
2. The OS should be **flexible**, so that updates and patches can be added without disturbing the system.
3. The OS should **implement security** correctly.
4. The OS should **manage resources** efficiently.
5. The OS should be **compatible** with existing hardware and software and should be able to grow (scalable).
6. The OS should be **backward compatible**, so that programs written for older versions still run.

The two sets of goals often conflict. For example, more security checks can make the system less convenient, and the fastest design can be harder to maintain. The designer must balance them.

| Basis | User goals | System goals |
| --- | --- | --- |
| Point of view | User goals are seen from the point of view of the people who use the computer. | System goals are seen from the point of view of the people who design, build and maintain the OS. |
| Main concern | User goals are concerned with convenience, ease of use, speed and safety. | System goals are concerned with ease of design, maintenance, flexibility and efficiency. |
| Examples | A short response time and an easy interface are user goals. | A modular design and backward compatibility are system goals. |

#### The Three Objectives of an OS (Textbook View)

William Stallings' textbook *Operating Systems: Internals and Design Principles* gives three objectives of an OS:

1. **Convenience:** an OS makes a computer more convenient to use.
2. **Efficiency:** an OS allows the resources of the computer system to be used in an efficient manner.
3. **Ability to evolve:** an OS should be built so that new system functions can be developed, tested and introduced without interfering with service. An OS must change over time because of hardware upgrades and new types of hardware, new services that users want, and fixes to faults found in it.

### Components of an Operating System

**The components of an operating system** are the parts of the OS, each of which performs a well-defined task with clear inputs, outputs and functions.

Different operating systems have different structures, but logically they have similar components. The eight standard components are:

1. Process management
2. I/O device management
3. File management
4. Network management
5. Main memory management
6. Secondary storage management
7. Security management
8. Command interpreter system

GeeksforGeeks also names **system calls** and **signals** as components; they are explained at the end of this section.

The components can also be grouped into **system components**, mainly the kernel, which manage the hardware, and **user-interface components**, such as the shell and system tools, through which the user works.

#### 1. Process Management

**A process** is a program in execution; a program becomes a process when it is loaded into main memory and starts running.

A process needs resources — CPU time, memory, files and I/O devices — to do its work. Many processes run at the same time; for example, every open application (such as a web browser) has one or more processes. A process consists of:

1. The executable program (code).
2. The program's data.
3. A stack and a stack pointer.
4. The program counter and the other CPU registers.
5. Information about the files it has opened.

A process can be **suspended** and **restarted later**. Before it is suspended, the OS saves all its details in the **process table**, so that it can continue from the same point. A process can create **child processes**, and processes communicate by **shared memory** or by **message passing** (processes on different computers send messages over a network).

The process management component performs these tasks:

1. It creates, loads, executes, suspends, resumes and terminates processes (through system calls such as **create** and **kill**).
2. It switches the CPU among the processes in main memory (scheduling).
3. It provides mechanisms for **process communication**, so that processes can exchange information.
4. It provides mechanisms for **process synchronization**, so that shared data stays consistent when several processes use it at the same time.
5. It allocates and releases resources carefully to prevent or avoid **deadlock**.

#### 2. I/O Device Management

**I/O device management** is the component that controls all the input/output devices and hides their hardware details from the user and the programs.

Every device works in its own way, and a user program **cannot perform I/O directly**; the OS must do it. This component gives the programs a simple, uniform (abstract) view of the devices, so that devices are used properly, errors are prevented, and programming is convenient. The I/O device management component performs these tasks:

1. It hides the details of the hardware devices from the user.
2. It provides a **general device-driver interface** and **drivers** for particular hardware devices.
3. It manages memory for the devices through **buffering**, **caching** (a buffer cache) and **spooling**.
4. It keeps track of the special characteristics of each device.

#### 3. File Management

**A file** is a collection of related information defined by its creator, stored on secondary storage; it is a sequence of bits, bytes, lines or records whose meaning is defined by its creator.

File management is one of the most visible services of an OS. Files may be stored on several kinds of media, such as magnetic tape, disk and drum; they hold programs (in source and object form) and data (numeric, alphabetic or alphanumeric). The OS implements the abstract idea of a file and organizes files into **directories** (folders), which may contain files and other directories. It also **protects** files so that only authorized users can use them. The file management component performs these tasks:

1. It creates and deletes files.
2. It creates and deletes directories.
3. It provides operations (primitives) to manipulate files and directories, such as open, read, write, copy and rename.
4. It maps files onto secondary storage.
5. It backs up files on stable (non-volatile) storage media.

#### 4. Network Management

**Network management** is the component that manages and administers the communication of a computer with the other computers of a network, so that the network stays healthy and efficient.

In a **distributed system**, several processors that do **not share memory or a clock** — each has its own local memory — are connected by communication lines such as optical fibre or telephone lines. Connecting them lets the users share resources, which **speeds up computation**, increases **data availability** and improves **reliability**. Network management includes:

1. **Network administration:** controlling the users and the resources of the network.
2. **Network maintenance:** finding and repairing faults (fault analysis).
3. **Network operation:** keeping the network running smoothly, with good performance.
4. **Network provisioning:** setting up the network resources that users and services need.
5. **Network security:** protecting the network and its data from attacks.

It also maintains the **quality of service (QoS)** of the network.

#### 5. Main Memory Management

**Main memory** is a large array of words or bytes, each with its own address; it is the store of quickly accessible data shared by the CPU and the I/O devices.

Main memory (RAM) is the fastest storage that the CPU accesses directly, but it is **volatile** — its contents are lost when the power goes off — and it is costly, so its size is limited. A program must be loaded into main memory before it can run. The main aim of memory management is to **make the best use of memory**. The main memory management component performs these tasks:

1. It keeps track of which parts of memory are in use and by which process, and which parts are free.
2. It decides which processes are loaded into memory when space becomes available.
3. It allocates memory to a process when the process requests it.
4. It deallocates (frees) memory when a process no longer needs it or has terminated.

#### 6. Secondary Storage Management

**Secondary storage** is the non-volatile storage, such as hard disks and SSDs, that keeps programs and data permanently and backs up main memory.

Main memory is too small and is volatile, so it cannot keep all programs and data permanently. Hard disks and SSDs are the main secondary storage; USB flash drives and CD/DVD drives are also used. Programs such as compilers, assemblers, editors and sort routines stay on the disk until they are loaded into memory, and they use the disk both as the source and as the destination of their data. The secondary storage management component performs these tasks:

1. It performs **free-space management**: it keeps a record of the free blocks on the disk.
2. It performs **storage allocation**: it decides where on the disk a file is stored.
3. It performs **disk scheduling**: it decides the order in which disk requests are served.

#### 7. Security Management

**Security management** is the mechanism that controls the access of programs, processes and users to the resources of the computer, so that only properly authorized processes can use them.

The processes must be protected from each other's activities. The OS ensures that files, memory segments, the CPU and other resources are used only by processes that have permission. Examples:

1. **Memory-addressing hardware** makes sure that a process can run only inside its own address space.
2. A **timer** makes sure that no process can keep control of the CPU without giving it up.
3. Processes are **not allowed to do their own I/O**, which protects the integrity of the peripheral devices.

Security also improves reliability, because it can detect hidden errors at the interfaces between the parts of the system early, before a faulty part damages a healthy one.

#### 8. Command Interpreter System

**The command interpreter** is the component that reads each command (control statement) of the user and carries it out by calling the system programs or system calls; it is the main interface between the user and the rest of the system.

It is also called the **command-line interpreter**, the **control-card interpreter** (in old batch systems) and the **shell** (in UNIX). It starts automatically when a user logs in to a time-sharing system or when a new batch job starts. Its function is simple: **get the next command and execute it**. The commands deal with process management, I/O, secondary storage, main memory, the file system, protection and networking. Examples are the Windows Command Prompt, and Bash and C-Shell on UNIX/Linux.

A command is carried out in one of two ways:

1. The command interpreter itself **contains the code** that performs the command.
2. The command is implemented by a **separate system program (file)**, which the interpreter loads into memory and runs.

#### Other Components Named by GeeksforGeeks

1. **System calls** are the interface between a running program and the services of the OS. A user program obtains an OS service — for example, process creation, memory allocation, file operations or I/O — only through a system call. They are available as library functions in languages such as C, Java and Python.
2. **Signals** are notifications sent to a process to tell it that an event has occurred (such as a mouse click, an error, or the completion of a program). A signal is generated by the event, delivered to the process, and then handled: the process suspends its current task, saves its registers, and runs a default or a user-defined **signal handler**. Signals are also used for communication between processes.

## Functions / Functionalities of Operating System {#functions-functionalities-of-operating-system}

**The functions of an operating system** are the tasks that the OS performs to manage the computer's resources and to provide services to users and programs.

The main functions of an operating system are:

1. Memory management
2. Processor (process) management
3. Device management
4. File management
5. Security and protection
6. Network management
7. User interface
8. Booting
9. Multitasking support
10. Platform for application software
11. Control over system performance
12. Job accounting
13. Error-detecting aids
14. Coordination between other software and users

The first four are the classic **resource-management functions**; the others are supporting functions.

### 1. Memory Management

**Memory management** is the function of the OS that manages main memory: it allocates memory to processes, keeps a record of it, and frees it when it is no longer needed.

Main memory is a large array of words or bytes, each with its own address. It is fast storage that the CPU accesses directly, and every program must be in main memory to run. In multiprogramming many processes are in memory together, so the OS must divide memory among them. The OS performs these tasks:

1. It keeps track of primary memory: which parts are in use, by whom, and which parts are free.
2. It decides, in multiprogramming, which process gets memory, when, and how much.
3. It allocates memory when a process requests it.
4. It deallocates memory when a process no longer needs it or has terminated.
5. It **protects** the memory of each process, so that one process cannot interfere with another's memory.
6. It provides **virtual memory**, which uses disk space as extra memory, so that a program larger than physical memory can run even though it is not completely loaded.
7. It handles **fragmentation** (small unusable gaps of free memory), for example by **compaction**, which moves the processes together to join the gaps.

Memory can be divided by **partitioning**: in **fixed partitioning** memory is divided into partitions of fixed size, and in **variable partitioning** each process gets exactly the size it needs. Variable partitioning wastes less memory at first, but it becomes fragmented over time.

### 2. Processor Management

**Processor management** is the function of the OS that decides which process gets the processor (CPU), when, and for how long; this decision is called **process scheduling**.

In a multiprogramming system several processes are ready to run, but one CPU can run only one of them at a time. The OS performs these tasks:

1. It keeps track of the processor and the status of each process. The program that does this is called the **traffic controller**.
2. It allocates the processor to a process, using a **scheduling algorithm** such as First Come First Serve (FCFS), Shortest Job First (SJF), Round Robin or Priority scheduling.
3. It de-allocates the processor when a process no longer needs it or its time is over.
4. It performs **context switching**: it saves the state of the current process before giving the CPU to the next one, so that the first process can later continue from the same point.
5. It provides **synchronization** (locks, semaphores, monitors) and **inter-process communication**, and handles **deadlocks**.

### 3. Device Management

**Device management** is the function of the OS that controls all I/O devices: it decides which process gets a device and communicates with the device through its device driver.

A **device driver** is a program that lets the OS communicate with one particular device.

The CPU is much faster than the I/O devices, so the OS also balances this speed difference. The OS performs these tasks:

1. It keeps track of all devices. The program responsible for this is called the **I/O controller**.
2. It decides which process gets a device, when, and for how long.
3. It allocates devices efficiently.
4. It de-allocates devices when they are no longer needed.
5. It installs and uses the **device drivers** for the devices.
6. It uses **buffering** and **spooling** to balance the speed of the fast CPU and the slow devices.

**Buffering** uses an area of main memory (a **buffer**) to hold data while it moves between a device and a program:

1. The device controller moves input data into the **input buffer**.
2. When the input buffer is full, the OS informs the program, which then takes the data.
3. When the buffer is empty, the program tells the OS to fill it again.
4. Output data is placed in an **output buffer** and sent to the device at the device's own speed.

**Spooling** keeps whole jobs in a queue on the disk until the device is ready. For example, when several users of a network send documents to one shared printer, the OS stores each document on the disk of the computer to which the printer is attached and sends them to the printer one by one (see Spooling under Characteristics).

### 4. File Management

**File management** is the function of the OS that organizes, stores, retrieves, names, shares and protects files.

All data on a computer is stored as files, which are organized into **directories** for easy navigation. The OS performs these tasks:

1. It keeps track of the information, location, use and status of every file. These facilities together are called the **file system**.
2. It decides who gets access to the files.
3. It creates, opens, reads, writes, copies and deletes files and directories.
4. It sets **permissions** on files, such as read-only, read-write and hidden.
5. It maps files onto secondary storage and supports **backup and restore**.

The OS keeps information about every file in a table, such as the **File Allocation Table (FAT)** in Windows or an **inode** in Linux. This information includes the file **name**, **type**, **size**, **starting address** on the disk and **access mode (permissions)**. Files can be accessed **sequentially**, **directly** or through an **index**.

### 5. Security and Protection

**Security** is the function of the OS that prevents unauthorized access to programs, data and resources, for example by passwords.

The OS performs these tasks:

1. It performs **authentication**: it checks the identity of each user, for example with a user ID and a password.
2. It performs **access control**: it gives each user and program only the permissions it needs.
3. It performs **resource protection**: it protects the I/O devices and other resources from invalid access.
4. It provides **protection from threats** such as malware, denial-of-service attacks and data theft; a modern OS includes a **firewall** that watches network activity and blocks threats.

### 6. Network Management

**Network management** is the function of the OS that manages the computer's network connections and the resources shared over the network.

When computers share resources over a network, computation becomes faster, data becomes more available, and the system becomes more reliable. The OS performs these tasks:

1. It manages the network and its resources.
2. It sends and receives messages over the network.
3. It lets users reach remote files in the same way as local files, which hides the details of the network protocols.
4. It attaches and detaches remote devices.

### 7. User Interface

**The user interface** is the function of the OS that lets the user communicate with the computer, either by typed commands (CLI, for example the Linux terminal) or by graphics (GUI, for example the Windows desktop).

### 8. Booting

**Booting** is the process of starting the computer and loading the operating system into main memory.

When the computer is switched on, main memory holds no program. A small program (the bootstrap loader) loads the OS into memory; the OS then starts its services and lets the user log on. Without an operating system, the computer cannot complete the boot process and become ready for use.

### 9. Multitasking Support

**Multitasking support** is the function of the OS that lets several programs run at the same time by sharing the CPU among them.

The OS gives each process its share of CPU time while the others wait or do I/O. For example, a user can listen to music while editing a document and browsing the web. Each process runs in its own memory space, and processes communicate through shared memory or message passing.

### 10. Platform for Application Software

**Platform for application software** means that the OS provides the base on which application programs run and the services they use.

An application does not need to control the hardware or use machine language; it asks the OS for services such as I/O operations, file-system manipulation, resource allocation and protection. For this reason an application is made for a particular OS; for example, a program built for Windows does not run on Linux without changes.

### 11. Control over System Performance

**Control over system performance** is the function of the OS that monitors how well the system works, for example by recording the delay between a request for a service and the response from the system, so that bottlenecks can be found and removed.

### 12. Job Accounting

**Job accounting** is the function of the OS that keeps track of the time and the resources used by the various jobs and users. The records are used for auditing, for billing and for improving the system.

### 13. Error-Detecting Aids

**Error-detecting aids** are the function of the OS that detects errors and produces dumps, traces, error messages and logs to help find and correct them.

Errors can occur in the CPU, the memory, the I/O devices or a program. The OS constantly checks for them and takes the right action: for example, it stops (aborts) a program that has made an error and shows a message for an unexpected I/O error, so that computing stays correct and consistent.

### 14. Coordination between Other Software and Users

**Coordination between other software and users** is the function of the OS that coordinates and assigns compilers, interpreters, assemblers and other software to the various users of the computer.

## Characteristics of Operating System {#characteristics-of-operating-system}

**The characteristics (properties) of an operating system** are the main ways in which an OS handles jobs, users and devices.

They describe the tasks that an OS performs rather than its outward features. The seven important characteristics are:

1. Batch processing
2. Multitasking
3. Multiprogramming
4. Interactivity
5. Real-time system
6. Distributed environment
7. Spooling

The OS types that are built on these properties (batch, multiprogramming, time-sharing, real-time and distributed operating systems) are explained in [Types of Operating System](#types-of-operating-system).

### 1. Batch Processing

**Batch processing** is a technique in which the OS collects programs and data together in a batch before processing starts, and then runs the jobs one after another without manual intervention.

Its main purpose is to **reduce the setup time** when similar jobs are submitted. The jobs are stored on the hard disk to form a **pool of jobs**, similar jobs are grouped together, and a **batch monitor** runs them.

**How it works:**

1. The OS defines a **job** as a single unit made of a predefined sequence of commands, programs and data.
2. Jobs with similar requirements are grouped into batches, and the jobs are kept in memory (or on the disk) in the order of submission.
3. The batch monitor runs the jobs one after another, in **first-come, first-served (FCFS)** order, without manual intervention.
4. When a job finishes, its memory is released and its output is copied to an **output spool** for later printing or processing.

**Advantages:**

1. It moves much of the **operator's work to the computer**, because the jobs are run automatically.
2. It **increases performance**, because a new job starts as soon as the previous one finishes, without manual intervention.
3. It **improves system utilization** and **decreases turnaround time** compared with running each job separately.

**Disadvantages:**

1. Programs are **difficult to debug**, because the user is not present while the job runs.
2. A job could **enter an infinite loop** and hold up the other jobs.
3. Because of the **lack of a protection scheme**, one batch job can affect the pending jobs.

### 2. Multitasking

**Multitasking** is a property in which the CPU executes multiple jobs by switching between them so frequently that the user can interact with each program while it is running.

Multitasking operating systems are also called **time-sharing systems**. They were developed to give many users interactive use of a computer at a reasonable cost. Multitasking is also useful for a single user: for example, Gmail and PowerPoint can be open and working at the same time.

**How it works:**

1. Each user has at least one program (process) in memory.
2. The OS uses **CPU scheduling and multiprogramming** to give each process a small portion of CPU time (a **time slice**).
3. A process runs only for a short time before its time slice ends or it needs I/O; interactive I/O is slow, so during that time the CPU serves another process.
4. Each command needs only a little CPU time, and the switching is very fast, so every user gets an **immediate response** and feels that the whole CPU is working only for that user, although one CPU is shared.

**Advantages:**

1. It lets **several users and programs work at the same time**, and each user may run one or more programs.
2. It gives a **short response time**, because every job gets the CPU regularly for a limited time and does not wait long.
3. It **uses resources efficiently**, because the CPU is kept busy.
4. It is **flexible**, which keeps users satisfied.

**Disadvantages:**

1. Programs may **run slowly** when many run together, and the reaction time grows as more programs are opened.
2. The CPU is **busier and produces more heat**.

### 3. Multiprogramming

**Multiprogramming** is a property in which two or more programs reside in main memory at the same time and share a single processor, so that the CPU always has a job to execute.

Its aim is to **increase CPU utilization**. In a single-program system the CPU sits idle whenever the running program waits for I/O; in multiprogramming the CPU switches to another program in memory instead.

![Memory layout in multiprogramming: the operating system at the bottom and Jobs 1 to 4 above it; Job 1 is running on the CPU, Job 3 is waiting for I/O and the others are ready](/diagrams/operating-systems/multiprogramming-memory.svg)

**How it works:**

1. The OS keeps several jobs in memory at the same time. These jobs are a subset of the jobs kept in the **job pool** on the disk.
2. The OS picks one job and begins to run it.
3. When that job has to wait (for example, for an I/O operation), the OS switches the CPU to another job in memory.
4. When the first job's wait is over, it gets the CPU again later.
5. The OS monitors the state of all the jobs and resources, so the CPU is never idle unless there is no job to run.

TpointTech names the **main parts of a multiprogramming system** as the **I/O control system**, the **command processor**, the **transient area** (the memory area that is divided to hold the separate programs) and the **file system**.

**Advantages:**

1. It gives **high and efficient CPU utilization**, because the CPU is not left idle while a program waits for I/O.
2. The user feels that **many programs get the CPU almost simultaneously**.
3. It gives a **shorter response time** than a batch system.
4. **Priorities** can be given to jobs.

**Disadvantages:**

1. **CPU scheduling is required**, and it is not easy to implement.
2. **Memory management is required**, because many jobs must be held in memory together.

### 4. Interactivity

**Interactivity** is the ability of users to interact with a computer system while it is working.

The user gives an instruction and waits for the reply, so an interactive system must have a **short response time**. For interactivity, the OS performs these tasks:

1. It provides a **user interface** through which the user interacts with the system.
2. It manages the **input devices**, such as the keyboard and mouse, to take the user's input.
3. It manages the **output devices**, such as the monitor, to show the results to the user.

**Advantages:**

1. It makes the system **easy to use**, because the user can see results and correct mistakes at once.
2. It is **helpful for people with disabilities**, because input and output can be adapted to their needs (for example, voice input).

**Disadvantages:**

1. An interactive system is **difficult to design**, because it must always respond quickly.

### 5. Real-Time System

**A real-time system** is a system that must respond to inputs (events) within a **guaranteed, fixed time period** to work correctly.

Real-time systems are usually **dedicated, embedded systems**. The OS reads information from **sensors** and must react within the time limit; a late answer is treated as a wrong answer. Examples are the control systems of cars, traffic signals, aircraft and nuclear reactors. (Hard and soft real-time systems are explained under [Real-Time Operating System](#types-of-operating-system).)

**Advantages:**

1. It gives a **fast and timely (deterministic) response** to events.
2. It is **suitable for time-critical tasks**, such as industrial and medical control.

**Disadvantages:**

1. It is **very complex to design**, because every task must meet its deadline.
2. It usually **runs only a few dedicated tasks**, so it is not suitable for general-purpose work.

### 6. Distributed Environment

**A distributed environment** is a property in which multiple independent processors (CPUs) are used, and the OS distributes the computation among them.

**How it works:**

1. The OS distributes the computation logic (the work) among several physical processors.
2. The processors **do not share memory or a clock**; each processor has its own **local memory**.
3. The processors communicate with one another through **communication lines** (a network), and the OS manages this communication.

**Advantages:**

1. The **failure of one processor does not stop the whole system**, because the other processors continue the work.
2. The **combined processing power** of several computers is available.
3. More processors can be **added easily**, so there is no fixed limit to the system's size.

**Disadvantages:**

1. There is **less software support** for distributed systems.
2. There are **security risks**, and **data integrity** can be endangered, because data travels over a network.
3. Faults are **difficult to troubleshoot**, because the work is spread over many computers.
4. The **network is expensive** to install.

### 7. Spooling

**Spooling (Simultaneous Peripheral Operations On-Line)** is a technique in which the data of I/O jobs is temporarily stored in a buffer, usually on the hard disk, called the **spool**, from which a slow I/O device (such as a printer) takes it when it is ready.

The spool is a **queue**: jobs are taken out in **first-in, first-out (FIFO)** order. Spooling is therefore described as a **combination of buffering and queuing**. It is a special kind of multiprogramming designed for copying data between devices that work at different speeds.

#### Why Spooling Is Needed

An I/O device is much slower than the CPU. Without spooling, while a process waits for input or while its output is being printed, the **CPU stays idle**, so the CPU is idle for most of the time. Spooling removes this problem:

1. It **avoids CPU idle time**, because the CPU writes the data to the fast disk and moves on to other work.
2. It **handles the speed mismatch** between the fast CPU and slow devices.
3. It **keeps output in order**: jobs are sent to the device one at a time, so the outputs of different programs are not mixed.
4. It **lets one device be shared** by many processes or users, for example one printer on a network.
5. It **allows the jobs to be controlled**: jobs in the queue can be given priorities, delayed, reordered or cancelled.
6. It **helps recovery from errors**: if the device fails, the job is still in the spool and can be sent again.

#### Working of Spooling

1. A process (or the CPU) sends its output to the **spool** instead of directly to the device.
2. The OS stores the data on secondary storage as a **spool file**.
3. The jobs wait in the spool as a **queue**.
4. A program called the **spooler** sends the jobs to the device **one at a time**, in FIFO order, when the device is ready.
5. Meanwhile, the **CPU continues** with other processes and does not wait for the device.
6. When a job is finished it is removed from the spool, and the next job is sent. If an error occurs, the spool file remains and the job can be processed again.

Input spooling works in the same way in the other direction: data from a slow input device is first collected in the spool on the disk and is loaded into main memory when the program needs it.

![Processes A, B and C send print jobs to the spool on the hard disk; the spool holds them in a FIFO queue; the spooler sends them to the printer one at a time while the CPU continues other work](/diagrams/operating-systems/spooling.svg)

**Example (printing):** three programs send documents to one printer. The OS places the three documents in the print spool on the disk. The printer prints Document 1, then Document 2, then Document 3, while the CPU and the programs continue other work. A user can also see the queue, change the order of the jobs or cancel a job.

Other uses of spooling are e-mail delivery, batch processing, and the transfer of files and messages over a network. Spooling also allows **parallel work**: the computer can read data from one device, write to a disk and print on a printer while it is computing.

#### Advantages of Spooling

1. It **overlaps the I/O of one job with the computation of another job**, so the CPU and the devices work at the same time.
2. It **uses the disk as a very large buffer**, so a large amount of data can wait for the device.
3. Programs **run at CPU speed** while the I/O devices work at their own full speed.
4. **Many I/O devices can work at the same time** without interfering with one another.
5. The **CPU does not have to wait** for the devices, so it stays busy and is idle only when the queue is empty.
6. It **prevents data loss and mixed output**, because the jobs are processed in order.
7. It makes it **easy to manage many jobs** from many users.

#### Disadvantages of Spooling

1. It **needs a large amount of storage**, depending on the number of requests and input devices.
2. It **increases disk traffic**, because all the data passes through the disk, which can make the disk slower.
3. It is **not suitable for real-time systems**, because the output is produced later, not immediately.
4. When the spool is **full**, new jobs are delayed until space becomes free.

#### Difference between Spooling and Buffering

**Buffering** is the temporary storing of data in an area of main memory (a buffer) while it moves between two devices or between a device and a program, to make up for their difference in speed.

| Basis | Spooling | Buffering |
| --- | --- | --- |
| Full form | Spooling stands for Simultaneous Peripheral Operations On-Line. | Buffering has no full form. |
| Basic difference | Spooling overlaps the I/O of one job with the computation of another job. | Buffering overlaps the I/O of a job with the computation of the same job. |
| Storage location | Spooling uses the disk (secondary storage) as a huge spool. | Buffering uses a limited area of main memory (RAM). |
| Capacity | Spooling can hold a large amount of data. | Buffering can hold only a small amount of data, limited by memory. |
| Efficiency | Spooling is more efficient. | Buffering is less efficient. |
| Remote processing | Spooling can process data at remote places, because the spooler only needs to be told when a remote process has finished. | Buffering cannot be used for remote processing. |
| Data handling | In spooling, a whole job is stored before it is processed. | In buffering, data is processed in small chunks as it arrives. |
| Users | Spooling lets many users or processes share one device. | Buffering works within one program or process. |
| Delay | Spooling has a higher delay, because a job waits in the queue. | Buffering has a lower delay. |
| Error recovery | In spooling, the data on the disk can be used again after a failure. | In buffering, an overflow or a power failure can lose the data. |
| Complexity | Spooling is more complex, because it needs spooler software. | Buffering is simpler. |
| Typical uses | Spooling is used for printing, e-mail and batch jobs. | Buffering is used for video and audio streaming, keyboard input and disk reads and writes. |

## Evolution of Operating System {#evolution-of-operating-system}

**The evolution of operating systems** is the step-by-step development of operating systems, from computers with no OS at all to today's graphical, networked and mobile systems.

Operating systems developed together with computer hardware: each new generation of hardware made new kinds of OS possible, and each new OS solved a problem of the one before it. The evolution is usually described in four generations.

![Timeline of the four generations: no OS (1945–1955), batch systems (1955–1965), multiprogramming and time-sharing (1965–1980), PC, GUI, network and mobile OS (1980–now)](/diagrams/operating-systems/os-evolution.svg)

### Generations of Operating Systems

The four generations of operating systems are:

1. First generation (1945–1955): no operating system
2. Second generation (1955–1965): batch processing systems
3. Third generation (1965–1980): multiprogramming and time-sharing
4. Fourth generation (1980–present): personal computers, GUI, networks and mobile devices

#### 1. First Generation (1945–1955): No Operating System

1. Electronic computers such as **ENIAC** (1945) and **UNIVAC** (1951) were room-sized machines built with **vacuum tubes**; they replaced slow mechanical calculating machines.
2. There was **no operating system**. Programmers wrote programs directly in **machine language** and set up the machine by hand with **switches and wires** (plug boards).
3. Each user **booked the whole machine** for a time slot, loaded the program by hand from punched cards or paper tape, and had full control of the computer during that time.
4. Only simple calculations were done.
5. **Problem:** the **setup time** was often longer than the computation time, so the very expensive computer stood idle much of the time.

#### 2. Second Generation (1955–1965): Batch Processing Systems

1. Computers were built with **transistors**. Jobs were submitted on **punched cards**, and professional **operators** ran the machines.
2. The operator grouped jobs with similar needs into **batches**, and the batches were run one after another.
3. A small resident program called the **monitor** loaded and ran the jobs automatically. When a job finished, control returned to the monitor, which cleaned up and then read and started the next job.
4. New facilities appeared: **automatic job loading**, **basic file management** and **error handling**.
5. **GM-NAA I/O** (1956), developed by General Motors Research and North American Aviation for the **IBM 704**, is regarded as the **first operating system**. Later examples are **FMS** (Fortran Monitor System) and **IBSYS** for the IBM 709/7090/7094.
6. **Problems:** there was **no interaction** between the user and the job, so the results could take hours or days; and the **CPU was often idle** while the slow mechanical I/O devices (card readers, printers) worked.

#### 3. Third Generation (1965–1980): Multiprogramming and Time-Sharing

1. Computers were built with **integrated circuits (ICs)**, which made them smaller, faster and cheaper.
2. **Multiprogramming** was introduced: several jobs were kept in memory at the same time, and when one job waited for I/O, the CPU switched to another. This kept the CPU busy. Examples are **IBM OS/360** (announced in 1964), **CDC SCOPE** and **Burroughs MCP**.
3. **Time-sharing** was introduced: many users worked at **online terminals** connected to one computer at the same time, each getting a short slice of CPU time, so each user got a quick response. Examples are **CTSS** (Compatible Time-Sharing System, first demonstrated at MIT in 1961 — an early forerunner of this generation) and **MULTICS** (Multiplexed Information and Computing Service, developed from 1964 by MIT, General Electric and Bell Labs).
4. **UNIX** development began at **Bell Labs in 1969**, led by **Ken Thompson** and **Dennis Ritchie**, after Bell Labs left the MULTICS project. UNIX was rewritten in the **C language in 1973**, which made it portable to other computers.
5. **Spooling**, **virtual memory** and better **file systems** came into use, and **minicomputers** (such as the DEC PDP series, from the early 1960s) made computers available to smaller organizations.

#### 4. Fourth Generation (1980–Present): Personal Computers, GUI, Networks and Mobile Devices

1. **Microprocessors (VLSI chips)** made **personal computers (PCs)** cheap enough for individuals.
2. Early PC operating systems were command-line based: **CP/M** (1974) and **MS-DOS** (1981). IBM used Microsoft's DOS, which was based on QDOS, for its PC.
3. **Graphical user interfaces** followed: **Apple Lisa** (1983) was one of the first commercial computers with a GUI, followed by the **Apple Macintosh** (1984) and **Microsoft Windows 1.0** (released on 20 November 1985, running on top of MS-DOS). **Windows 95** (1995) added 32-bit operation, built-in Internet support and preemptive multitasking.
4. **Network operating systems** (such as Novell NetWare and **Windows NT**, 1993) managed users, security and the sharing of files and printers on a network, and **distributed systems** spread work over many computers.
5. **Linux** (version 0.01 released by **Linus Torvalds** in 1991) brought free, open-source operating systems.
6. **Mobile operating systems** — **iOS** (2007) and **Android** (2008) — became dominant on smartphones and tablets; earlier mobile systems included Symbian.
7. Modern operating systems add **cloud and virtualization** support, run on wearables (smart watches, VR headsets), and include **AI-based assistants** such as Siri, Google Assistant and Alexa.

### Evolution by Type of Operating System

The same history can be described as a sequence of OS types, each solving a problem of the earlier one:

1. **No OS (up to the early 1950s):** programs were written in machine language and loaded by hand, which was slow, difficult and not user-friendly.
2. **Batch processing systems (1950s):** jobs on punched cards were given to an operator, grouped into batches of similar jobs and run one by one, which reduced the setup time.
3. **Multiprogramming systems (1960s):** several programs were kept in memory, and the CPU switched to another program when one waited for I/O, which increased CPU utilization.
4. **Time-sharing systems (1960s–1970s):** the CPU was shared among many interactive users through short time slices, which gave every user a quick response.
5. **Personal computer systems (1970s–1980s):** operating systems such as CP/M and MS-DOS ran on single-user microcomputers.
6. **GUI-based systems (1980s):** users worked with icons, menus and windows instead of typed commands, which made computers easy to use.
7. **Networked and distributed systems (1980s–1990s):** network operating systems such as Novell NetWare and Windows NT provided file sharing, printer sharing and remote access.
8. **Mobile operating systems (2000s):** iOS and Android brought touch-screen interfaces to smartphones and tablets.
9. **AI-integrated systems (2010s–present):** voice assistants, predictive text and recommendations were built into the operating system.

Older types are still in use today; for example, banks still run large batch jobs at night.

### Summary of the Generations

| Generation | Period | Hardware | Operating system stage | Examples |
| --- | --- | --- | --- | --- |
| First | 1945–1955 | Vacuum tubes | No OS; manual operation in machine language | ENIAC, UNIVAC |
| Second | 1955–1965 | Transistors | Batch processing systems | GM-NAA I/O, FMS, IBSYS |
| Third | 1965–1980 | Integrated circuits | Multiprogramming and time-sharing | OS/360, CTSS, MULTICS, UNIX |
| Fourth | 1980–present | Microprocessors (VLSI) | Personal computer, GUI, network, distributed and mobile OS | MS-DOS, Mac OS, Windows, Linux, Android |

### Important Milestones

| Year | Milestone |
| --- | --- |
| 1956 | GM-NAA I/O, the first operating system (for the IBM 704) |
| 1961 | CTSS, an early time-sharing system, demonstrated at MIT |
| 1964 | IBM OS/360 announced; MULTICS project begins |
| 1969 | UNIX development begins at Bell Labs |
| 1973 | UNIX rewritten in C |
| 1974 | CP/M |
| 1981 | MS-DOS (and IBM PC DOS) |
| 1983 | Apple Lisa with a GUI |
| 1984 | Apple Macintosh with a GUI |
| 1985 | Microsoft Windows 1.0 (20 November) |
| 1991 | Linux (version 0.01, 17 September) |
| 1993 | Windows NT 3.1 |
| 1995 | Windows 95 (24 August) |
| 2007 | iOS (iPhone) |
| 2008 | Android 1.0 (23 September) |

## Types of Operating System {#types-of-operating-system}

The main types of operating system are:

1. Batch operating system
2. Multiprogramming operating system
3. Multitasking / time-sharing operating system
4. Multiprocessing operating system
5. Distributed operating system
6. Network operating system
7. Real-time operating system
8. Mobile operating system

### 1. Batch Operating System

#### Definition

**A batch operating system** is a type of operating system in which jobs with similar requirements are grouped into batches and executed one after another, without any direct interaction between the user and the computer.

Batch operating systems were used in the **1950s and 1960s**, when computers were very expensive and there were no terminals for users. The user did not sit at the computer: the job was prepared **offline** and handed to a **computer operator**, and the result was collected later.

#### Why Batching Was Needed

Running each job separately wasted a great deal of computer time, because the machine had to be **set up** for every job (for example, by loading the right compiler). If a FORTRAN job, then a COBOL job, then another FORTRAN job arrived, the FORTRAN compiler would have to be loaded twice.

Batching solves this: all the FORTRAN jobs are put in one batch and all the COBOL jobs in another, so the computer is set up **only once for each batch**. The main purpose of a batch operating system is therefore to **reduce setup time** and keep the CPU busy.

**Example:** four users submit jobs:

| Job | User | Language |
| --- | --- | --- |
| Job 1 | User 1 | FORTRAN |
| Job 2 | User 2 | COBOL |
| Job 3 | User 3 | FORTRAN |
| Job 4 | User 4 | COBOL |

The operator forms **Batch 1 = Jobs 1 and 3 (FORTRAN)** and **Batch 2 = Jobs 2 and 4 (COBOL)**. The FORTRAN compiler is loaded once for Batch 1, and the COBOL compiler once for Batch 2.

![Users submit jobs to the operator, who groups them into a FORTRAN batch and a COBOL batch; the batch monitor runs the jobs one after another on the CPU and the output goes to the users](/diagrams/operating-systems/batch-os.svg)

#### Working of a Batch Operating System

1. **Job preparation and submission:** each user prepares the job — the program, its data and control instructions — **offline**, on punch cards or magnetic tape, and submits it to the computer operator.
2. **Batch formation:** the operator sorts the jobs and groups those with **similar requirements** (for example, the same programming language) into batches.
3. **Job queueing:** the batches are placed in a queue to wait for the CPU.
4. **Execution by the batch monitor:** a small program called the **batch monitor** (resident monitor) loads the first job of the batch into memory, runs it, and as soon as it finishes loads the next job — automatically, without any manual intervention. Jobs run in **first-come, first-served (FIFO)** order.
5. **Output:** the output of each job is printed (or stored) and returned to the user **later**, not immediately.

#### Job Control Language (JCL)

**Job Control Language (JCL)** is a special language whose commands tell the batch monitor how to run a job.

The JCL cards are placed with the program and data cards. For example, in IBM's JCL:

1. **JOB** marks the start of a job and identifies it.
2. **EXEC** names the program (or compiler) to be run.
3. **DD** (data definition) describes the input and output files the job uses.

#### Characteristics of a Batch Operating System

1. Jobs are grouped into batches according to similar requirements.
2. There is **no direct interaction** between the user and the computer while a job runs.
3. Jobs are prepared offline and submitted to an operator.
4. Jobs are executed **one after another** (sequentially), in FIFO order, without manual intervention.
5. The output is given to the user only after the job (or the batch) has finished.
6. It is best suited to **large, repetitive jobs** that need no immediate response.
7. If a job has an error, it stops; the user must correct the program and **submit the job again**.

#### Advantages of a Batch Operating System

1. It **reduces setup time**, because the computer is set up only once for each batch instead of once for every job.
2. It **reduces CPU idle time between jobs**, because the batch monitor starts the next job as soon as the previous one ends.
3. It **provides high throughput**, because a large number of jobs is completed in a given time.
4. It **reduces the operator's work**, because the batch monitor runs the jobs automatically, without manual intervention.
5. It is **suitable for large, repetitive jobs**, such as payroll processing and billing, which need no immediate response.
6. It has a **simple design** and needs less hardware, because no interactive user interface is needed.

#### Disadvantages of a Batch Operating System

1. There is **no interaction** between the user and the job, so the user cannot correct or control a job while it is running.
2. The **turnaround time is long**, because the user must wait until the whole batch has been processed to get the output.
3. The **CPU is often idle**, because mechanical I/O devices (card readers, printers) are much slower than the CPU, and while one job is doing I/O the CPU cannot run another job.
4. It is **difficult to give priority** to an urgent job, because the jobs are run in first-come, first-served order.
5. Programs are **hard to debug**, because if a job fails, the user must correct the whole job and submit it again.
6. A job that enters an **infinite loop** can hold up all the other jobs in the batch.

#### Examples

**Batch operating systems:**

1. IBM OS/360 (and its modern successor IBM z/OS, which still runs batch jobs).
2. UNIVAC EXEC II.
3. CDC SCOPE.
4. Burroughs MCP.

**Typical batch jobs today:**

1. Payroll processing (monthly salaries of all employees).
2. Bank statements for thousands of accounts.
3. Electricity, gas and telephone bills.
4. Bulk transaction processing and daily reports.

### 2. Multiprogramming Operating System

Several programs are kept in main memory at the same time. When the running program waits for I/O, the CPU switches to another program, so the CPU always has something to execute.

- **Advantages:**
  1. Better CPU utilization.
  2. Higher throughput.
  3. Efficient sharing of CPU, memory and I/O devices.
- **Disadvantages:**
  1. Needs complex CPU scheduling and memory management.
  2. Needs more memory.

### 3. Multitasking / Time-Sharing Operating System

A time-sharing OS lets many users at different terminals use one computer at the same time by **sharing the processor's time**. It is a logical extension of multiprogramming. The CPU switches between jobs so quickly that each user gets a short time slice (**quantum**) in turn and receives an immediate response.

- **Main objective:** to **minimize response time**. (A multiprogrammed batch system aims to **maximize processor use**.)
- **Examples:** IBM VM/CMS, TSO (Time Sharing Option), Windows Terminal Services.
- **Advantages:**
  1. Quick response.
  2. Avoids duplication of software.
  3. Reduces CPU idle time.
- **Disadvantages:**
  1. Problems of reliability.
  2. Security and integrity of user programs and data.
  3. Problems of data communication.

### 4. Multiprocessing Operating System

A multiprocessing OS uses **two or more CPUs** that execute processes at the same time, which increases throughput. There are two kinds:

1. **Symmetric multiprocessing (SMP):** all processors are equal, share memory and I/O, and share the workload. If one fails, the others continue.
2. **Asymmetric multiprocessing (AMP):** one **master** processor assigns tasks to the **slave** processors.

- **Examples:** UNIX, Linux, Solaris.
- **Advantages:**
  1. Faster processing.
  2. High reliability (if one processor fails, the others keep working).
- **Disadvantages:**
  1. Costly hardware.
  2. Complex design.

### 5. Distributed Operating System

A distributed OS uses several independent computers (called **sites** or **nodes**), each with its own CPU and memory, connected by communication lines (high-speed buses or networks). The processors do not share memory or a clock. Jobs are distributed among the computers, but the whole collection appears to the users as **one single system**, and a user can use files and resources on remote machines.

- **Examples:** LOCUS, MICROS, Amoeba.
- **Advantages:**
  1. Resource sharing between sites.
  2. If one site fails, the others can continue.
  3. Faster processing by sharing the load.
  4. Reduced delay in data processing.
  5. Easy to add new computers.
- **Disadvantages:**
  1. Depends on the network.
  2. Complex and expensive to build.
  3. Security is harder across many nodes.

### 6. Network Operating System

A network OS runs on a **server** and manages data, users, groups, security, applications and other networking functions. Its main purpose is to let computers on a network (usually a LAN) share files, printers and other resources. Each computer keeps its own operating system, and users are aware of the other computers in the network.

- **Examples:** Microsoft Windows Server 2003 and 2008, UNIX, Linux, Mac OS X, Novell NetWare, BSD.
- **Advantages:**
  1. Centralized servers are highly stable.
  2. Security is managed by the server.
  3. New technology and hardware are easy to add.
  4. Servers can be accessed remotely.
- **Disadvantages:**
  1. Servers are costly.
  2. Users depend on the central server.
  3. Regular maintenance and updates are needed.

### 7. Real-Time Operating System (RTOS)

A real-time system is one in which the time taken to process an input and respond (the **response time**) is very small and fixed. It is used where there are **rigid time requirements**, and it must finish the work within the time limit, otherwise the system fails.

- **Examples of use:** scientific experiments, medical imaging systems, industrial control systems, weapon systems, robots, air traffic control systems.

Types of real-time systems:

1. **Hard real-time system:** guarantees that critical tasks are completed on time; any delay is unacceptable (for example, airbags and flight control). Secondary storage is limited or absent, data is stored in ROM, and virtual memory is almost never used.
2. **Soft real-time system:** less restrictive; a critical task gets priority over other tasks until it completes, and an occasional missed deadline is tolerated (for example, multimedia, video streaming and virtual reality).
3. **Firm real-time system:** a missed deadline makes the result useless but does not cause failure of the system.

- **Advantages:**
  1. Fast and predictable response.
  2. High utilization of devices.
- **Disadvantages:**
  1. Only a few tasks run at a time.
  2. Complex algorithms.
  3. Expensive to design.

### 8. Mobile Operating System

A mobile OS is designed for smartphones and tablets. It manages the device's hardware and provides a touch-based platform for apps.

- **Examples:** Android, iOS.
- **Advantages:**
  1. Easy touch interface.
  2. Large app stores.
  3. Many connectivity options.
- **Disadvantages:**
  1. Limited battery life.
  2. Security risks from malware.

### Comparison: Multiprogramming, Multitasking and Multiprocessing

| Basis | Multiprogramming | Multitasking (time-sharing) | Multiprocessing |
| --- | --- | --- | --- |
| Idea | Several programs in memory share one CPU | Several tasks share the CPU in fixed time slices | Two or more CPUs work at the same time |
| When the CPU switches | When the running program waits (for example, for I/O) | When the time slice (quantum) ends | Tasks run in parallel on different CPUs |
| Main objective | Maximize CPU utilization | Minimize response time | Increase throughput and reliability |
| Number of CPUs | One | One (or more) | More than one |

## DOS {#dos}

### Definition

**DOS (Disk Operating System)** is an operating system that manages data on disk storage devices.

The best-known DOS is **MS-DOS (Microsoft Disk Operating System)**, a **16-bit, single-user, single-tasking, command-line** operating system for x86-based IBM PC-compatible personal computers.

### History

1. **86-DOS** (also called **QDOS**, "Quick and Dirty Operating System") was written by **Tim Paterson** at **Seattle Computer Products** in 1980 for the Intel 8086 processor. It was modelled on Digital Research's **CP/M**.
2. **Microsoft** acquired 86-DOS and adapted it for IBM's new personal computer under the name **Microsoft Disk Operating System**.
3. The first version was released in **August 1981** (IBM sold it as **PC DOS**).
4. MS-DOS was the main operating system of IBM PC-compatible computers in the 1980s; it went through eight major versions.
5. **MS-DOS 6.22** (1994) was the last stand-alone version. Windows 95 included MS-DOS 7.0, and the final release came with Windows Me in **2000**.

### Features

1. **Command-line interface (CLI):** commands are typed at a prompt (such as `C:\>`); there is no GUI and the original system had no mouse support.
2. **Single-user** and **single-tasking:** only one user and one program at a time.
3. **16-bit** operating system with a **640 KB** conventional memory limit.
4. Uses the **FAT** (File Allocation Table) file system.
5. File names follow the **8.3 format**: up to 8 characters for the name and up to 3 for the extension (for example, `REPORT.TXT`). Extensions such as `.BAT`, `.COM`, `.EXE` and `.SYS` have special meanings.
6. Commands are **not case-sensitive**.
7. Lightweight: it boots quickly and runs on small machines.

### Boot Files of MS-DOS

| File | Role |
| --- | --- |
| `IO.SYS` | Hidden system file containing the default device drivers and basic input/output routines |
| `MSDOS.SYS` | Hidden system file containing the DOS kernel (core services) |
| `COMMAND.COM` | The command interpreter (shell); provides the prompt, contains the internal commands, and runs batch (`.BAT`) files |
| `CONFIG.SYS` | Configuration file read at start-up; can name the command interpreter and load drivers |
| `AUTOEXEC.BAT` | Batch file whose commands run automatically at start-up |

### Booting Process of DOS

1. **POST (Power-On Self Test):** the BIOS checks the RAM, CPU and peripherals.
2. The BIOS looks for a bootable device (hard disk, floppy disk or CD-ROM) and reads its first sector (the **Master Boot Record** / boot record).
3. The **bootstrap loader** is loaded into memory.
4. `IO.SYS` is loaded (device drivers, basic I/O).
5. `MSDOS.SYS` is loaded (the kernel).
6. `CONFIG.SYS` is processed, and the command interpreter — `COMMAND.COM` unless `CONFIG.SYS` names another — is loaded.
7. `AUTOEXEC.BAT` is executed, and the DOS prompt appears.

Starting a computer from the power-off state is a **cold boot**; restarting a running computer (for example, with **Ctrl + Alt + Del**) is a **warm boot**.

### Types of DOS Commands: Internal and External

| Basis | Internal commands | External commands |
| --- | --- | --- |
| Storage | Built into `COMMAND.COM`; loaded into memory at boot | Stored as separate program files on the disk |
| Execution | Run directly at the prompt, without a separate file | The file is loaded from disk into memory when the command is run |
| Examples | `DIR`, `CD`, `MD`, `RD`, `COPY`, `DEL`, `REN`, `TYPE`, `CLS`, `DATE`, `TIME`, `VER` | `FORMAT`, `CHKDSK`, `DISKCOPY`, `XCOPY`, `TREE`, `ATTRIB`, `MEM`, `DELTREE` |

Purpose of some common commands:

| Command | Purpose |
| --- | --- |
| `DIR` | Lists the files and directories |
| `CD` | Changes the current directory |
| `MD` | Makes a new directory |
| `RD` | Removes an empty directory |
| `COPY` | Copies files |
| `DEL` | Deletes files |
| `REN` | Renames files |
| `TYPE` | Displays the contents of a text file |
| `FORMAT` | Prepares (formats) a disk |
| `CHKDSK` | Checks a disk for errors |

Wildcards: `*` matches any number of characters and `?` matches one character (for example, `DIR *.TXT`).

### Advantages of DOS

1. Lightweight; boots fast and needs very little memory.
2. Direct access to the hardware and BIOS calls.
3. No multitasking overhead.
4. Simple commands; useful for repair, diagnostics and running old programs and games.

### Disadvantages of DOS

1. No multitasking; only one program runs at a time.
2. Single-user only.
3. No GUI; commands are hard for beginners to learn.
4. No built-in networking.
5. No security (no file ownership or permissions); files can easily be deleted without warning.
6. Difficult memory access beyond 640 KB, and limited graphics.

## Windows {#windows}

### Definition

**Microsoft Windows** is a family of **graphical user interface (GUI)** operating systems developed by **Microsoft**.

The user works with windows, icons, menus and a pointing device instead of typing commands. Windows is the most widely used desktop operating system.

### History

1. **Windows 1.0** was released on **20 November 1985** as a graphical operating environment running **on top of MS-DOS**.
2. The early versions (1.0 to 3.x) and the **Windows 9x** family (95, 98, Me) were based on MS-DOS. **Windows Me (2000)** was the last MS-DOS-based version.
3. **Windows NT** (New Technology), first released as **Windows NT 3.1 in July 1993**, was a separate 32-bit, multiprocessing, multiuser line for workstations and servers.
4. **Windows XP (2001)** merged the two lines: from XP onward, all consumer versions use the **NT kernel**.

### Major Versions

| Version | Release date | Notable point |
| --- | --- | --- |
| Windows 1.0 | 20 Nov 1985 | First Windows; GUI on top of MS-DOS |
| Windows 2.0 | 9 Dec 1987 | |
| Windows 3.0 | 22 May 1990 | Improved memory management; very popular |
| Windows 3.1 | 6 Apr 1992 | TrueType fonts, multimedia support |
| Windows NT 3.1 | July 1993 | First of the NT family |
| Windows 95 | 24 Aug 1995 | Start menu, taskbar, Plug and Play, 32-bit preemptive multitasking |
| Windows 98 | 25 Jun 1998 | FAT32 in a full retail release (first shipped in Windows 95 OSR2, 1996), better USB support |
| Windows 2000 | 17 Feb 2000 | NT-based business OS |
| Windows Me | 14 Sep 2000 | Last MS-DOS-based Windows |
| Windows XP | 25 Oct 2001 | Consumer Windows moves to the NT kernel |
| Windows Vista | 30 Jan 2007 | User Account Control |
| Windows 7 | 22 Oct 2009 | |
| Windows 8 | 26 Oct 2012 | Touch-focused Start screen |
| Windows 8.1 | 17 Oct 2013 | |
| Windows 10 | 29 Jul 2015 | Start menu returns; Edge browser; Cortana |
| Windows 11 | 5 Oct 2021 | Centered Start menu; needs TPM 2.0 and Secure Boot |

### Features of Windows

1. **Graphical user interface:** windows, icons, menus and mouse or touch input.
2. **Multitasking:** several applications run at the same time, each in its own window.
3. **Plug and Play:** connected hardware is detected and configured automatically.
4. **Start menu and taskbar** (introduced in Windows 95).
5. Wide **hardware and software compatibility**.
6. **Networking** and Internet support.
7. Still includes a **command prompt** for typing commands.

### Advantages of Windows

1. Easy to use, even for beginners, because of the GUI.
2. Supports most hardware, because manufacturers build drivers for it.
3. A very large range of software is available, including professional software and games.
4. Plug and Play makes adding devices easy.
5. Good support for gaming (DirectX).

### Disadvantages of Windows

1. It is a frequent target of viruses and malware.
2. It must be bought (licensing cost), and much of its software is paid.
3. It needs more resources (memory, processor, storage) than simpler systems.
4. Performance can slow down over time and needs maintenance.

### Difference between DOS and Windows

| Basis | DOS | Windows |
| --- | --- | --- |
| Interface | Command-line (CLI) | Graphical (GUI) |
| Tasks | Single-tasking | Multitasking |
| Users | Single-user | Multi-user support |
| Ease of use | Harder; commands must be remembered | Easier; point and click |
| Pointing device | Not needed (no mouse in the original) | Used (mouse, touch) |
| Windows open | One program at a time | Several windows at once |
| Memory and power use | Low | High |
| Networking | Not supported | Supported |
| Multimedia | Not supported | Supported (games, audio, video) |
| Speed of a single task | Faster (little overhead) | Slower |
| Word size | 16-bit | 32-bit and 64-bit (modern versions) |
| Use today | Rarely used | Widely used |

## Hardware Concepts Related to OS {#hardware-concepts-related-to-os}

An operating system depends on some hardware features to protect the system and to manage resources efficiently. Four important ones are **CPU states**, **I/O channels**, the **memory hierarchy** and **microprogramming**.

### CPU States

The CPU can run in (at least) two **states** or **modes**, so that user programs cannot damage the operating system or other programs. This is called **dual-mode operation**.

1. **Kernel mode** (also called **supervisor mode**, **system mode**, **privileged mode** or **master mode**): the operating system runs in this mode. It has **full access** to the hardware and can execute every instruction, including privileged instructions.
2. **User mode** (also called **restricted mode** or **slave mode**): application programs run in this mode. Access is **restricted**; a program cannot execute privileged instructions or access the hardware directly.

#### Mode Bit

A bit in the CPU, called the **mode bit**, shows the current mode:

| Mode | Mode bit |
| --- | --- |
| Kernel mode | **0** |
| User mode | **1** |

#### Privileged Instructions

**Privileged instructions** are the instructions that can be executed **only in kernel mode**.

Examples:

1. I/O instructions (I/O control and device management).
2. Instructions for interrupt handling (enabling and disabling interrupts).
3. Setting the timer.
4. Switching from user mode to kernel mode, and other mode-control instructions.
5. Memory-management instructions.

If a user program tries to execute a privileged instruction, the hardware does not execute it; it treats it as illegal and **traps** to the operating system.

#### Switching Between Modes

1. The computer **starts in kernel mode** at boot time. The OS is loaded, and then user programs are started in user mode.
2. **User mode → kernel mode** (mode bit 1 → 0) happens only through a **system call**, an **interrupt** or a **trap** (an exception such as division by zero or an invalid memory access).
3. The OS performs the requested service in kernel mode.
4. **Kernel mode → user mode** (mode bit 0 → 1): the OS sets the mode bit back to 1 before returning control to the user program.

![Dual-mode operation: a system call traps to kernel mode (mode bit 0) and returns to user mode (mode bit 1)](/diagrams/operating-systems/dual-mode.svg)

#### User Mode vs Kernel Mode

| Basis | User mode | Kernel mode |
| --- | --- | --- |
| Mode bit | 1 | 0 |
| Other names | Restricted mode, slave mode | Supervisor, system, privileged or master mode |
| Who runs in it | Application programs (editor, browser, calculator) | The operating system (kernel) |
| Privileged instructions | Not allowed (cause a trap) | Allowed |
| Hardware access | Indirect, through system calls | Direct and full |
| Address space | Each process has its own address space | Kernel processes share one address space |
| Effect of a crash | Only the faulty process fails | The whole system may fail |

**Advantages of dual mode:**

1. Protection (user programs cannot use privileged resources).
2. Stability (a fault in a user program does not crash the OS).
3. Security.

**Disadvantage:**

1. Switching between modes adds overhead.

### I/O Channels

An **I/O channel** (also called an **I/O processor**) is a special-purpose processor that controls input/output operations **on behalf of the CPU**.

It is an extension of the DMA (Direct Memory Access) idea: the channel is connected directly to main memory, can execute its own I/O instructions, and has complete control over the I/O operation. The CPU only starts the operation, so the CPU's I/O work is greatly reduced.

#### How a Channel Works

1. The CPU prepares a **channel program** in main memory. Each instruction of a channel program is a **Channel Command Word (CCW)**, which contains:
   1. the **command** (the I/O operation to perform),
   2. the **data address** (start of the memory buffer),
   3. the **count** (number of bytes to transfer), and
   4. **flag bits**.
2. The CPU issues an I/O instruction (such as **Start I/O**) that names the channel and the device.
3. The channel executes the channel program and transfers the data between the device and memory without the CPU.
4. When the transfer finishes, the channel informs the CPU (by an interrupt), and the result is recorded in a status word.

(The IBM 370, where the I/O processor is called a channel, is the standard example.)

#### Types of I/O Channels

1. **Selector channel:** connected to several **high-speed** devices (such as disks) but serves **only one device at a time**. It transfers a whole block for that device before selecting another.
2. **Multiplexer channel (byte multiplexer):** connected to many **slow and medium-speed** devices (such as card readers, printers and terminals) and serves **several devices at the same time** by interleaving their data **one byte (character) at a time**.
3. **Block multiplexer channel:** combines the features of the other two. It serves **several high-speed devices** at the same time by interleaving **blocks** of data.

| Basis | Selector channel | Multiplexer (byte) channel | Block multiplexer channel |
| --- | --- | --- | --- |
| Devices | High-speed | Slow and medium-speed | High-speed |
| Devices served at a time | One | Several | Several |
| Unit of transfer | Whole block for one device | One byte at a time from each device | Blocks interleaved from several devices |

**Advantages of I/O channels:**

1. The CPU is freed from I/O work.
2. The channel handles I/O errors itself.
3. I/O and computation overlap.

**Disadvantages:**

1. Channel hardware is costly.
2. Managing many channels at once can cause synchronization problems.

### Memory Hierarchy

The **memory hierarchy** is the arrangement of the different memories of a computer in levels according to their **speed (access time)**, **capacity (size)** and **cost per bit**.

Fast memory is expensive, so it is small; large memory is cheap but slow. The hierarchy combines them to give speed close to the fastest memory at a cost close to the cheapest.

#### Levels (from top to bottom)

1. **CPU registers:** inside the processor; the fastest and smallest storage, holding the data and instructions in current use.
2. **Cache memory:** small, fast SRAM memory between the CPU and main memory; holds frequently used data and instructions (levels L1, L2, L3).
3. **Main memory (RAM):** holds the programs and data currently running; larger and slower than cache. Static RAM (SRAM) stores bits in flip-flops; dynamic RAM (DRAM) stores bits as charge in capacitors and needs refreshing.
4. **Secondary storage:** magnetic (hard) disks and SSDs; non-volatile, much larger and slower.
5. **Tertiary storage:** magnetic tape and optical disks; used for backup and archiving; the largest, cheapest and slowest.

![Memory hierarchy pyramid from registers at the top to tertiary storage at the bottom](/diagrams/operating-systems/memory-hierarchy.svg)

Registers, cache and main memory are **internal (primary) memory**, accessed directly by the processor. Disks and tapes are **external (secondary) memory**, accessed through I/O modules.

#### Characteristics (moving down the hierarchy)

| Characteristic | Trend from top (registers) to bottom (tape) |
| --- | --- |
| Capacity | Increases |
| Access time | Increases (memory becomes slower) |
| Cost per bit | Decreases |
| Frequency of access by the CPU | Decreases |

Typical values:

| Level | Typical size | Typical access time | Managed by |
| --- | --- | --- | --- |
| Registers | Less than 1 KB | About 0.25–0.5 ns | Compiler |
| Cache | KB to a few MB | About 0.5–25 ns | Hardware |
| Main memory | GB | About 80–250 ns | Operating system |
| Secondary storage | TB | About 5 ms (disk) | OS / user |

#### Locality of Reference

The memory hierarchy works because of the **locality of reference**: programs tend to access the same and nearby memory locations repeatedly.

1. **Temporal locality:** a location that has just been accessed is likely to be accessed again soon.
2. **Spatial locality:** locations near a recently accessed location are likely to be accessed soon.

So the most frequently used data is kept in the small, fast levels, and the rest in the large, slow levels.

#### Average Memory Access Time (Two Levels)

When the CPU looks for a word, it first checks the faster memory (for example, the cache). If the word is found, it is a **hit**; otherwise, it is a **miss**, and the word is taken from the slower memory (main memory).

**Hit ratio:**

> **H = (number of hits) ÷ (total number of memory accesses)**, and the miss ratio is **1 − H**.

**Simultaneous access** (the CPU searches both levels at the same time):

> **T = H × T₁ + (1 − H) × T₂**

**Hierarchical access** (the CPU searches level 2 only after a miss in level 1):

> **T = H × T₁ + (1 − H) × (T₁ + T₂)**

where:

- **T** = average memory access time,
- **H** = hit ratio of level 1 (the cache),
- **T₁** = access time of level 1 (the cache),
- **T₂** = access time of level 2 (main memory).

**Worked example.** Cache access time T₁ = 10 ns, main memory access time T₂ = 100 ns, hit ratio H = 0.9.

Simultaneous access:

1. Hit part: H × T₁ = 0.9 × 10 = 9 ns.
2. Miss part: (1 − H) × T₂ = 0.1 × 100 = 10 ns.
3. T = 9 + 10 = **19 ns**.

Hierarchical access:

1. Hit part: H × T₁ = 0.9 × 10 = 9 ns.
2. Miss part: (1 − H) × (T₁ + T₂) = 0.1 × (10 + 100) = 0.1 × 110 = 11 ns.
3. T = 9 + 11 = **20 ns**.

Without a cache, every access would take 100 ns, so the cache makes the average access about five times faster. If the hit ratio rises to 0.95, the averages fall to 14.5 ns (simultaneous) and 15 ns (hierarchical).

#### Advantages and Disadvantages

- **Advantages:**
  1. Better performance (frequently used data is in fast memory).
  2. Low overall cost.
  3. Large total capacity.
- **Disadvantages:**
  1. Complex design (data must be moved between levels).
  2. Fast memories are expensive and therefore small.
  3. Accessing the lower levels causes delay.

### Microprogramming

The **control unit** of the CPU produces the **control signals** that make the other parts of the computer carry out each instruction. A control unit can be designed in two ways:

1. **Hardwired control:** the control signals are produced by fixed logic circuits (gates, flip-flops and decoders).
2. **Microprogrammed control:** the control signals are stored as words in a special memory and produced by executing a **microprogram**.

**Microprogramming** is the technique of implementing the control unit by a program of **microinstructions** stored in a **control memory**.

#### Important Terms

1. **Control memory (control store):** the memory (usually a **ROM**) that stores the microprograms. It is part of the control unit.
2. **Control word:** a word whose bits specify control signals; each bit (or field) represents a control signal.
3. **Microinstruction:** one word stored in control memory; it contains a control word and information for selecting the next microinstruction.
4. **Microprogram:** a sequence of microinstructions.
5. **Micro-routine:** the sequence of microinstructions that carries out one machine instruction.
6. **Micro-operation:** an elementary operation (such as a register transfer) carried out by the data processor in one clock pulse as directed by a control word.
7. **Control Address Register (CAR):** holds the address of the next microinstruction to be read.
8. **Control Data Register (control buffer register):** holds the microinstruction read from control memory.
9. **Microprogram sequencer (next-address generator):** decides the address of the next microinstruction.

#### Working of a Microprogrammed Control Unit

1. The control address register supplies the address of a microinstruction to the control memory.
2. The microinstruction is read into the control data register.
3. Its control word produces the control signals, and the micro-operations are carried out.
4. At the same time, the sequencer calculates the address of the next microinstruction (the next address, a branch address, or the start of the routine of the next machine instruction).
5. The new address is loaded into the control address register, and the cycle repeats.

#### Horizontal and Vertical Microprogramming

| Basis | Horizontal microprogramming | Vertical microprogramming |
| --- | --- | --- |
| Control signals | One bit for each control signal (not encoded) | Control signals are encoded in fields (N signals need log₂N bits) |
| Length of microinstruction | Long | Short |
| Decoder | Not needed | Needed |
| Parallelism | High (many signals active at once) | Low |
| Speed | Faster | Slower |
| Control memory needed | More | Less |

Example: for 256 control signals, horizontal format needs 256 bits, while a fully encoded vertical format needs only log₂256 = 8 bits (but then only one signal can be active at a time).

#### Hardwired vs Microprogrammed Control Unit

| Basis | Hardwired control unit | Microprogrammed control unit |
| --- | --- | --- |
| Implementation | Fixed logic circuits | Microinstructions stored in control memory |
| Speed | Faster | Slower (microinstructions must be fetched) |
| Flexibility | Difficult to modify | Easy to modify (change the microprogram) |
| Complex instruction sets | Difficult to design | Easy to handle |
| Control memory | Not needed | Needed |
| Used in | RISC processors | CISC processors |

**Advantages of microprogramming:**

1. Systematic and orderly design of the control unit.
2. Easy to modify, debug and add new instructions.
3. Suits complex instruction sets.

**Disadvantages:**

1. Slower than hardwired control.
2. Flexibility comes at extra cost (control memory).

## References {#references}

**TutorialsPoint**

- [Operating System - Overview](https://www.tutorialspoint.com/operating_system/os_overview.htm) — accessed 2026-11-03
- [Operating System - Components](https://www.tutorialspoint.com/operating_system/os_components.htm) — accessed 2026-11-03
- [Operating System - Properties](https://www.tutorialspoint.com/operating_system/os_properties.htm) — accessed 2026-11-03
- [Operating System - Evolution](https://www.tutorialspoint.com/operating_system/os_evolution.htm) — accessed 2026-11-03 (it says MULTICS was "inspired by UNIX"; MULTICS came first — see Additional sources)
- [Operating System - History](https://www.tutorialspoint.com/operating_system/os_history.htm) — accessed 2026-11-03 (it says UNIX was "first named MULTICS"; they are different systems)
- [Operating System - Types](https://www.tutorialspoint.com/operating_system/os_types.htm) — accessed 2026-11-03
- [Dual-Mode and Multi-Mode Operation in Operating System](https://www.tutorialspoint.com/article/dual-mode-and-multi-mode-operation-in-operating-system) — accessed 2026-11-03
- [What is IBM 370 I/O Channel?](https://www.tutorialspoint.com/what-is-ibm-370-i-0-channel) — accessed 2026-11-03
- [What is memory hierarchy?](https://www.tutorialspoint.com/article/what-is-memory-hierarchy) — accessed 2026-11-03
- [What is Microprogrammed Control Unit?](https://www.tutorialspoint.com/article/what-is-microprogrammed-control-unit) — accessed 2026-11-03
- [Disk Operating System Commands](https://www.tutorialspoint.com/article/disk-operating-system-commands) — accessed 2026-11-03 (its external-command table also lists Windows commands such as PING and IPCONFIG, which were not MS-DOS commands)
- [Booting Process in DOS Operating System](https://www.tutorialspoint.com/article/booting-process-in-dos-operating-system) — accessed 2026-11-03
- [What is the history of the Windows operating system and MS-DOS?](https://www.tutorialspoint.com/article/what-is-the-history-of-the-windows-operating-system-and-msdos) — accessed 2026-11-03
- [Advantages and Disadvantages of Windows Operating System](https://www.tutorialspoint.com/article/advantages-and-disadvantages-of-windows-operating-system) — accessed 2026-11-03
- [Batch Processing Operating System](https://www.tutorialspoint.com/operating_system/batch_processing_operating_system.htm) — accessed 2026-11-08 (setup time, the FORTRAN/COBOL batching example, the batch monitor, JCL)
- [What Do We Need an Operating System?](https://www.tutorialspoint.com/operating_system/os_needs.htm) — accessed 2026-11-08
- [Operating System - Architecture](https://www.tutorialspoint.com/operating_system/os_architecture.htm) — accessed 2026-11-08
- [Difference between Spooling and Buffering](https://www.tutorialspoint.com/difference-between-spooling-and-buffering) — accessed 2026-11-08
- [What are the user and system goals of Operating Systems?](https://www.tutorialspoint.com/article/what-are-the-user-and-system-goals-of-operating-systems) — accessed 2026-11-08
- [Operating System Design Goals](https://www.tutorialspoint.com/article/operating-system-design-goals) — accessed 2026-11-08
- [What is the user interface and operating system interface?](https://www.tutorialspoint.com/article/what-is-the-user-interface-and-operating-system-interface) — accessed 2026-11-08
- [Difference between GUI and CLI](https://www.tutorialspoint.com/computer_fundamentals/difference_between_gui_and_cli.htm) — accessed 2026-11-08

**GeeksforGeeks**

- [Introduction to Operating System](https://www.geeksforgeeks.org/operating-systems/introduction-of-operating-system-set-1/) — accessed 2026-11-03
- [Functions of Operating System](https://www.geeksforgeeks.org/operating-systems/functions-of-operating-system/) — accessed 2026-11-03
- [Need and Functions of Operating Systems](https://www.geeksforgeeks.org/operating-systems/need-and-functions-of-operating-systems/) — accessed 2026-11-03
- [Components of Operating System](https://www.geeksforgeeks.org/operating-systems/components-of-operating-system/) — accessed 2026-11-03
- [History of Operating System](https://www.geeksforgeeks.org/operating-systems/evolution-of-operating-system/) — accessed 2026-11-03
- [Types of Operating Systems](https://www.geeksforgeeks.org/operating-systems/types-of-operating-systems/) — accessed 2026-11-03
- [MS-DOS Operating System](https://www.geeksforgeeks.org/operating-systems/ms-dos-operating-system/) — accessed 2026-11-03 (it calls MS-DOS "free"; MS-DOS was a commercial product, so that point is not used)
- [DOS Full Form](https://www.geeksforgeeks.org/operating-systems/dos-full-form/) — accessed 2026-11-03
- [Difference between DOS and Windows](https://www.geeksforgeeks.org/operating-systems/difference-between-dos-and-windows/) — accessed 2026-11-03
- [Interesting Facts About Windows](https://www.geeksforgeeks.org/operating-systems/interesting-facts-about-windows/) — accessed 2026-11-03 (it calls Windows 98 the last MS-DOS-based Windows; it was Windows Me — see Additional sources)
- [Dual Mode operations in OS](https://www.geeksforgeeks.org/operating-systems/dual-mode-operations-os/) — accessed 2026-11-03
- [I/O Channels and its types](https://www.geeksforgeeks.org/computer-organization-architecture/i-o-channels-and-its-types/) — accessed 2026-11-03
- [Memory Hierarchy Design and its Characteristics](https://www.geeksforgeeks.org/computer-organization-architecture/memory-hierarchy-design-and-its-characteristics/) — accessed 2026-11-03
- [Difference between Simultaneous and Hierarchical Access Memory Organisations](https://www.geeksforgeeks.org/difference-between-simultaneous-and-hierarchical-access-memory-organisations/) — accessed 2026-11-03
- [Hardwired and Micro-programmed Control Unit](https://www.geeksforgeeks.org/computer-organization-architecture/computer-organization-hardwired-vs-micro-programmed-control-unit/) — accessed 2026-11-03
- [Batch Processing Operating System](https://www.geeksforgeeks.org/operating-systems/batch-processing-operating-system/) — accessed 2026-11-08
- [Operating System Tutorial](https://www.geeksforgeeks.org/operating-systems/what-is-an-operating-system/) — accessed 2026-11-08
- [Spooling in Operating System](https://www.geeksforgeeks.org/operating-systems/what-exactly-spooling-is-all-about/) — accessed 2026-11-08
- [Difference between Spooling and Buffering](https://www.geeksforgeeks.org/operating-systems/difference-between-spooling-and-buffering/) — accessed 2026-11-08
- [Kernel in Operating System](https://www.geeksforgeeks.org/operating-systems/kernel-in-operating-system/) — accessed 2026-11-08
- [Shell in Operating System](https://www.geeksforgeeks.org/operating-systems/shell-in-operating-system/) — accessed 2026-11-08
- [Difference between Shell and Kernel](https://www.geeksforgeeks.org/operating-systems/difference-between-shell-and-kernel/) — accessed 2026-11-08
- [How to develop UI for an OS?](https://www.geeksforgeeks.org/operating-systems/how-to-develop-ui-for-an-os/) — accessed 2026-11-08

**TpointTech**

- [What is Operating System](https://www.tpointtech.com/what-is-operating-system) — accessed 2026-11-03
- [Functions of Operating System](https://www.tpointtech.com/functions-of-operation-system) — accessed 2026-11-03
- [Components of Operating System](https://www.tpointtech.com/components-of-operating-system) — accessed 2026-11-03
- [Properties of Operating System](https://www.tpointtech.com/properties-of-operating-system) — accessed 2026-11-03
- [History of Operating System](https://www.tpointtech.com/history-of-operating-system) — accessed 2026-11-03 (it says the first Windows was created in 1975; Windows 1.0 was released in 1985)
- [Types of Operating Systems](https://www.tpointtech.com/types-of-operating-systems) — accessed 2026-11-03
- [MS-DOS Operating System](https://www.tpointtech.com/ms-dos-operating-system) — accessed 2026-11-03
- [Names of All Windows OS Versions and History](https://www.tpointtech.com/names-of-all-windows-os-version-and-history) — accessed 2026-11-03
- [Dual Mode Operations in Operating System](https://www.tpointtech.com/dual-mode-operations-in-operating-system) — accessed 2026-11-03
- [Supervisor Mode in Operating System](https://www.tpointtech.com/supervisor-mode-in-operating-system) — accessed 2026-11-03
- [Memory Hierarchy in Computer Architecture](https://www.tpointtech.com/memory-hierarchy) — accessed 2026-11-03
- [Design of Control Unit](https://www.tpointtech.com/design-of-control-unit) — accessed 2026-11-03
- [Batch Operating System](https://www.tpointtech.com/batch-operating-system) — accessed 2026-11-08
- [Operating System Tutorial](https://www.tpointtech.com/operating-system) — accessed 2026-11-08
- [Views of Operating System](https://www.tpointtech.com/views-of-operating-system) — accessed 2026-11-08
- [Objectives of Operating Systems](https://www.tpointtech.com/objectives-of-operating-systems) — accessed 2026-11-08
- [Uses of Operating System](https://www.tpointtech.com/uses-of-operating-system) — accessed 2026-11-08
- [Spooling in Operating System](https://www.tpointtech.com/spooling-in-operating-system) — accessed 2026-11-08
- [What is Spooling in an Operating System](https://www.tpointtech.com/what-is-spooling-in-an-operating-system) — accessed 2026-11-08
- [Spooling vs Buffering](https://www.tpointtech.com/spooling-vs-buffering) — accessed 2026-11-08
- [Kernel in Operating System](https://www.tpointtech.com/kernel-in-operating-system) — accessed 2026-11-08
- [CUI vs GUI](https://www.tpointtech.com/cui-vs-gui) — accessed 2026-11-08

**Programiz**

- Programiz has no operating-system tutorial; no page was found for these subtopics (checked 2026-11-03).

**Additional sources** (used because the reference websites disagree or do not cover the point)

- William Stallings, *Operating Systems: Internals and Design Principles*, Chapter 2 — the three objectives convenience, efficiency and ability to evolve (not named by the reference websites)
- [GM-NAA I/O](https://en.wikipedia.org/wiki/GM-NAA_I/O) — Wikipedia (the first operating system, 1956) — accessed 2026-11-03
- [Unix](https://en.wikipedia.org/wiki/Unix) — Wikipedia (UNIX began at Bell Labs in 1969 after MULTICS; rewritten in C in 1973) — accessed 2026-11-03
- [Windows Me](https://en.wikipedia.org/wiki/Windows_Me) — Wikipedia (the last MS-DOS-based Windows) — accessed 2026-11-03
- [Fortran Monitor System](https://en.wikipedia.org/wiki/Fortran_Monitor_System) — Wikipedia (FMS ran on the IBM 709/7090/7094) — accessed 2026-11-08
- [Compatible Time-Sharing System](https://en.wikipedia.org/wiki/Compatible_Time-Sharing_System) — Wikipedia (first demonstrated at MIT in November 1961) — accessed 2026-11-08
- [Multics](https://en.wikipedia.org/wiki/Multics) — Wikipedia (Multiplexed Information and Computing Service; planning began in 1964) — accessed 2026-11-08
- [Windows 1.0](https://en.wikipedia.org/wiki/Windows_1.0) — Wikipedia (released on 20 November 1985) — accessed 2026-11-08
- [History of Linux](https://en.wikipedia.org/wiki/History_of_Linux) — Wikipedia (version 0.01 released on 17 September 1991) — accessed 2026-11-08
- [Android version history](https://en.wikipedia.org/wiki/Android_version_history) — Wikipedia (Android 1.0 released on 23 September 2008) — accessed 2026-11-08

Issues found on the reference websites (batch operating system) and how they were resolved:

1. GeeksforGeeks and TpointTech list "security issues" as a disadvantage of batch systems, saying they are less secure because they are not used for day-to-day tasks; no reason or evidence is given, so this point was not used.

Issues found on the reference websites (overview, goals, components, functions, characteristics and evolution) and how they were resolved:

1. TutorialsPoint (Evolution) says FMS ran on the IBM 704; it ran on the IBM 709/7090/7094 (Wikipedia, Fortran Monitor System), and the note follows that.
2. TutorialsPoint (Evolution) says the second generation had no operating system; GM-NAA I/O (1956) is regarded as the first OS (TutorialsPoint History, GeeksforGeeks, Wikipedia), so batch monitors are treated as early operating systems.
3. TutorialsPoint (History) calls MULTICS the "Multiplexed Operating and Computing System"; the correct name is Multiplexed Information and Computing Service (TpointTech, Wikipedia).
4. TutorialsPoint (Evolution) calls the Apple Lisa "the first commercial computer with a GUI"; this could not be confirmed, so the note says "one of the first".
5. TpointTech (History) says the first OS was "GMOS" in the early 1950s; the first OS was GM-NAA I/O, 1956 (GeeksforGeeks, TutorialsPoint, Wikipedia).
6. TpointTech (CUI vs GUI) swaps the advantages and disadvantages of the CUI and says the CUI is easy and the GUI difficult to use; TutorialsPoint's GUI vs CLI table (GUI easy, CLI difficult) is followed.
7. TpointTech (Spooling) says spooled data is kept in "volatile" memory, which contradicts its own later text; TutorialsPoint and GeeksforGeeks say the spool is usually on the hard disk, which the note follows.
8. TpointTech (Properties) lists "it increases the response time" as an advantage of multitasking; the intended meaning is a better (shorter) response time (TutorialsPoint: an immediate response), which the note uses.
9. TpointTech (Properties) gives "debugging is easy" as an advantage and "difficult to troubleshoot" as a disadvantage of a distributed environment, and lists "noise pollution" (interactivity) and "frequent program crashing" (real-time) as disadvantages without support; these unsupported points were not used.
