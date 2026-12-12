---
title: "408 · 操作系统 考点精讲与习题"
description: "408 考研操作系统考点精讲 + 例题精析全套笔记，含考纲详解、逐点深讲与可展开答案的习题。"
date: 2024-06-03
tags:
  - 408考研
  - 操作系统
categories:
  - 408考研
---

> 本篇为「408 冲 140 全程复习系统」拆分文章之一。知识点与习题均来自原复习系统，点击「显示答案与解析」可展开作答结果。数学公式需加载 KaTeX 后显示。


## 考纲详解

<section class="ksub" data-layer="base" data-s="os" id="know-os"><div><h1>操作系统 <span>35 分</span></h1><p>重状态与算法模拟：调度、PV、银行家、置换、地址转换、文件索引、磁盘调度。</p><p>基础详解：14 章 · 87 节 · 约 11.6 万字；点章标题可折叠。</p></div><section><h2><span>▾</span>一、操作系统基础</h2>
<p>本章建立操作系统的全局知识框架。复习时应先理解操作系统的目标、四大特征和运行环境，再掌握程序如何被装入、如何陷入内核，最后理解操作系统自身的组织结构与启动方式。后续进程调度、同步和死锁问题，本质上都是操作系统对处理器、内存和 I/O 资源进行抽象、隔离与调度的具体技术。</p>
<h3>第一节 操作系统的概念、目标与四大特征</h3>
<h4>1.1.1 操作系统的概念与主要目标</h4>
<p><strong>操作系统是控制和管理整个计算机软硬件资源、合理组织计算机工作流程、为用户和应用程序提供便捷接口的程序集合。</strong> 它既不是某一台具体硬件，也不是某个应用程序，而是一层<strong>系统软件</strong>。从层次上看，操作系统位于裸机之上、用户及应用程序之下，通过驱动程序、中断机制和系统调用把复杂的硬件差异隐藏起来。</p>
<p>操作系统的四个主要目标分别是：</p>
<ol>
<li><strong>方便性</strong>：让用户不必用机器语言直接操作硬件。例如，用户使用 <code>read</code> 时不需要了解磁盘扇区、磁头寻道和中断控制器。</li>
<li><strong>有效性</strong>：提高处理器、内存、设备和文件的利用率，减少空闲和浪费。</li>
<li><strong>可扩展性</strong>：能方便地增加新功能、支持新硬件，通常采用模块化、分层或微内核结构。</li>
<li><strong>开放性</strong>：遵循统一标准，使不同厂商的软硬件可以互相兼容。</li>
</ol>
<p><span>重点</span>操作系统提供的接口主要有三类：命令接口（联机命令、脱机作业控制语言）、程序接口（系统调用）和图形用户接口。程序接口是应用程序使用操作系统功能的基本途径，而不是普通函数调用。</p>
<p><span>补充</span>如果要求一句话概括操作系统的本质，可以说：<strong>操作系统把“一个物理资源”抽象成“多个进程可以安全共享的逻辑资源”，并决定谁在什么时候使用哪种资源。</strong></p>
<h4>1.1.2 四大特征：并发、共享、虚拟与异步</h4>
<div><table>
<thead>
<tr>
<th>特征</th>
<th>定义</th>
<th>直观例子</th>
<th>地位与关系</th>
</tr>
</thead>
<tbody>
<tr>
<td>并发</td>
<td>宏观上多个事件在同一时间段内发生</td>
<td>单核处理器交替运行浏览器、音乐和编辑器</td>
<td>是操作系统最重要的基本特征</td>
</tr>
<tr>
<td>共享</td>
<td>多个进程共同使用系统资源</td>
<td>多个进程分时打印、共享内存页</td>
<td>并发存在的前提和结果</td>
</tr>
<tr>
<td>虚拟</td>
<td>把一个物理实体变成多个逻辑对应物</td>
<td>虚拟内存、虚拟处理器</td>
<td>并发和共享的技术保障</td>
</tr>
<tr>
<td>异步</td>
<td>进程执行具有“走走停停”的不可预知性</td>
<td>进程因 I/O 阻塞后被重新调度</td>
<td>并发环境下执行结果的必要条件</td>
</tr>
</tbody>
</table></div>
<p><span>重点</span><strong>并发不等于并行</strong>。并发强调“同一时间段”，可以发生在单处理器交替执行的环境中；并行强调“同一时刻”，必须有多个处理机真正同时执行。单核系统可以并发，但不能在单进程意义上并行；多核系统既并发又并行。</p>
<p>并发与并行的辨析是高频选择题考点。例如，四核处理器上运行八个进程：宏观上八个进程并发，微观上最多四个进程并行。若题目只说“程序并发执行”，不能推出“必须多核”。</p>
<p><span>难点</span>共享分为两种方式：互斥共享和同时共享。打印机通常是互斥共享，因为两个进程同时向同一打印机发送字符会交错；内存可以被多个进程同时访问，但在同一地址写入时必须互斥。可见“同时访问”通常只是宏观效果，微观仍可能存在总线仲裁或缓存一致性控制。</p>
<p><span>易错</span></p>
<ol>
<li>把“并发”直接等同于“同时”。前者是时间段内的交替，后者是时刻上的重叠。</li>
<li>把四个特征视为彼此独立。实际上，没有并发通常不需要复杂的共享和虚拟，没有异步环境下的正确同步，并发程序就会因竞态产生错误。</li>
<li>认为“多核就一定并行执行八个进程”。八个进程在四核上仍要分时调度，进程数不等于并行度。</li>
</ol>
<p><span>考法</span>选择题常给出具体场景，要求判断体现哪种特征；综合题可能先给四个特征的定义，再让考生说明为何操作系统的设计要以并发为中心。答题时先定位时间维度，再判断资源关系：同一时间段交替是并发，同一时刻同时是并行，多个主体用同一资源是共享。</p>
<h4>1.1.3 操作系统的作用</h4>
<p>操作系统在用户与计算机之间起三个作用：</p>
<ul>
<li>作为<strong>用户与计算机硬件之间的接口</strong>；</li>
<li>作为<strong>计算机资源的管理者</strong>，管理处理器、存储器、设备和文件；</li>
<li>对硬件进行<strong>扩充和抽象</strong>，把低级硬件改造为功能更强、使用更方便的虚拟机。</li>
</ul>
<p>资源管理可细分为记录资源状态、决定资源分配策略、实施分配与回收、处理资源冲突。若题目问“操作系统为什么能提高效率”，应从处理器利用率、内存利用率、设备利用率和吞吐量四个角度回答。</p>
<h3>第二节 操作系统发展历程</h3>
<h4>1.2.1 手工操作阶段</h4>
<p>早期计算机没有操作系统，程序员通过纸带或卡片输入程序，由控制台开关启动。其缺点是：用户独占全机，处理器需要等待人工装卸和输入，资源利用率极低；所有任务串行，没有并发概念。</p>
<p>这一阶段的关键问题是 <strong>I/O 速度远慢于处理器</strong>。操作系统的后续演化，本质上都在减少人工干预、重叠 I/O 与计算、增加同时运行任务数。</p>
<h4>1.2.2 单道批处理系统</h4>
<p>操作员把若干作业组成一批输入磁带，监控程序依次装入并运行。其主要优点是减少人工连接时间，但内存中始终只有一道用户程序：当该程序等待 I/O 时，处理器无事可做，因此仍属于<strong>串行处理</strong>。</p>
<p><span>重点</span>单道批处理的特征是：自动性、顺序性、单道性。它引入监督程序和作业控制语言，但还不能充分利用处理器与 I/O 并行性。</p>
<h4>1.2.3 多道批处理系统</h4>
<p>多道批处理允许把多道程序同时装入内存，一道程序等待 I/O 时，操作系统切换到另一道程序使用处理器。这样可使处理器和 I/O 设备并行工作，提高资源利用率和吞吐量。</p>
<p><span>重点</span>多道程序设计的实现需要：中断机制、设备控制器与通道、作业调度、内存管理、进程同步和死锁处理。由此产生的主要问题是：作业平均周转时间变长、缺少人机交互、需要复杂的调度与保护机制。</p>
<div><table>
<thead>
<tr>
<th>比较项</th>
<th>单道批处理</th>
<th>多道批处理</th>
</tr>
</thead>
<tbody>
<tr>
<td>内存中的程序数</td>
<td>1</td>
<td>多道</td>
</tr>
<tr>
<td>处理器利用率</td>
<td>低</td>
<td>高</td>
</tr>
<tr>
<td>是否支持 I/O 与计算并行</td>
<td>否</td>
<td>是</td>
</tr>
<tr>
<td>用户交互</td>
<td>无</td>
<td>无或很弱</td>
</tr>
<tr>
<td>周转时间</td>
<td>较短但利用率低</td>
<td>平均较长但吞吐量高</td>
</tr>
</tbody>
</table></div>
<h4>1.2.4 分时操作系统</h4>
<p>分时系统允许多个用户通过终端同时联机使用一台计算机。系统把处理器时间划分为时间片，轮流为每个作业服务。其核心特征是：多路性、独立性、及时性和交互性。</p>
<p><span>重点</span>分时与多道批处理的主要区别是目标不同：前者追求响应时间和交互性，后者追求吞吐量和资源利用率。分时系统通常也采用多道程序设计，因此两者不是完全对立。</p>
<h4>1.2.5 实时操作系统</h4>
<p>实时系统对外部事件的响应必须在规定时间内完成。硬实时任务错过截止时间会造成系统失效，如导弹控制；软实时允许偶尔错过，如多媒体播放。</p>
<p><span>难点</span>“实时”不等于“快”，而是强调<strong>可预测性和确定性</strong>。即使普通桌面系统处理得很快，只要不能保证最坏情况下的响应时间，也不是硬实时系统。</p>
<h4>1.2.6 网络操作系统与分布式操作系统</h4>
<p>网络操作系统管理网络通信和共享资源，各结点保留本地操作系统，用户可明确知道资源位于哪台主机。分布式操作系统则把多台计算机资源整合为一个整体，资源分配对用户透明，可以协同完成任务。</p>
<p><span>易错</span>“网络”主要解决互联和通信，“分布式”强调全局统一调度和透明性。集群系统通常属于网络操作系统的一种高级形式，但若资源调度对用户完全透明，也可归入分布式范畴。</p>
<h4>1.2.7 其他现代系统形态</h4>
<p>个人计算机操作系统强调友好界面和通用性；嵌入式操作系统强调资源受限、实时性和可裁剪；智能卡操作系统则体积最小。复习时应能按“目标—特征—典型应用”对应记忆，而不是只背名词。</p>
<p><span>考法</span>综合题可能要求比较两类系统，建议使用四栏表：资源利用率、响应时间、交互性、可靠性。例如比较批处理与分时：前者吞吐高、交互差；后者响应快、可交互，但需频繁切换和时钟中断。</p>
<h3>第三节 程序运行环境</h3>
<h4>1.3.1 处理器运行模式：内核态与用户态</h4>
<p>处理器至少支持两种执行模式。用户态又称目态，只能执行非特权指令、访问受限内存；内核态又称管态或核心态，可执行全部指令并访问所有资源。</p>
<p><span>重点</span>特权指令包括 I/O 指令、中断屏蔽、停机、修改页表基址、设置时钟、清内存等。若用户程序直接执行这些指令，可能造成整个系统崩溃，因此必须由硬件拦截。</p>
<p>状态转换存在不对称性：</p>
<ul>
<li><strong>用户态 → 内核态</strong>：只能通过中断、异常或系统调用等受控入口；</li>
<li><strong>内核态 → 用户态</strong>：由操作系统主动执行加载程序状态字或返回指令完成。</li>
</ul>
<p><span>易错</span>不能说“系统调用只能从用户态进入内核态”，因为系统调用本身就是发生该转换的典型方式；但也不能说“任何内核态都来自系统调用”，时钟中断、缺页异常、 I/O 完成同样会进入内核。</p>
<p><span>考法</span>选择题常问某指令能否在用户态执行。判断标准是：是否会危害系统安全或影响其他进程。例如读当前时间通常可以；直接写磁盘控制寄存器则不行。</p>
<h4>1.3.2 中断、异常与系统调用</h4>
<p>中断、异常和系统调用是用户程序进入操作系统内核的三种主要触发方式。</p>
<div><table>
<thead>
<tr>
<th>类型</th>
<th>来源</th>
<th>是否同步</th>
<th>典型例子</th>
<th>处理方式</th>
</tr>
</thead>
<tbody>
<tr>
<td>中断</td>
<td>外部硬件</td>
<td>异步</td>
<td>时钟、键盘、网卡</td>
<td>中断向量查表进入处理程序</td>
</tr>
<tr>
<td>异常</td>
<td>当前指令执行</td>
<td>同步</td>
<td>非法指令、缺页、除零</td>
<td>终止或修复后重新执行</td>
</tr>
<tr>
<td>系统调用</td>
<td>应用程序主动请求</td>
<td>同步</td>
<td><code>read</code>、<code>fork</code></td>
<td>执行陷入指令陷入内核</td>
</tr>
</tbody>
</table></div>
<p><span>重点</span>中断是异步的，与当前指令无必然联系；异常是同步的，由正在执行的指令直接引起；系统调用也称访管指令或陷入指令，是用户请求操作系统服务的受控入口。</p>
<h5>中断分类与处理全过程</h5>
<p>外部中断分为可屏蔽中断和不可屏蔽中断；异常可分为故障、自陷和终止。故障通常可恢复，例如缺页后调入页面再重新执行原指令；终止通常不可恢复，例如硬件错误。</p>
<p>中断处理全过程如下：</p>
<ol>
<li>设备发出中断请求；</li>
<li>中断控制器对多个请求进行仲裁和编号；</li>
<li>处理器在当前指令执行结束后响应中断；</li>
<li>硬件保存程序计数器、程序状态字等信息；</li>
<li>根据中断向量号从<strong>中断向量表</strong>取得处理程序入口；</li>
<li>执行保存现场、处理中断、恢复现场和中断返回。</li>
</ol>
<p><span>重点</span>中断向量是中断类型号与中断处理程序入口地址之间的映射，中断向量表集中存放这些向量。向量式中断可以减少查找处理程序的时间。</p>
<p><span>易错</span>不要混淆“中断向量号”和“中断向量”。前者是索引，后者通常指入口地址或包含入口的表项。</p>
<h5>系统调用的执行流程</h5>
<p>系统调用不是普通库函数，而是用户态切换到内核态的受控过程：</p>
<ol>
<li>用户程序把系统调用号和参数放入指定寄存器或栈；</li>
<li>执行陷入指令，如 <code>int 0x80</code> 或 <code>syscall</code>；</li>
<li>硬件切换到内核栈，保存返回地址和状态；</li>
<li>根据系统调用号进入统一入口，再分派到具体服务例程；</li>
<li>内核完成权限检查、参数复制和资源操作；</li>
<li>设置返回码，执行返回指令切换回用户态；</li>
<li>用户程序检查返回值或错误码。</li>
</ol>
<p><span>重点</span>系统调用需经历模式切换、参数检查、地址空间复制和内核执行；库函数可能完全在用户态完成，也可能封装一次系统调用。例如 <code>printf</code> 在缓冲填满或刷新时才会真正调用 <code>write</code>。</p>
<p><span>难点</span>普通过程调用只改变用户栈和指令流；系统调用还会改变处理器特权级、栈和地址空间保护状态。模式切换不一定发生进程上下文切换，但进程切换前通常先经历模式切换。</p>
<p><span>考法</span>综合题常问“执行系统调用时是否发生进程切换”。答案是：不一定。若调用期间未阻塞，处理完即返回原进程；若等待 I/O，才可能被调度走。判断依据是进程状态是否由运行变为阻塞。</p>
<h4>1.3.3 程序装入与链接</h4>
<p>程序从源代码到内存运行，通常经过预处理、编译、汇编、链接和装入。链接解决外部符号引用，装入决定程序在物理内存中的位置。</p>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>链接时机</th>
<th>特点</th>
</tr>
</thead>
<tbody>
<tr>
<td>静态链接</td>
<td>运行前</td>
<td>把所有目标模块和库合并，文件较大、更新困难</td>
</tr>
<tr>
<td>装入时动态链接</td>
<td>装入内存时</td>
<td>模块分别装入，减少内存浪费</td>
</tr>
<tr>
<td>运行时动态链接</td>
<td>执行时</td>
<td>首次调用才链接，节省内存、便于更新</td>
</tr>
</tbody>
</table></div>
<p>装入方式分为绝对装入、可重定位装入和动态运行时装入：</p>
<ul>
<li><strong>绝对装入</strong>在编译时确定物理地址，只能装入固定位置；</li>
<li><strong>可重定位装入</strong>在装入时按内存起始地址加上逻辑地址，完成静态重定位；</li>
<li><strong>动态运行时装入</strong>使用重定位寄存器，执行时由硬件把逻辑地址转换为物理地址，程序可在内存中移动。</li>
</ul>
<p><span>重点</span><strong>重定位就是把逻辑地址转换为内存物理地址的过程。</strong> 静态重定位在装入时一次性完成，程序运行后不能移动；动态重定位由基址寄存器支持，可实现内存紧缩和进程迁移。</p>
<p><span>易错</span>逻辑地址、虚拟地址和相对地址经常被混用。分段分页环境下，逻辑地址先经分段和分页转换为物理地址；逻辑地址属于进程地址空间，物理地址指向实际存储单元。</p>
<h4>1.3.4 运行时内存映像</h4>
<p>进程在内存中的典型布局自低地址到高地址为：</p>
<ol>
<li>代码段：存放程序指令，通常只读可执行；</li>
<li>已初始化数据段；</li>
<li>未初始化数据段；</li>
<li>堆：向高地址增长，用于动态分配；</li>
<li>共享库区域；</li>
<li>用户栈：向低地址增长，保存返回地址、参数和局部变量；</li>
<li>命令行参数和环境变量。</li>
</ol>
<p><span>重点</span>堆由程序员或运行时显式申请释放，可能产生碎片和泄漏；栈由编译器自动管理，空间通常有限。堆向高地址增长、栈向低地址增长是常见布局，但具体细节依赖体系结构。</p>
<p><span>考法</span>选择题可能给出地址变化，要求判断访问了哪个区域；综合题常要求解释变量位于栈还是堆、多线程下哪些区域共享。</p>
<h3>第四节 操作系统的组织结构</h3>
<h4>1.4.1 分层与模块化结构</h4>
<p>分层结构按单向调用关系把操作系统划分为若干层次，每层只使用低层服务，易于保证正确性和调试。其缺点是层间调用固定，效率较低。模块化结构把内核分成独立模块，通过接口调用，可动态加载，但模块间依赖可能复杂。</p>
<h4>1.4.2 宏内核、微内核与外核</h4>
<p><span>重点</span>宏内核把进程管理、内存管理、文件系统和设备驱动集中在内核态，性能高但耦合严重；微内核只保留最基础的服务，如地址空间、线程、进程间通信和权限，其他服务移到用户态，可靠性高、可扩展，但频繁的用户态—内核态切换带来性能开销。</p>
<div><table>
<thead>
<tr>
<th>结构</th>
<th>内核包含内容</th>
<th>优点</th>
<th>缺点</th>
</tr>
</thead>
<tbody>
<tr>
<td>宏内核</td>
<td>几乎全部服务</td>
<td>调用快、设计简单</td>
<td>易崩溃、难维护</td>
</tr>
<tr>
<td>微内核</td>
<td>最小核心服务</td>
<td>安全、可扩展、易验证</td>
<td>通信开销大</td>
</tr>
<tr>
<td>外核</td>
<td>资源保护与复用</td>
<td>为虚拟机提供高效硬件接口</td>
<td>高层资源管理较复杂</td>
</tr>
</tbody>
</table></div>
<p><span>补充</span>外核将资源保护与复用分离，负责将硬件资源安全地分配给不同虚拟机，应用库在“保护域”中直接管理资源，适合虚拟化环境。</p>
<h4>1.4.3 虚拟机</h4>
<p>虚拟机分为两类：第一类虚拟机管理器直接运行在硬件之上，能够调度物理资源并为客户机提供完整虚拟指令集；第二类虚拟机管理器作为宿主操作系统上的应用程序运行。</p>
<p><span>难点</span>第一类虚拟机更接近硬件，通常性能更高；第二类虚拟机依赖宿主操作系统管理设备，部署方便。判断标准不是“有没有操作系统”，而是虚拟机监视器与硬件的位置关系。</p>
<h4>1.4.4 操作系统引导过程</h4>
<ol>
<li>处理器上电后从固定地址执行 BIOS/UEFI；</li>
<li>硬件自检，识别启动设备；</li>
<li>从磁盘主引导记录加载引导程序；</li>
<li>引导程序加载操作系统内核；</li>
<li>内核初始化硬件、数据结构和根文件系统；</li>
<li>创建第一个用户进程，如 <code>init</code>，进入用户态。</li>
</ol>
<p><span>易错</span>引导程序不等于操作系统内核。引导程序只是把更大的内核程序装入内存，再交出控制权；操作系统启动后才开始调度进程和管理资源。</p>
<p><span>考法</span>综合题可能要求按时间顺序写出引导步骤，并说明哪一步发生模式切换。开机最初通常在实模式或特权模式运行，内核完成初始化后才创建用户进程。</p>
<h3>第五节 本章综合例题</h3>
<p><strong>例 1：模式转换辨析。</strong> 某进程执行系统调用 <code>read</code> 后被阻塞，等待键盘输入。问发生了哪些状态变化？</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>处理器状态</th>
<th>进程状态</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>执行 <code>read</code> 前</td>
<td>用户态</td>
<td>运行</td>
<td>应用程序使用库函数</td>
</tr>
<tr>
<td>执行陷入指令</td>
<td>进入内核态</td>
<td>运行</td>
<td>发生模式切换，未换进程</td>
</tr>
<tr>
<td>内核检查并启动 I/O</td>
<td>内核态</td>
<td>运行</td>
<td>配置设备并等待</td>
</tr>
<tr>
<td>无数据可读</td>
<td>内核态</td>
<td>阻塞</td>
<td>进程加入等待队列</td>
</tr>
<tr>
<td>调度另一进程</td>
<td>内核态</td>
<td>就绪</td>
<td>原进程离开处理器</td>
</tr>
<tr>
<td>键盘输入到达</td>
<td>中断进入内核</td>
<td>就绪</td>
<td>唤醒原进程</td>
</tr>
</tbody>
</table></div>
<p>答案要点：系统调用必然发生模式切换；是否发生进程切换，取决于原进程是否阻塞。</p>
<p><strong>例 2：重定位判断。</strong> 某程序编译后逻辑地址范围为 0～2047，装入内存时起始地址为 5000。若使用静态重定位，逻辑地址 300 对应什么物理地址？</p>
<p>物理地址为 $5000+300=5300$。若程序运行中地址 5000 处被占用，采用静态重定位不能把程序移到别处；只有动态重定位才能在保持逻辑地址不变的前提下修改基址。</p>
<p><span>易错</span>静态重定位后的程序看起来“已经使用物理地址”，但装入后不能再自由移动。重定位基址改变不等于程序逻辑地址改变。</p>
</section><section><h2><span>▾</span>二、进程与线程</h2>
<p>本章从进程抽象开始，依次掌握状态转换、控制原语、线程模型、上下文切换和处理器调度。解题时应先明确研究对象是进程还是线程，再区分“进程状态”“处理器状态”“中断响应”三个层次。</p>
<h3>第一节 进程概念、状态与控制</h3>
<h4>2.1.1 进程的概念与程序—进程关系</h4>
<p><span>重点</span>进程是<strong>程序的一次执行过程</strong>，是系统进行资源分配和调度的基本单位。程序是静态的指令集合，进程是动态的执行实体；一个程序可对应多个进程，如多个终端同时运行同一个编辑器。</p>
<p>进程由程序段、数据段和进程控制块组成，通常称为进程映像。程序可以永久保存，进程具有生命周期；程序不占用处理器，进程占有资源和执行现场。</p>
<p><span>易错</span>程序调入内存不等于产生进程。只有被操作系统加载、建立 PCB、获得必要资源后，程序才成为进程。只读程序代码可以在多个进程间共享，但每个进程仍拥有独立的数据和 PCB。</p>
<h4>2.1.2 进程控制块 PCB</h4>
<p>PCB 是操作系统感知和控制进程存在的唯一实体，通常包含：</p>
<div><table>
<thead>
<tr>
<th>类别</th>
<th>具体字段</th>
<th>作用</th>
</tr>
</thead>
<tbody>
<tr>
<td>进程标识</td>
<td>PID、父进程 ID、用户 ID</td>
<td>唯一标识及权限归属</td>
</tr>
<tr>
<td>处理器状态</td>
<td>通用寄存器、PC、PSW</td>
<td>保存和恢复运行现场</td>
</tr>
<tr>
<td>进程调度</td>
<td>状态、优先级、时间片、队列指针</td>
<td>决定调度顺序和位置</td>
</tr>
<tr>
<td>内存管理</td>
<td>页表基址、段表、代码/数据起始</td>
<td>地址转换和资源回收</td>
</tr>
<tr>
<td>资源管理</td>
<td>打开文件表、信号量、消息队列</td>
<td>释放文件和设备</td>
</tr>
<tr>
<td>记账信息</td>
<td>CPU 时间、截止时间、退出码</td>
<td>调度与统计</td>
</tr>
<tr>
<td>同步与通信</td>
<td>信号量、锁、消息缓冲区</td>
<td>进程间协作</td>
</tr>
</tbody>
</table></div>
<p><span>重点</span>进程切换时真正保存和恢复的是 PCB 中的处理器现场。不同进程可以共享同一程序代码，但不能共享同一个 PCB。</p>
<h4>2.1.3 进程状态模型</h4>
<p>三态模型包括就绪、运行和阻塞。五态模型增加新建和终止；七态模型进一步区分就绪挂起和阻塞挂起。挂起状态意味着进程映像被换出到外存。</p>
<div><table>
<thead>
<tr>
<th>转换</th>
<th>是否合法</th>
<th>触发原因</th>
</tr>
</thead>
<tbody>
<tr>
<td>新建→就绪</td>
<td>是</td>
<td>初始化完成，资源足够</td>
</tr>
<tr>
<td>就绪→运行</td>
<td>是</td>
<td>调度程序选中</td>
</tr>
<tr>
<td>运行→就绪</td>
<td>是</td>
<td>时间片到或被抢占</td>
</tr>
<tr>
<td>运行→阻塞</td>
<td>是</td>
<td>等待 I/O、信号量或消息</td>
</tr>
<tr>
<td>阻塞→就绪</td>
<td>是</td>
<td>等待事件发生</td>
</tr>
<tr>
<td>阻塞→运行</td>
<td>否</td>
<td>即使处理器空闲也需先就绪</td>
</tr>
<tr>
<td>就绪→阻塞</td>
<td>否</td>
<td>未运行时没有执行事件</td>
</tr>
<tr>
<td>运行→终止</td>
<td>是</td>
<td>正常退出或异常结束</td>
</tr>
</tbody>
</table></div>
<p><span>重点</span>“阻塞→运行”和“就绪→阻塞”都不合法。阻塞进程必须先回到就绪队列；就绪进程没有执行，不能自行等待某事件。</p>
<p><strong>场景判断例题。</strong> 某进程正在执行，磁盘读请求发出后，它立即变为阻塞态。该说法正确吗？</p>
<p>正确。进程主动请求 I/O 后，若数据未准备好，通常由运行转为阻塞，并释放处理器。若 I/O 请求采用异步方式，进程可继续执行；但在传统五态模型中，同步 I/O 会阻塞当前进程。</p>
<h4>2.1.4 进程控制原语</h4>
<p>进程控制通过不可中断的原语完成，包括创建、终止、阻塞、唤醒、挂起和激活。</p>
<pre class="code"><span>C</span><code><span>// 简化的进程创建逻辑</span>
pid_t pid = allocate_pid();
PCB *p = allocate_pcb();
p-&gt;pid = pid;
p-&gt;parent = current-&gt;pid;
copy_context(p, current);        <span>// 复制或初始化现场</span>
p-&gt;mm = copy_address_space();    <span>// 创建或共享地址空间</span>
p-&gt;state = READY;
insert_ready_queue(p);
<span>return</span> pid;</code></pre>
<p><span>重点</span>原语在核心态执行，执行期间不可被中断，因此状态变化具有原子性。创建进程时通常需要复制父进程资源，建立 PCB，分配地址空间，并把新进程置为就绪。</p>
<p><span>易错</span>“唤醒”不是让进程立即运行。唤醒只是把阻塞进程改为就绪，放入就绪队列，是否运行取决于调度策略。</p>
<h3>第二节 进程通信</h3>
<h4>2.2.1 共享存储</h4>
<p>进程通过映射同一块共享内存进行通信，速度最快，但必须配合互斥机制。操作系统只负责建立共享区域，不自动保证数据一致性。</p>
<h4>2.2.2 消息传递</h4>
<p>消息传递通过发送和接收原语完成，可分为直接通信和间接通信。直接通信明确指定对方进程；间接通信通过信箱或端口。它适用于分布式系统，但存在数据复制开销。</p>
<h4>2.2.3 管道</h4>
<p>管道是连接两个进程的文件型通信机制，数据按先进先出顺序流动。匿名管道用于父子进程，命名管道可用于无亲缘关系进程。管道通常有固定容量，写满或读空时可能导致阻塞。</p>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>是否需要内核中转</th>
<th>速度</th>
<th>同步责任</th>
<th>典型应用</th>
</tr>
</thead>
<tbody>
<tr>
<td>共享存储</td>
<td>通常否</td>
<td>快</td>
<td>进程自行互斥</td>
<td>大数据共享</td>
</tr>
<tr>
<td>消息传递</td>
<td>是</td>
<td>中</td>
<td>原语内部处理</td>
<td>分布式通信</td>
</tr>
<tr>
<td>管道</td>
<td>是</td>
<td>中</td>
<td>内核缓冲区控制</td>
<td>Shell 命令链</td>
</tr>
</tbody>
</table></div>
<p><span>易错</span>管道可以实现双向通信，但匿名管道通常只支持半双工，即一端读、另一端写。消息队列不是直接共享变量，而是通过内核缓冲区传递。</p>
<p><span>考法</span>综合题常给出多个进程共享变量和临界区，要求选择通信方式。若需要高频传输大量数据且已有同步机制，选共享存储；若要求解耦和可靠传递，选消息传递。</p>
<h3>第三节 线程概念、实现与多线程模型</h3>
<h4>2.3.1 线程是调度的基本单位</h4>
<p>线程是进程内的一个执行流，是处理器调度的基本单位。同一进程内的线程共享地址空间和资源，但拥有独立的程序计数器和栈。</p>
<p><span>重点</span>引入线程后，资源分配的基本单位仍是进程，调度的基本单位变成线程。多线程程序可减少并发时的创建和切换开销，也便于利用多核。</p>
<h4>2.3.2 进程与线程对比</h4>
<div><table>
<thead>
<tr>
<th>比较项</th>
<th>进程</th>
<th>线程</th>
</tr>
</thead>
<tbody>
<tr>
<td>资源拥有</td>
<td>独立地址空间和资源</td>
<td>共享所属进程资源</td>
</tr>
<tr>
<td>调度单位</td>
<td>可调度</td>
<td>是基本调度单位</td>
</tr>
<tr>
<td>切换开销</td>
<td>大</td>
<td>小</td>
</tr>
<tr>
<td>并发性</td>
<td>进程间可并发</td>
<td>线程间也可并发</td>
</tr>
<tr>
<td>独立性</td>
<td>强</td>
<td>较弱，一个线程崩溃可能影响进程</td>
</tr>
<tr>
<td>通信</td>
<td>需要 IPC</td>
<td>可直接读写共享数据</td>
</tr>
<tr>
<td>表项</td>
<td>PCB</td>
<td>TCB</td>
</tr>
</tbody>
</table></div>
<h4>2.3.3 用户级线程与内核级线程</h4>
<p>用户级线程由用户态线程库管理，切换不需要进入内核，开销小，但一个线程执行系统调用阻塞时会阻塞整个进程。内核级线程由操作系统管理，可真正并行，但线程创建和切换需要内核介入。</p>
<p><span>重点</span>轻量级进程是内核支持的用户线程实体，通常作为用户线程与内核线程的映射层。</p>
<div><table>
<thead>
<tr>
<th>模型</th>
<th>映射关系</th>
<th>优点</th>
<th>缺点</th>
</tr>
</thead>
<tbody>
<tr>
<td>多对一</td>
<td>多个用户线程对应一个内核线程</td>
<td>切换快</td>
<td>无法利用多核，一个阻塞全阻塞</td>
</tr>
<tr>
<td>一对一</td>
<td>每个用户线程对应一个内核线程</td>
<td>可并行</td>
<td>开销大，内核表项多</td>
</tr>
<tr>
<td>多对多</td>
<td>多个用户线程映射到多个内核线程</td>
<td>兼顾效率和并行</td>
<td>调度复杂</td>
</tr>
</tbody>
</table></div>
<p><span>易错</span>用户级线程可以并发，但未必能并行。若只有一个内核线程，即使有多个用户级线程，也不能在多核上真正同时执行。</p>
<h4>2.3.4 线程共享与独占资源</h4>
<p>同一进程中的线程共享代码段、数据段、堆、打开文件、信号处理器、全局变量和地址空间；每个线程通常独占程序计数器、寄存器集合、栈和线程局部存储。</p>
<p><span>考法</span>选择题常给出资源清单，要求判断“属于线程独有”的项目。栈、寄存器、线程 ID 和线程局部变量通常独享；文件描述符表通常共享。</p>
<h3>第四节 上下文切换与模式切换</h3>
<h4>2.4.1 上下文切换保存了什么</h4>
<p>上下文切换是指处理器从一个线程或进程切换到另一个执行体。需要保存和恢复的通常包括：通用寄存器、程序计数器、程序状态字、栈指针、地址空间基址和浮点状态。</p>
<p><span>重点</span>上下文切换会导致高速缓存、 TLB 和流水线失效，因此切换越频繁，有效计算时间比例越低。切换前必然发生模式切换，但模式切换不一定伴随进程切换。</p>
<h4>2.4.2 与模式切换的区别</h4>
<div><table>
<thead>
<tr>
<th>项目</th>
<th>模式切换</th>
<th>上下文切换</th>
</tr>
</thead>
<tbody>
<tr>
<td>特权级变化</td>
<td>有</td>
<td>通常有</td>
</tr>
<tr>
<td>是否换执行体</td>
<td>不一定</td>
<td>是</td>
</tr>
<tr>
<td>是否保存完整现场</td>
<td>不一定</td>
<td>是</td>
</tr>
<tr>
<td>典型触发</td>
<td>系统调用、中断</td>
<td>时间片到、阻塞、抢占</td>
</tr>
</tbody>
</table></div>
<p><span>易错</span>“中断必然引起进程切换”是错误的。只有中断处理导致更高优先级线程可运行，或当前线程阻塞时，才会发生重新调度。</p>
<p><span>考法</span>综合题可能要求估算上下文切换开销。若每次切换耗时 $t$，时间片为 $q$，则切换开销占比近似为 $\frac{t}{q+t}$。这说明时间片过小会显著降低处理器有效利用率。</p>
<h3>第五节 处理器调度的层次与时机</h3>
<h4>2.5.1 三级调度</h4>
<ol>
<li><strong>高级调度</strong>：又称作业调度，决定哪些作业进入内存，控制并发度；</li>
<li><strong>中级调度</strong>：又称内存调度，决定进程是否换入换出，缓解内存压力；</li>
<li><strong>低级调度</strong>：又称进程或线程调度，决定哪个就绪线程使用处理器。</li>
</ol>
<p><span>重点</span>低级调度频率最高，直接影响响应时间和周转时间；高级调度频率低，通常在批处理系统中明显；分时系统可能没有高级调度。</p>
<h4>2.5.2 调度时机与抢占</h4>
<p>需要调度的情况包括：当前线程主动阻塞、时间片用完、优先级更高的线程变为就绪。支持抢占的系统中，高优先级线程就绪可以立即取代低优先级线程；非抢占系统必须等待当前线程主动放弃处理器。</p>
<p><span>难点</span>抢占不意味着任何时刻都能切换。操作系统通常等待当前内核临界区完成，或使用可抢占内核。题目若说“中断到来立即切换进程”，应判断当前是否正在执行，以及调度条件是否真正成立。</p>
<h3>第六节 调度评价指标与公式</h3>
<p>设作业 $i$ 提交时间为 $s_i$，开始时间为 $b_i$，完成时间为 $c_i$，运行时间为 $p_i$。</p>
<div><table>
<thead>
<tr>
<th>指标</th>
<th>公式</th>
<th>含义</th>
</tr>
</thead>
<tbody>
<tr>
<td>周转时间</td>
<td>$T_i=c_i-s_i$</td>
<td>提交到完成的时间</td>
</tr>
<tr>
<td>带权周转时间</td>
<td>$W_i=\dfrac{T_i}{p_i}$</td>
<td>周转时间与服务时间之比</td>
</tr>
<tr>
<td>等待时间</td>
<td>$w_i=T_i-p_i$</td>
<td>未占用处理器的时间</td>
</tr>
<tr>
<td>响应时间</td>
<td>首次响应时刻减提交时刻</td>
<td>交互系统关注指标</td>
</tr>
<tr>
<td>CPU 利用率</td>
<td>忙碌时间÷总时间</td>
<td>资源使用程度</td>
</tr>
<tr>
<td>吞吐量</td>
<td>完成进程数÷总时间</td>
<td>单位时间工作量</td>
</tr>
</tbody>
</table></div>
<p><span>重点</span>平均周转时间、平均带权周转时间和平均等待时间是调度算法比较的核心。带权周转时间越接近 1，表示等待越少。</p>
<p><strong>例 1：</strong> 三个进程同时到达，服务时间分别为 3、6、9。分别计算 FCFS 和 SJF 的平均周转时间。</p>
<p>FCFS 完成时刻为 3、9、18，周转时间为 3、9、18，平均为 $30\div3=10$。SJF 顺序为 3、6、9，完成时刻为 3、9、18，但按服务时间排序后完成时刻为 3、9、18；周转时间仍为 3、9、18，平均仍为 10。此题同时到达时 FCFS 与 SJF 结果相同，不能据此得出 SJF 一定更优。</p>
<p><strong>例 2：</strong> 三个进程到达时间和服务时间为：P1(0, 5)、P2(1, 3)、P3(2, 8)。采用抢占式 SJF。</p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>就绪队列</th>
<th>选择</th>
<th>运行区间</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>P1</td>
<td>P1</td>
<td>0～1</td>
</tr>
<tr>
<td>1</td>
<td>P1、P2</td>
<td>P2</td>
<td>1～4</td>
</tr>
<tr>
<td>4</td>
<td>P1、P3</td>
<td>P1</td>
<td>4～5</td>
</tr>
<tr>
<td>5</td>
<td>P3</td>
<td>P3</td>
<td>5～13</td>
</tr>
</tbody>
</table></div>
<p>完成时刻为 P1=5、P2=4、P3=13。周转时间为 5、3、11，平均为 $19\div3\approx6.33$。</p>
<p><span>易错</span>等待时间不是“开始时间减到达时间”的简单固定值。若进程多次被抢占，应把各就绪等待段相加。</p>
<h3>第七节 七大调度算法与完整手算</h3>
<h4>2.7.1 先来先服务 FCFS</h4>
<p>FCFS 按到达顺序调度，属于非抢占算法。实现简单、公平，但平均等待时间受长作业影响，可能产生护航效应。</p>
<pre class="code"><span>C</span><code><span>// 就绪队列按到达时间排序</span>
<span>while</span> (!ready_queue.empty()) {
    Process *p = ready_queue.front();
    ready_queue.pop();
    run_to_completion(p);
}</code></pre>
<p><strong>例题 1：</strong> P1、P2、P3 同时到达，服务时间分别为 24、3、3。</p>
<div><table>
<thead>
<tr>
<th>进程</th>
<th>到达</th>
<th>服务</th>
<th>开始</th>
<th>完成</th>
<th>周转</th>
<th>带权周转</th>
</tr>
</thead>
<tbody>
<tr>
<td>P1</td>
<td>0</td>
<td>24</td>
<td>0</td>
<td>24</td>
<td>24</td>
<td>1.00</td>
</tr>
<tr>
<td>P2</td>
<td>0</td>
<td>3</td>
<td>24</td>
<td>27</td>
<td>27</td>
<td>9.00</td>
</tr>
<tr>
<td>P3</td>
<td>0</td>
<td>3</td>
<td>27</td>
<td>30</td>
<td>30</td>
<td>10.00</td>
</tr>
</tbody>
</table></div>
<p>平均等待时间为 $(0+24+27)\div3=17$，平均带权周转时间为 $6.67$。短进程被迫等待长进程，说明 FCFS 不利于短任务。</p>
<p><strong>例题 2：</strong> P1(0, 5)、P2(1, 10)、P3(4, 3)。</p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>事件</th>
<th>当前进程</th>
<th>剩余</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>P1 到达</td>
<td>P1</td>
<td>5</td>
</tr>
<tr>
<td>1</td>
<td>P2 到达</td>
<td>P1</td>
<td>4</td>
</tr>
<tr>
<td>4</td>
<td>P3 到达</td>
<td>P1</td>
<td>1</td>
</tr>
<tr>
<td>5</td>
<td>P1 完成</td>
<td>P2</td>
<td>10</td>
</tr>
<tr>
<td>15</td>
<td>P2 完成</td>
<td>P3</td>
<td>3</td>
</tr>
<tr>
<td>18</td>
<td>P3 完成</td>
<td>无</td>
<td>0</td>
</tr>
</tbody>
</table></div>
<p>完成时刻为 5、15、18。周转时间为 5、14、14，平均等待时间为 $(0+4+11)\div3=5$。</p>
<p><span>考法</span>FCFS 的手算不需要抢占判断，但必须按到达顺序而非服务时间排序。得分点是先画完成时刻，再用公式而不是凭空估计。</p>
<h4>2.7.2 短作业优先 SJF</h4>
<p>SJF 选择估计运行时间最短的作业。非抢占 SJF 在当前进程完成时选择，抢占式 SJF 又称 SRTN。</p>
<p><strong>例题 1：</strong> 到达与服务时间为 P1(0, 7)、P2(2, 4)、P3(4, 1)、P4(5, 4)。</p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>就绪队列</th>
<th>选择</th>
<th>区间</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>P1</td>
<td>P1</td>
<td>0～2</td>
</tr>
<tr>
<td>2</td>
<td>P2</td>
<td>P1</td>
<td>2～4</td>
</tr>
<tr>
<td>4</td>
<td>P2、P3</td>
<td>P3</td>
<td>4～5</td>
</tr>
<tr>
<td>5</td>
<td>P2、P4</td>
<td>P2</td>
<td>5～9</td>
</tr>
<tr>
<td>9</td>
<td>P4</td>
<td>P4</td>
<td>9～13</td>
</tr>
<tr>
<td>13</td>
<td>P1</td>
<td>P1</td>
<td>13～18</td>
</tr>
</tbody>
</table></div>
<p>完成时刻为 18、9、5、13，周转时间为 18、7、1、8，平均为 8.5。相比 FCFS，短任务明显提前。</p>
<p><strong>例题 2：</strong> P1(0, 6)、P2(1, 4)、P3(3, 5)。SJF 在时刻 1 当前进程 P1 尚未结束，但新到 P2 更短，故采用 SRTN。</p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>就绪队列</th>
<th>选择</th>
<th>区间</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>P1</td>
<td>P1</td>
<td>0～1</td>
</tr>
<tr>
<td>1</td>
<td>P2</td>
<td>P2</td>
<td>1～5</td>
</tr>
<tr>
<td>5</td>
<td>P1、P3</td>
<td>P1</td>
<td>5～10</td>
</tr>
<tr>
<td>10</td>
<td>P3</td>
<td>P3</td>
<td>10～15</td>
</tr>
</tbody>
</table></div>
<p>完成时刻为 10、5、15。周转时间为 10、4、12，平均等待时间为 $(4+0+7)\div3\approx3.67$。</p>
<p><span>易错</span>SJF 的“短”是估计运行时间，不是剩余时间。SRTN 才在每个新进程到达时比较剩余时间；若题目未说明抢占，默认非抢占 SJF。</p>
<h4>2.7.3 最短剩余时间优先 SRTN</h4>
<p>SRTN 每次选择剩余时间最短的进程。它是抢占式 SJF，新到达进程的剩余时间更短时立即抢占。</p>
<p><strong>例题 1：</strong> P1(0, 8)、P2(1, 4)、P3(2, 9)、P4(3, 5)。</p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>就绪队列与剩余时间</th>
<th>选择</th>
<th>区间</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>P1(8)</td>
<td>P1</td>
<td>0～1</td>
</tr>
<tr>
<td>1</td>
<td>P1(7)、P2(4)</td>
<td>P2</td>
<td>1～2</td>
</tr>
<tr>
<td>2</td>
<td>P1(7)、P2(3)、P3(9)</td>
<td>P2</td>
<td>2～3</td>
</tr>
<tr>
<td>3</td>
<td>P1(7)、P2(2)、P3(9)、P4(5)</td>
<td>P2</td>
<td>3～5</td>
</tr>
<tr>
<td>5</td>
<td>P1(7)、P3(9)、P4(5)</td>
<td>P4</td>
<td>5～10</td>
</tr>
<tr>
<td>10</td>
<td>P1(7)、P3(9)</td>
<td>P1</td>
<td>10～17</td>
</tr>
<tr>
<td>17</td>
<td>P3(9)</td>
<td>P3</td>
<td>17～26</td>
</tr>
</tbody>
</table></div>
<p>完成时刻为 17、5、26、10。周转时间为 17、4、24、7，平均等待时间为 $(9+0+15+2)\div4=6.5$。</p>
<p><strong>例题 2：</strong> P1(0, 10)、P2(0, 4)、P3(0, 6)。同时到达，按剩余时间选择。</p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>就绪队列</th>
<th>选择</th>
<th>区间</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>P1、P2、P3</td>
<td>P2</td>
<td>0～4</td>
</tr>
<tr>
<td>4</td>
<td>P1、P3</td>
<td>P3</td>
<td>4～10</td>
</tr>
<tr>
<td>10</td>
<td>P1</td>
<td>P1</td>
<td>10～20</td>
</tr>
</tbody>
</table></div>
<p>完成时刻为 20、4、10，周转时间为 20、4、10，平均周转时间为 $34\div3\approx11.33$。</p>
<p><span>考法</span>SRTN 的易错点是忘记在新进程到达时比较。每列必须同时写出“当前剩余时间”和“新到达进程服务时间”。</p>
<h4>2.7.4 优先级调度</h4>
<p>优先级调度每次选择优先级最高的进程。静态优先级在创建时确定，动态优先级会随等待时间调整。高优先级抢占低优先级属于可抢占方式；否则为非抢占。</p>
<p><strong>例题 1：</strong> 同时到达，服务时间与优先级为 P1(4, 2)、P2(3, 1)、P3(5, 3)。数字越小优先级越高。</p>
<div><table>
<thead>
<tr>
<th>进程</th>
<th>服务</th>
<th>优先级</th>
<th>完成</th>
<th>周转</th>
<th>等待</th>
</tr>
</thead>
<tbody>
<tr>
<td>P2</td>
<td>3</td>
<td>1</td>
<td>3</td>
<td>3</td>
<td>0</td>
</tr>
<tr>
<td>P1</td>
<td>4</td>
<td>2</td>
<td>7</td>
<td>7</td>
<td>3</td>
</tr>
<tr>
<td>P3</td>
<td>5</td>
<td>3</td>
<td>12</td>
<td>12</td>
<td>7</td>
</tr>
</tbody>
</table></div>
<p>平均等待时间为 $10\div3\approx3.33$。若优先级低且持续得不到提升，会出现饥饿。</p>
<p><strong>例题 2：</strong> 优先级在等待过程中按公式 $p_{\text{新}}=p_{\text{原}}+w$ 提高。P1(0, 4, 优先级 4)、P2(0, 3, 6)。时间片为 2，采用优先级抢占。</p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>当前优先级</th>
<th>选择</th>
<th>区间</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>P1=4、P2=6</td>
<td>P1</td>
<td>0～2</td>
</tr>
<tr>
<td>2</td>
<td>P1=4、P2=8</td>
<td>P2</td>
<td>2～4</td>
</tr>
<tr>
<td>4</td>
<td>P1=6、P2=8</td>
<td>P1</td>
<td>4～6</td>
</tr>
<tr>
<td>6</td>
<td>P1=6、P2=10</td>
<td>P1</td>
<td>6～8</td>
</tr>
</tbody>
</table></div>
<p>P1 在时刻 8 完成，P2 再运行到 11。动态优先级可以避免低优先级长期饥饿。</p>
<p><span>难点</span>优先级和抢占是两个维度。优先级调度可以抢占，也可以等待当前进程结束；题目未写“抢占”时按非抢占处理。</p>
<h4>2.7.5 高响应比优先 HRRN</h4>
<p>响应比定义为：</p>
$$
R=\frac{\text{等待时间}+\text{服务时间}}{\text{服务时间}}=1+\frac{\text{等待时间}}{\text{服务时间}}
$$
<p>每次调度时计算所有就绪进程的响应比，选择最大者。它兼顾短作业和等待时间，是非抢占算法。</p>
<p><strong>例题 1：</strong> P1(0, 10)、P2(1, 4)、P3(2, 3)、P4(3, 5)。</p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>已就绪进程</th>
<th>响应比</th>
<th>选择</th>
</tr>
</thead>
<tbody>
<tr>
<td>10</td>
<td>P2、P3、P4</td>
<td>1+9/4=3.25；1+8/3≈3.67；1+7/5=2.4</td>
<td>P3</td>
</tr>
<tr>
<td>13</td>
<td>P2、P4</td>
<td>1+12/4=4；1+10/5=3</td>
<td>P2</td>
</tr>
<tr>
<td>17</td>
<td>P4</td>
<td>—</td>
<td>P4</td>
</tr>
<tr>
<td>22</td>
<td>P1</td>
<td>—</td>
<td>P1</td>
</tr>
</tbody>
</table></div>
<p>完成时刻为 22、13、10、17。周转时间为 22、12、8、14，平均等待时间为 $(12+8+5+9)\div4=8.5$。</p>
<p><strong>例题 2：</strong> P1(0, 6)、P2(2, 4)、P3(4, 2)、P4(6, 8)。</p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>就绪进程响应比</th>
<th>选择</th>
</tr>
</thead>
<tbody>
<tr>
<td>6</td>
<td>P2:1+4/4=2；P3:1+2/2=2</td>
<td>任意，选 P3</td>
</tr>
<tr>
<td>8</td>
<td>P2:1+6/4=2.5；P4:1+2/8=1.25</td>
<td>P2</td>
</tr>
<tr>
<td>12</td>
<td>P4:1+6/8=1.75；P1:1+12/6=3</td>
<td>P1</td>
</tr>
<tr>
<td>18</td>
<td>P4</td>
<td>P4</td>
</tr>
</tbody>
</table></div>
<p>完成时刻为 18、8、6、26。周转时间为 18、6、2、20，平均周转时间为 11.5。</p>
<p><span>易错</span>响应比在每次调度决策时重新计算，不能只算一次。等待时间随当前时间变化，长作业等待越久，响应比越高，因此能减少饥饿。</p>
<h4>2.7.6 时间片轮转 RR</h4>
<p>RR 为每个就绪进程分配固定时间片。时间片用完把进程放到队尾；阻塞或完成时选择队首进程。</p>
<p><strong>例题 1：</strong> 时间片为 2，P1、P2、P3 同时到达，服务时间为 24、3、3。</p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>队列变化</th>
<th>运行区间</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>P1、P2、P3</td>
<td>P1 0～2</td>
</tr>
<tr>
<td>2</td>
<td>P2、P3、P1</td>
<td>P2 2～4</td>
</tr>
<tr>
<td>4</td>
<td>P3、P1、P2(完成)</td>
<td>P3 4～6</td>
</tr>
<tr>
<td>6</td>
<td>P1</td>
<td>P1 6～8</td>
</tr>
</tbody>
</table></div>
<p>此后 P1 每运行 2 个单位排在队尾，直到 30 完成。P1 周转时间为 30，P2、P3 为 7。平均等待时间为 $(6+4+4)\div3\approx4.67$。</p>
<p><strong>例题 2：</strong> 时间片为 4，P1(0, 5)、P2(1, 3)、P3(2, 8)。</p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>就绪队列</th>
<th>选择</th>
<th>区间</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>P1</td>
<td>P1</td>
<td>0～1</td>
</tr>
<tr>
<td>1</td>
<td>P1、P2</td>
<td>P1</td>
<td>1～2</td>
</tr>
<tr>
<td>2</td>
<td>P1、P2、P3</td>
<td>P1</td>
<td>2～4</td>
</tr>
<tr>
<td>4</td>
<td>P1、P2、P3</td>
<td>P1</td>
<td>4～5</td>
</tr>
<tr>
<td>5</td>
<td>P2、P3</td>
<td>P2</td>
<td>5～8</td>
</tr>
<tr>
<td>8</td>
<td>P3</td>
<td>P3</td>
<td>8～12</td>
</tr>
<tr>
<td>12</td>
<td>P1</td>
<td>P1</td>
<td>12～13</td>
</tr>
<tr>
<td>13</td>
<td>P3</td>
<td>P3</td>
<td>13～18</td>
</tr>
</tbody>
</table></div>
<p>完成时刻为 13、8、18。周转时间为 13、7、16，平均周转时间为 12。若时间片为 1，上下文切换次数会显著增加。</p>
<p><span>重点</span>时间片过大会退化为 FCFS，响应慢；时间片过小会增加切换开销，降低吞吐量。合理时间片通常略大于典型交互事件处理时间。</p>
<h4>2.7.7 多级反馈队列</h4>
<p>多级反馈队列设置多个优先级递减的队列，通常越靠上时间片越短。新进程进入最高优先级队列；时间片用完后降级；阻塞唤醒时可能回到原级或更高一级。</p>
<p><strong>例题 1：</strong> 三个队列时间片分别为 2、4、8。P1(0, 12)、P2(1, 5)、P3(3, 3)。</p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>队列状态</th>
<th>选择</th>
<th>区间</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>Q1:P1</td>
<td>P1</td>
<td>0～2</td>
</tr>
<tr>
<td>2</td>
<td>Q1:P2，Q2:P1</td>
<td>P2</td>
<td>2～3</td>
</tr>
<tr>
<td>3</td>
<td>Q1:P3，Q2:P1</td>
<td>P3</td>
<td>3～5</td>
</tr>
<tr>
<td>5</td>
<td>Q1:空，Q2:P1、P2</td>
<td>P1</td>
<td>5～9</td>
</tr>
<tr>
<td>9</td>
<td>Q2:P2，Q3:P1</td>
<td>P2</td>
<td>9～13</td>
</tr>
<tr>
<td>13</td>
<td>Q2:空，Q3:P1</td>
<td>P1</td>
<td>13～17</td>
</tr>
<tr>
<td>17</td>
<td>Q3:P1</td>
<td>P1</td>
<td>17～21</td>
</tr>
</tbody>
</table></div>
<p>完成时刻为 21、13、5。周转时间为 21、12、2，平均周转时间为 $35\div3\approx11.67$。</p>
<p><strong>例题 2：</strong> 三个队列时间片为 1、2、4。P1(0, 7)、P2(0, 4)、P3(0, 5)。</p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>队列</th>
<th>选择</th>
<th>区间</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>Q1:P1、P2、P3</td>
<td>P1</td>
<td>0～1</td>
</tr>
<tr>
<td>1</td>
<td>Q1:P2、P3，Q2:P1</td>
<td>P2</td>
<td>1～2</td>
</tr>
<tr>
<td>2</td>
<td>Q1:P3，Q2:P1、P2</td>
<td>P3</td>
<td>2～3</td>
</tr>
<tr>
<td>3</td>
<td>Q1:空，Q2:P1、P2、P3</td>
<td>P1</td>
<td>3～5</td>
</tr>
<tr>
<td>5</td>
<td>Q2:P2、P3</td>
<td>P2</td>
<td>5～7</td>
</tr>
<tr>
<td>7</td>
<td>Q2:P3</td>
<td>P3</td>
<td>7～9</td>
</tr>
<tr>
<td>9</td>
<td>Q3:P1</td>
<td>P1</td>
<td>9～12</td>
</tr>
<tr>
<td>12</td>
<td>Q3:P2</td>
<td>P2</td>
<td>12～14</td>
</tr>
<tr>
<td>14</td>
<td>Q3:P3</td>
<td>P3</td>
<td>14～16</td>
</tr>
</tbody>
</table></div>
<p>完成时刻为 12、14、16。周转时间为 12、14、16，平均周转时间为 14。交互型短任务在前两级获得较快响应。</p>
<p><span>难点</span>各级队列之间的降级规则和 I/O 唤醒策略题目必须给出。没有规则时，不能自行假设“阻塞后立即回到第一级”。</p>
<p><span>大题</span>算法比较综合题的解题步骤：</p>
<ol>
<li>明确到达时间、服务时间和时间片；</li>
<li>先处理同时到达，再处理新到达事件；</li>
<li>抢占算法在每次到达时重新比较；</li>
<li>用一行记录时刻、队列和运行区间；</li>
<li>最后统一计算周转时间、等待时间和带权周转时间；</li>
<li>平均分要写清保留小数和公式。</li>
</ol>
<h3>第八节 多处理机调度与亲和性</h3>
<h4>2.8.1 对称多处理调度</h4>
<p>对称多处理中，各处理器地位相同，可运行任何就绪线程。调度程序需要保持全局均衡，并减少多处理器之间的缓存同步开销。</p>
<p><span>重点</span>多处理机可以提高吞吐量和可靠性，但存在负载均衡、缓存一致性、进程迁移和优先级反转等问题。进程数少于处理器数时，仍可能因 I/O 等待而出现处理器空闲。</p>
<h4>2.8.2 软亲和性与硬亲和性</h4>
<p>软亲和性尽量把线程调度到上次运行的处理器，以复用缓存；硬亲和性由系统调用显式绑定线程与处理器。亲和性提高缓存命中率，但过度绑定会造成负载不均。</p>
<p><span>易错</span>亲和性不是优先级，也不是抢占条件。两个线程具有不同亲和性时，若目标处理器繁忙，调度器可能在效率与亲和性之间权衡。</p>
<h3>第九节 本章综合例题</h3>
<p><strong>例 1：状态判断。</strong> 时间片为 2，三个线程同时到达且执行时间均为 4。采用 RR，第二个线程第一次运行前等待多久？</p>
<p>时刻 0～2 运行线程 1；时刻 2～4 才运行线程 2。它等待 2 个时间单位。每个线程第一次等待时间分别为 0、2、4，平均等待时间不能只算最终完成时间。</p>
<p><strong>例 2：SJF 与 FCFS 比较。</strong> P1(0, 8)、P2(1, 4)、P3(2, 4)、P4(3, 2)。FCFS 完成时刻为 8、12、16、18。周转时间为 8、11、14、15，平均周转时间为 12。非抢占 SJF 顺序在时刻 8 起为 P4、P2、P3，完成时刻为 8、10、14、18，平均周转时间为 $(8+9+12+15)\div4=11$。</p>
<p><span>考法</span>综合题若问“哪种算法最优”，必须依据题目给定指标。SJF 平均等待最优，但不能防止饥饿；RR 响应快但平均周转时间不一定最优。</p>
</section><section><h2><span>▾</span>三、同步与互斥</h2>
<p>本章是综合应用题的核心。所有同步问题都应遵循固定分析链：识别并发实体、找出共享资源和临界资源、确定前趋关系、设置信号量、写伪代码、检查互斥与进展、最后验证边界情况。</p>
<h3>第一节 临界区问题</h3>
<h4>3.1.1 竞态条件与临界资源</h4>
<p><span>重点</span>临界资源是一次只允许一个进程使用的共享资源，如打印机、共享变量、缓冲区。临界区是访问临界资源的代码段。若多个进程同时进入相关临界区，可能导致数据不一致，这种情形称为竞态条件。</p>
<p><strong>互斥四准则：</strong></p>
<ol>
<li><strong>空闲让进</strong>：临界区空闲时，允许一个进程立即进入；</li>
<li><strong>忙则等待</strong>：已有进程在临界区，其他进程必须等待；</li>
<li><strong>有限等待</strong>：进程等待进入临界区的时间必须有限；</li>
<li><strong>让权等待</strong>：不能进入时应释放处理器，避免忙等。</li>
</ol>
<p><span>易错</span>互斥不要求所有共享变量都互斥访问。只读共享通常不需要互斥；只有至少一个写者修改共享数据时才需要。</p>
<p><span>考法</span>选择题可能给出一段含竞态的程序，要求指出访问顺序造成的结果范围；综合题要求设置信号量或修改程序，使临界区满足四准则。</p>
<h3>第二节 软件实现方法</h3>
<h4>3.1.2 单标志法</h4>
<p>两个进程通过 <code>turn</code> 表示可以进入的进程号。</p>
<pre class="code"><span>C</span><code><span>int</span> turn = <span>0</span>;

<span>// 进程 0</span>
<span>while</span> (turn != <span>0</span>) ;
critical_section();
turn = <span>1</span>;

<span>// 进程 1</span>
<span>while</span> (turn != <span>1</span>) ;
critical_section();
turn = <span>1</span>;</code></pre>
<p><span>易错</span>单标志法满足互斥，但不满足“空闲让进”。若轮到进程 0 而它不执行，即使临界区空闲，进程 1 也不能进入。</p>
<h4>3.1.3 双标志先检查法</h4>
<pre class="code"><span>C</span><code><span>int</span> flag[<span>2</span>] = {<span>0</span>, <span>0</span>};

<span>// 进程 i</span>
<span>while</span> (flag[<span>1</span> - i]) ;
flag[i] = <span>1</span>;
critical_section();
flag[i] = <span>0</span>;</code></pre>
<p><span>易错</span>先检查后设置不是原子操作。两个进程可能同时发现对方未设置标志，随后都进入临界区，违反互斥。</p>
<h4>3.1.4 双标志后检查法</h4>
<p>先设置 <code>flag[i]=1</code>，再检查对方。它解决了互斥，但可能造成两个进程都等待，出现死锁，不满足有限等待。</p>
<h4>3.1.5 Peterson 算法</h4>
<pre class="code"><span>C</span><code><span>int</span> flag[<span>2</span>] = {<span>0</span>, <span>0</span>};
<span>int</span> turn = <span>0</span>;

<span>// 进程 i</span>
flag[i] = <span>1</span>;
turn = <span>1</span> - i;
<span>while</span> (flag[<span>1</span> - i] &amp;&amp; turn == <span>1</span> - i) ;
critical_section();
flag[i] = <span>0</span>;</code></pre>
<p>正确性推演：</p>
<ul>
<li>若进程 0 已进入，则 <code>flag[0]==1</code>；进程 1 最多在循环中等到 <code>turn</code> 变为 0，因此不会同时进入。</li>
<li>若进程 1 不感兴趣，<code>flag[1]==0</code>，进程 0 不会循环。</li>
<li>若双方都想进入，<code>turn</code> 只有一个最终值，后者写入者会让前者先进入，从而避免死锁。</li>
<li>因为轮转标志存在，等待不会无限持续，满足有限等待。</li>
</ul>
<p><span>重点</span>Peterson 算法满足互斥、空闲让进、有限等待和让权等待中的前三项，但在等待期间仍采用忙等方式。</p>
<p><span>考法</span>综合题常要求把双标志算法改写为 Peterson 算法，或指出每种软件方法的失败原因。答题时要明确区分“检查”和“设置”两个动作必须整体原子化。</p>
<h3>第三节 硬件实现方法</h3>
<h4>3.2.1 中断屏蔽</h4>
<pre class="code"><span>C</span><code>disable_interrupt();
critical_section();
enable_interrupt();</code></pre>
<p>关闭中断后当前进程不会被抢占，单处理器环境下可实现互斥。缺点是等待时处理器被长期占用，不能用于多处理器，且滥用关中断会降低系统可靠性。</p>
<p><span>易错</span>多处理器中关闭本处理器中断不能阻止其他处理器进入临界区，因为其他处理器仍可执行临界代码。</p>
<h4>3.2.2 TestAndSet</h4>
<pre class="code"><span>C</span><code><span>int</span> TestAndSet(<span>int</span> *lock) {
    <span>int</span> old = *lock;
    *lock = <span>1</span>;
    <span>return</span> old;
}

<span>while</span> (TestAndSet(&amp;lock)) ;
critical_section();
lock = <span>0</span>;</code></pre>
<p><code>TestAndSet</code> 原子地读取旧值并置 1。返回 0 表示原锁空闲，当前进程获得锁；返回 1 表示锁被占用。</p>
<p><span>难点</span>该实现满足互斥和有限等待的硬件前提，但属于忙等。若需要让权等待，应结合阻塞队列。</p>
<h4>3.2.3 Swap</h4>
<pre class="code"><span>C</span><code><span>void</span> Swap(<span>int</span> *a, <span>int</span> *b) {
    <span>int</span> t = *a;
    *a = *b;
    *b = t;
}

<span>int</span> key = <span>1</span>;
<span>do</span> {
    Swap(&amp;lock, &amp;key);
} <span>while</span> (key == <span>1</span>);
critical_section();
lock = <span>0</span>;</code></pre>
<p><code>Swap</code> 与 <code>TestAndSet</code> 本质相同：交换锁变量和调用者的本地标志。只有获得锁的进程看到 <code>key==0</code>。</p>
<h3>第四节 锁的类型</h3>
<h4>3.3.1 互斥锁、自旋锁与读写锁</h4>
<p>互斥锁在被占用时使线程阻塞并加入等待队列，适合临界区较长或可能睡眠的上下文；自旋锁持续轮询锁，适合临界区极短、不允许睡眠的多处理器场景。</p>
<p><span>重点</span>自旋锁不会让线程睡眠，但会占用处理器；互斥锁发生上下文切换，但有较长临界区时通常更高效。</p>
<p>读写锁允许多个读者同时读，写者必须独占。读者进入时若已有写者，通常阻塞；写者进入时若存在读者或其他写者，也阻塞。</p>
<pre class="code"><span>C</span><code><span>// 读写锁的读者进入逻辑</span>
P(rw_mutex);
read_count++;
<span>if</span> (read_count == <span>1</span>)
    P(write_mutex);
V(rw_mutex);

read_data();

P(rw_mutex);
read_count--;
<span>if</span> (read_count == <span>0</span>)
    V(write_mutex);
V(rw_mutex);</code></pre>
<p><span>易错</span>普通读写锁若不提升写者优先级，读者持续进入会导致写者饥饿。读者优先和写者优先的区别就在于唤醒顺序和额外排队规则。</p>
<h3>第五节 信号量</h3>
<h4>3.4.1 信号量分类与取值</h4>
<p>信号量是用于进程同步的整型变量，只能通过 P、V 操作修改。记录型信号量包含整数值和等待队列，可避免忙等。</p>
<p><span>重点</span>计数信号量的值 $S$ 表示可用资源数；$S&gt;0$ 时可以直接分配资源，$S=0$ 表示资源刚被用完，$S&lt;0$ 时 $|S|$ 表示等待队列中的进程数。二元信号量取值只能为 0 或 1，用于互斥。</p>
<h4>3.4.2 记录型信号量的 P、V 原语</h4>
<pre class="code"><span>C</span><code><span>typedef</span> <span>struct</span> {
    <span>int</span> value;
    <span>Queue</span> *queue;
} Semaphore;

<span>void</span> P(Semaphore *s) {
    s-&gt;value--;
    <span>if</span> (s-&gt;value &lt; <span>0</span>) {
        block(current);
        insert(s-&gt;queue, current);
    }
}

<span>void</span> V(Semaphore *s) {
    s-&gt;value++;
    <span>if</span> (s-&gt;value &lt;= <span>0</span>) {
        Process *p = remove(s-&gt;queue);
        wakeup(p);
    }
}</code></pre>
<p><span>难点</span>P 操作先减 1 再判断，V 操作先加 1 再唤醒。若 P 操作先判断后减，就不能正确表示资源不足；若 V 操作不判断，可能唤醒不存在的等待者。</p>
<h4>3.4.3 信号量实现互斥</h4>
<pre class="code"><span>C</span><code>Semaphore mutex = <span>1</span>;

P(mutex);
critical_section();
V(mutex);</code></pre>
<p>所有访问同一临界资源的进程必须使用同一个互斥信号量。若 P、V 分属不同信号量，不能保证互斥；若遗漏 P 或 V，会导致并发错误或死锁。</p>
<h3>第六节 管程与条件变量</h3>
<h4>3.5.1 管程的定义</h4>
<p>管程是一种把共享变量及其操作封装在一起的高级同步结构。每次只有一个进程可以进入管程，因此无需在每个过程中重复加锁。</p>
<p><span>重点</span>管程解决信号量分散、P/V 配对困难和程序可读性差的问题，但不能完全取代信号量；信号量更灵活，管程更结构化。</p>
<h4>3.5.2 条件变量与等待唤醒</h4>
<pre class="code"><span>C</span><code>Monitor Example {
    Condition c;

    <span>void</span> wait_operation() {
        <span>if</span> (condition_not_met)
            c.wait();
        perform_action();
        c.signal();
    }
}</code></pre>
<p><code>wait</code> 释放管程入口锁并阻塞；<code>signal</code> 唤醒一个等待者。若没有等待者，信号通常丢失，这与 POSIX 条件变量不同，后者需要谓词循环检查。</p>
<p><span>易错</span>管程中 <code>signal</code> 后，调用者和唤醒者不能同时继续执行。常见策略是唤醒者等待或立即退出，不同教材采用不同方案，答题时应按题目规定写。</p>
<h3>第七节 经典同步问题</h3>
<h4>3.6.1 生产者—消费者问题</h4>
<p><strong>问题分析：</strong> 一个生产者和一个消费者共享容量为 $n$ 的缓冲区。生产者不能在满缓冲区写入，消费者不能在空缓冲区读取。生产者与消费者互斥访问缓冲区，同时生产者在空时唤醒消费者，消费者在满时唤醒生产者。</p>
<div><table>
<thead>
<tr>
<th>信号量</th>
<th>初值</th>
<th>含义</th>
</tr>
</thead>
<tbody>
<tr>
<td>mutex</td>
<td>1</td>
<td>对缓冲区的互斥访问</td>
</tr>
<tr>
<td>empty</td>
<td>n</td>
<td>空闲缓冲区数量</td>
</tr>
<tr>
<td>full</td>
<td>0</td>
<td>已填充缓冲区数量</td>
</tr>
</tbody>
</table></div>
<pre class="code"><span>C</span><code><span>// 生产者</span>
<span>while</span> (<span>true</span>) {
    item = produce_item();
    P(empty);
    P(mutex);
    insert_item(item);
    V(mutex);
    V(full);
}

<span>// 消费者</span>
<span>while</span> (<span>true</span>) {
    P(full);
    P(mutex);
    item = remove_item();
    V(mutex);
    V(empty);
    consume_item(item);
}</code></pre>
<p><strong>正确性推演：</strong> 若缓冲区满，<code>empty=0</code>，生产者被 P(empty) 阻塞；消费者取出后执行 V(empty)，生产者才能继续。mutex 保证缓冲区操作互斥。empty 和 full 还形成生产—消费顺序同步。</p>
<p><strong>常见错误：</strong> 先 P(mutex) 再 P(empty)。若缓冲区满，生产者持有 mutex 后永久阻塞，消费者无法进入，导致死锁。</p>
<h4>3.6.2 多生产者—多消费者问题</h4>
<p>多个生产者和多个消费者同时向容量为 $n$ 的缓冲区写入和读取。分析模型仍与单生产者—消费者一致：用 mutex 保护缓冲区，empty 和 full 表示资源数量。</p>
<p>**易错】若题目增加“同一时刻只有一个生产者可检查缓冲池”，需要额外 mutex，但通常生产、消费动作本身已经用 mutex 保护。多个消费者之间不是天然互斥，共享缓冲区才需要互斥。</p>
<p><strong>例题：</strong> 三个生产者和两个消费者，缓冲区容量为 4。初始 empty=4、full=0、mutex=1。</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>empty</th>
<th>full</th>
<th>mutex</th>
<th>事件</th>
</tr>
</thead>
<tbody>
<tr>
<td>生产者 A 进入</td>
<td>3</td>
<td>1</td>
<td>1</td>
<td>放入 1 项</td>
</tr>
<tr>
<td>生产者 B 进入</td>
<td>2</td>
<td>2</td>
<td>1</td>
<td>放入 1 项</td>
</tr>
<tr>
<td>消费者 C 进入</td>
<td>3</td>
<td>1</td>
<td>1</td>
<td>取出 1 项</td>
</tr>
<tr>
<td>生产者 A 进入</td>
<td>2</td>
<td>2</td>
<td>1</td>
<td>放入 1 项</td>
</tr>
<tr>
<td>消费者 D 进入</td>
<td>3</td>
<td>1</td>
<td>1</td>
<td>取出 1 项</td>
</tr>
</tbody>
</table></div>
<p>每次生产必须依次通过 empty、mutex，完成后再释放 mutex、增加 full；消费顺序相反。任何一步信号量小于 0，都表示对应进程进入等待队列。</p>
<p><span>考法</span>综合题若要求区分“进程间同步”和“线程间共享变量”，应指出共享缓冲区必须用 mutex；生产者和消费者数量变化不改变信号量集合，但会影响竞争强度。</p>
<h4>3.6.3 读者—写者问题</h4>
<p><strong>问题分析：</strong> 多个读者可同时读取共享数据，但写者必须独占。需要 <code>rw_mutex</code> 保护写者和读者，用 <code>read_count</code> 记录当前读者数。</p>
<h5>读者优先</h5>
<pre class="code"><span>C</span><code>Semaphore rw_mutex = <span>1</span>, count_mutex = <span>1</span>;
<span>int</span> read_count = <span>0</span>;

<span>// 读者</span>
P(count_mutex);
read_count++;
<span>if</span> (read_count == <span>1</span>)
    P(rw_mutex);
V(count_mutex);

read_data();

P(count_mutex);
read_count--;
<span>if</span> (read_count == <span>0</span>)
    V(rw_mutex);
V(count_mutex);

<span>// 写者</span>
P(rw_mutex);
write_data();
V(rw_mutex);</code></pre>
<p>正确性推演：第一个读者获得 rw_mutex，后续读者只增加计数，从而支持并发读。只有最后一个读者释放写锁，写者才有机会进入。因此连续读者会造成写者饥饿。</p>
<p><span>易错</span>count_mutex 只保护 read_count，不保护数据本身；rw_mutex 才实现读者与写者、写者与写者之间的互斥。若省略 count_mutex，多个读者同时更新计数会产生竞态。</p>
<h5>写者优先</h5>
<p>写者优先增加 <code>wrt_cnt</code>、排队信号量 <code>queue</code> 和读者入场限制：</p>
<pre class="code"><span>C</span><code>Semaphore rw_mutex = <span>1</span>, count_mutex = <span>1</span>, queue = <span>1</span>;
<span>int</span> read_count = <span>0</span>, write_count = <span>0</span>;

<span>// 写者</span>
P(count_mutex);
write_count++;
<span>if</span> (write_count == <span>1</span>)
    P(queue);
V(count_mutex);

P(rw_mutex);
write_data();
V(rw_mutex);

P(count_mutex);
write_count--;
<span>if</span> (write_count == <span>0</span>)
    V(queue);
V(count_mutex);

<span>// 读者</span>
P(queue);
P(count_mutex);
read_count++;
<span>if</span> (read_count == <span>1</span>)
    P(rw_mutex);
V(count_mutex);
V(queue);

read_data();

P(count_mutex);
read_count--;
<span>if</span> (read_count == <span>0</span>)
    V(rw_mutex);
V(count_mutex);</code></pre>
<p>正确性推演：写者到达后获取 queue，后续读者会在 queue 上等待；已经读取的读者完成后释放 rw_mutex，写者即可进入。新读者不能越过排队写者，从而减少写者饥饿。</p>
<h5>公平读者—写者</h5>
<p>使用队列信号量让读者和写者按到达顺序获得资格：</p>
<pre class="code"><span>C</span><code>Semaphore rw_mutex = <span>1</span>, queue = <span>1</span>;
<span>int</span> read_count = <span>0</span>;
Semaphore count_mutex = <span>1</span>;

<span>// 读者</span>
P(queue);
P(count_mutex);
read_count++;
<span>if</span> (read_count == <span>1</span>)
    P(rw_mutex);
V(count_mutex);
V(queue);

read_data();

P(count_mutex);
read_count--;
<span>if</span> (read_count == <span>0</span>)
    V(rw_mutex);
V(count_mutex);

<span>// 写者</span>
P(queue);
P(rw_mutex);
write_data();
V(rw_mutex);
V(queue);</code></pre>
<p><span>重点</span>公平方案牺牲部分并发读性能，保证写者不会无限等待。判断三类方案的关键不是信号量数量，而是新读者能否越过正在等待的写者。</p>
<h4>3.6.4 哲学家进餐问题</h4>
<p>五位哲学家分别坐在五把椅子上，每人左右各有一支筷子。若每人同时拿起左边筷子，再等待右边筷子，会形成循环等待并死锁。</p>
<p><strong>方案一：最多允许四位哲学家同时进餐。</strong></p>
<pre class="code"><span>C</span><code>Semaphore count = <span>4</span>;
Semaphore chopstick[<span>5</span>] = {<span>1</span>, <span>1</span>, <span>1</span>, <span>1</span>, <span>1</span>};

Pi:
    P(count);
    P(chopstick[i]);
    P(chopstick[(i + <span>1</span>) % <span>5</span>]);
    eat();
    V(chopstick[(i + <span>1</span>) % <span>5</span>]);
    V(chopstick[i]);
    V(count);</code></pre>
<p>正确性推演：五位哲学家最多四人获得许可，因此至少有一人的两支筷子不被自己占用，必有某位哲学家能取得两支筷子，从而防止死锁。代价是可能降低并发度。</p>
<p><strong>方案二：仅当两支筷子均可用时才拿起。</strong></p>
<pre class="code"><span>C</span><code>Semaphore mutex = <span>1</span>;
Semaphore chopstick[<span>5</span>] = {<span>1</span>, <span>1</span>, <span>1</span>, <span>1</span>, <span>1</span>};

Pi:
    P(mutex);
    P(chopstick[i]);
    P(chopstick[(i + <span>1</span>) % <span>5</span>]);
    V(mutex);
    eat();
    V(chopstick[(i + <span>1</span>) % <span>5</span>]);
    V(chopstick[i]);</code></pre>
<p>正确性推演：mutex 保证“检查并取左筷—右筷”的操作具有原子性。一人取两支筷子成功后才释放 mutex，另一人无法在中间插入；若右筷不可用，需要同时释放左筷，否则仍可能死锁。</p>
<p><span>易错</span>若先取得左筷，再获取 mutex，然后尝试右筷，不能解决死锁。必须让“检查左右筷”和“实际取得”作为一个受保护整体。</p>
<p><strong>方案三：奇数号哲学家先拿左筷，偶数号哲学家先拿右筷。</strong></p>
<pre class="code"><span>C</span><code>Pi:
    <span>if</span> (i % <span>2</span> == <span>0</span>) {
        P(chopstick[(i + <span>1</span>) % <span>5</span>]);
        P(chopstick[i]);
    } <span>else</span> {
        P(chopstick[i]);
        P(chopstick[(i + <span>1</span>) % <span>5</span>]);
    }
    eat();
    V(chopstick[i]);
    V(chopstick[(i + <span>1</span>) % <span>5</span>]);</code></pre>
<p>正确性推演：五个相邻筷子中，奇数号哲学家从 $i$ 开始，偶数号哲学家从 $i+1$ 开始，相邻两人的首次竞争方向不同，破坏循环等待条件。没有全局锁，并发度较高。</p>
<p><span>考法</span>综合题要求比较方案。应回答破坏了哪个死锁条件：方案一限制并发数，破坏“请求与保持”；方案二把两支资源作为整体，破坏“请求与保持”；方案三改变申请顺序，破坏“循环等待”。</p>
<h4>3.6.5 吸烟者问题</h4>
<p>一名供应者不断提供烟草、纸和火柴中的任意两种，三名吸烟者各缺一种材料。供应者放下两种材料后唤醒对应吸烟者。</p>
<div><table>
<thead>
<tr>
<th>信号量</th>
<th>初值</th>
<th>含义</th>
</tr>
</thead>
<tbody>
<tr>
<td>s0、s1、s2</td>
<td>0</td>
<td>不同组合材料可用</td>
</tr>
<tr>
<td>finished</td>
<td>1</td>
<td>供应者可以生产下一组材料</td>
</tr>
</tbody>
</table></div>
<pre class="code"><span>C</span><code><span>// 供应者</span>
<span>while</span> (<span>true</span>) {
    P(finished);
    <span>int</span> combo = random(<span>3</span>);
    <span>if</span> (combo == <span>0</span>) { V(s0); }
    <span>else</span> <span>if</span> (combo == <span>1</span>) { V(s1); }
    <span>else</span> { V(s2); }
}

<span>// 吸烟者 0：缺少烟草</span>
P(s0);
make_and_smoke();
V(finished);</code></pre>
<p>正确性推演：finished 初值为 1，供应者先生产；三种材料组合最多一种可用，只有匹配的吸烟者能继续；吸烟者完成后释放 finished，避免供应者重复生产。</p>
<p><span>易错</span>若不使用 finished，供应者可能连续唤醒多个吸烟者，但材料只够一人，导致部分吸烟者永久等待。该信号量实质上是“缓冲区空”或“一次一个组合”的同步信号。</p>
<h4>3.6.6 理发师问题</h4>
<p>一名理发师、一把理发椅、$n$ 把等待椅。顾客到达时若有空椅可坐下等待；若满则离开。理发师无顾客时睡觉。</p>
<div><table>
<thead>
<tr>
<th>信号量</th>
<th>初值</th>
<th>含义</th>
</tr>
</thead>
<tbody>
<tr>
<td>mutex</td>
<td>1</td>
<td>保护等待计数</td>
</tr>
<tr>
<td>customers</td>
<td>0</td>
<td>等待被服务顾客数</td>
</tr>
<tr>
<td>barber_ready</td>
<td>0</td>
<td>理发师准备好</td>
</tr>
<tr>
<td>wait_chairs</td>
<td>n</td>
<td>等待椅数量</td>
</tr>
</tbody>
</table></div>
<pre class="code"><span>C</span><code><span>// 顾客</span>
P(mutex);
<span>if</span> (waiting &lt; n) {
    waiting++;
    V(mutex);
    V(customers);
    P(barber_ready);
    sit_in_barber_chair();
} <span>else</span> {
    V(mutex);
    leave();
}

<span>// 理发师</span>
<span>while</span> (<span>true</span>) {
    P(customers);
    P(mutex);
    waiting--;
    V(barber_ready);
    V(mutex);
    cut_hair();
}</code></pre>
<p>正确性推演：顾客先判断是否有空椅，再增加等待计数并唤醒理发师；理发师从 customers 获得一个顾客，减少计数并通知顾客就座。互斥保护的是 waiting 及座椅资源。</p>
<p><span>易错</span>不能让顾客先 V(customers) 再判断座位，否则计数与真实座位数不一致。顾客离开分支必须释放 mutex，否则理发师会永久阻塞。</p>
<h3>第八节 死锁</h3>
<h4>3.7.1 四个必要条件</h4>
<ol>
<li><strong>互斥条件</strong>：资源一次只能由一个进程使用；</li>
<li><strong>请求与保持条件</strong>：进程已保持资源，同时请求新资源；</li>
<li><strong>不可抢占条件</strong>：已分配资源不能被强制收回；</li>
<li><strong>循环等待条件</strong>：存在进程—资源环形等待链。</li>
</ol>
<p><span>重点</span>四个条件必须同时成立才会出现死锁。预防死锁就是破坏其中至少一个条件；避免死锁则不严格破坏条件，而是判断动态分配是否进入安全状态。</p>
<p><span>易错</span>循环等待通常意味着死锁，但在允许抢占或资源可共享的系统中，环不必然导致死锁。反之，四个必要条件同时成立时一定死锁。</p>
<h4>3.7.2 资源分配图</h4>
<p>资源分配图由进程结点、资源结点和两类边组成：申请边从进程指向资源类，分配边从资源实例指向进程。</p>
<p><strong>化简规则：</strong> 找出既不阻塞、又非孤立的进程，消去它的所有请求边和分配边；重复该过程。若所有结点都能消去，则图可完全化简，系统无死锁；否则存在死锁或潜在死锁。</p>
<p><strong>例题：</strong> 三类资源 R1、R2、R3 各有 1 个实例，三个进程分别占有 R1、R2、R3，并依次申请 R2、R3、R1。存在循环等待，且无额外资源，图不可完全化简，系统死锁。</p>
<h4>3.7.3 死锁预防</h4>
<div><table>
<thead>
<tr>
<th>预防方法</th>
<th>破坏条件</th>
<th>实现思路</th>
<th>代价</th>
</tr>
</thead>
<tbody>
<tr>
<td>互斥</td>
<td>可共享资源才共享</td>
<td>只读数据并发访问</td>
<td>很多资源无法共享</td>
</tr>
<tr>
<td>请求与保持</td>
<td>一次性申请全部资源</td>
<td>运行前分配所有需要资源</td>
<td>资源利用率低</td>
</tr>
<tr>
<td>不可抢占</td>
<td>允许抢占</td>
<td>高优先级或超时回收</td>
<td>恢复成本高</td>
</tr>
<tr>
<td>循环等待</td>
<td>规定资源顺序</td>
<td>按编号递增申请</td>
<td>编号约束不灵活</td>
</tr>
</tbody>
</table></div>
<p><span>重点</span>编号法要求每个进程按资源序号单调递增申请。若进程先申请高号资源，再申请低号资源，就可能形成环；因此程序必须统一顺序。</p>
<h4>3.7.4 死锁避免与安全状态</h4>
<p>系统处于安全状态，是指存在一个进程执行序列，使所有进程都能按最大需求完成。不安全状态不必然死锁，但系统无法保证一定不进入死锁。</p>
<p><span>重点</span>银行家算法的核心是在分配前模拟：假设允许该请求，检查剩余资源能否使某个进程完成；若所有进程都能完成，则安全；否则拒绝请求。</p>
<p>数据结构包括：</p>
<ul>
<li><code>Available</code>：当前可用资源向量；</li>
<li><code>Max</code>：各进程最大需求矩阵；</li>
<li><code>Allocation</code>：已分配矩阵；</li>
<li><code>Need = Max - Allocation</code>：仍需要矩阵；</li>
<li><code>Work</code> 和 <code>Finish</code>：安全性检查工作向量与完成标记。</li>
</ul>
<p>安全性检查算法：</p>
<pre class="code"><span>C</span><code><span>bool</span> is_safe(<span>int</span> n, <span>int</span> m,
             <span>int</span> Available[],
             <span>int</span> Max[][MAXM],
             <span>int</span> Allocation[][MAXM],
             <span>int</span> order[]) {
    <span>int</span> Work[MAXM], Finish[MAXN] = {<span>0</span>};
    <span>for</span> (<span>int</span> i = <span>0</span>; i &lt; m; i++)
        Work[i] = Available[i];

    <span>int</span> count = <span>0</span>;
    <span>while</span> (count &lt; n) {
        <span>bool</span> found = <span>false</span>;
        <span>for</span> (<span>int</span> i = <span>0</span>; i &lt; n; i++) {
            <span>if</span> (Finish[i]) <span>continue</span>;
            <span>bool</span> ok = <span>true</span>;
            <span>for</span> (<span>int</span> j = <span>0</span>; j &lt; m; j++) {
                <span>if</span> (Max[i][j] - Allocation[i][j] &gt; Work[j]) {
                    ok = <span>false</span>;
                    <span>break</span>;
                }
            }
            <span>if</span> (ok) {
                <span>for</span> (<span>int</span> j = <span>0</span>; j &lt; m; j++)
                    Work[j] += Allocation[i][j];
                Finish[i] = <span>1</span>;
                order[count++] = i;
                found = <span>true</span>;
            }
        }
        <span>if</span> (!found) <span>return</span> <span>false</span>;
    }
    <span>return</span> <span>true</span>;
}</code></pre>
<p><strong>例题 1：</strong> 系统有 A、B、C 三类资源，数量分别为 10、5、7。</p>
<div><table>
<thead>
<tr>
<th>进程</th>
<th>Max(A B C)</th>
<th>Allocation(A B C)</th>
<th>Need(A B C)</th>
</tr>
</thead>
<tbody>
<tr>
<td>P0</td>
<td>7 5 3</td>
<td>0 1 0</td>
<td>7 4 3</td>
</tr>
<tr>
<td>P1</td>
<td>3 2 2</td>
<td>2 0 0</td>
<td>1 2 2</td>
</tr>
<tr>
<td>P2</td>
<td>9 0 2</td>
<td>3 0 2</td>
<td>6 0 0</td>
</tr>
<tr>
<td>P3</td>
<td>2 2 2</td>
<td>2 1 1</td>
<td>0 1 1</td>
</tr>
<tr>
<td>P4</td>
<td>4 3 3</td>
<td>0 0 2</td>
<td>4 3 1</td>
</tr>
</tbody>
</table></div>
<p>Available 为 $10-7, 5-2, 7-5=(3,3,2)$。</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>Work</th>
<th>Finish[i]</th>
<th>可选进程</th>
<th>Work 更新</th>
</tr>
</thead>
<tbody>
<tr>
<td>初始</td>
<td>3 3 2</td>
<td>全 0</td>
<td>P1、P3</td>
<td>—</td>
</tr>
<tr>
<td>选 P1</td>
<td>3 3 2</td>
<td>P1</td>
<td>P3</td>
<td>5 3 2</td>
</tr>
<tr>
<td>选 P3</td>
<td>5 3 2</td>
<td>P1、P3</td>
<td>P4</td>
<td>7 4 3</td>
</tr>
<tr>
<td>选 P4</td>
<td>7 4 3</td>
<td>P1、P3、P4</td>
<td>P0</td>
<td>7 5 5</td>
</tr>
<tr>
<td>选 P0</td>
<td>7 5 5</td>
<td>P0、P1、P3、P4</td>
<td>P2</td>
<td>10 5 7</td>
</tr>
<tr>
<td>选 P2</td>
<td>10 5 7</td>
<td>全部</td>
<td>无</td>
<td>—</td>
</tr>
</tbody>
</table></div>
<p>安全序列为 <code>&lt;P1, P3, P4, P0, P2&gt;</code>。其他合法序列也可能存在，只要满足每步 Need 不超过 Work。</p>
<p>若 P1 请求 <code>Request=(1,0,2)</code>，尝试分配后 Available 为 <code>(2,3,0)</code>：</p>
<ul>
<li>P1 Need 变为 <code>(0,2,0)</code>，可由当前资源满足；</li>
<li>P1 完成后 Available 为 <code>(4,3,2)</code>；</li>
<li>随后 P3 Need <code>(0,1,1)</code> 可满足，依次可完成 P4、P0、P2。</li>
</ul>
<p>因此请求安全，可以分配。</p>
<p><strong>例题 2：</strong> 两类资源 A、B 各有 12 和 8。四个进程已分配和需求如下：</p>
<div><table>
<thead>
<tr>
<th>进程</th>
<th>Allocation(A B)</th>
<th>Need(A B)</th>
</tr>
</thead>
<tbody>
<tr>
<td>P0</td>
<td>2 1</td>
<td>4 3</td>
</tr>
<tr>
<td>P1</td>
<td>3 2</td>
<td>2 1</td>
</tr>
<tr>
<td>P2</td>
<td>2 2</td>
<td>5 4</td>
</tr>
<tr>
<td>P3</td>
<td>1 1</td>
<td>1 2</td>
</tr>
</tbody>
</table></div>
<p>已分配共 <code>(8,6)</code>，Available 为 <code>(4,2)</code>。</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>Work(A B)</th>
<th>Finish</th>
<th>可选</th>
<th>Work 更新</th>
</tr>
</thead>
<tbody>
<tr>
<td>初始</td>
<td>4 2</td>
<td>全 0</td>
<td>P1、P3</td>
<td>—</td>
</tr>
<tr>
<td>选 P3</td>
<td>4 2</td>
<td>P3</td>
<td>P1</td>
<td>5 3</td>
</tr>
<tr>
<td>选 P1</td>
<td>5 3</td>
<td>P1、P3</td>
<td>P0、P2 否</td>
<td>8 5</td>
</tr>
<tr>
<td>选 P0</td>
<td>8 5</td>
<td>P0、P1、P3</td>
<td>P2</td>
<td>12 8</td>
</tr>
<tr>
<td>选 P2</td>
<td>12 8</td>
<td>全部</td>
<td>无</td>
<td>—</td>
</tr>
</tbody>
</table></div>
<p>安全序列为 <code>&lt;P3, P1, P0, P2&gt;</code>。若 P2 再请求 <code>(3,2)</code>，Available 变为 <code>(1,0)</code>，此时 P1 Need <code>(2,1)</code>、P3 Need <code>(1,2)</code> 均不可满足，系统不安全，应拒绝请求。</p>
<p><span>易错</span>银行家算法中的 Need 是“最大需求减已分配”，不是剩余可用资源；Available 只包括当前系统未分配资源，不包括其他进程未来释放部分。</p>
<h4>3.7.5 死锁检测与解除</h4>
<p>检测算法与安全性检查相似，但允许先满足可立即完成的进程，再释放资源；若检查后仍有未完进程，则认为系统处于死锁状态。</p>
<p>解除方法包括：</p>
<ol>
<li>终止全部死锁进程，代价高但简单；</li>
<li>逐个终止进程直到死锁解除，优先选择代价小的进程；</li>
<li>按优先级或回滚点回滚进程；</li>
<li>抢占资源并恢复，需要保证重复抢占不会发生。</li>
</ol>
<p><span>难点</span>选择牺牲进程时可依据优先级、已运行时间、还需时间、资源占有量和回滚代价。不能只按 PID 顺序解除，否则可能选择代价很大的关键进程。</p>
<h4>3.7.6 死锁与饥饿辨析</h4>
<p>死锁是多个进程永久互相等待，且每个进程都持有对方所需资源；饥饿是某个进程长期得不到资源，但系统整体可能继续运行。</p>
<div><table>
<thead>
<tr>
<th>比较项</th>
<th>死锁</th>
<th>饥饿</th>
</tr>
</thead>
<tbody>
<tr>
<td>等待对象</td>
<td>多个进程循环等待</td>
<td>单个进程被持续跳过</td>
</tr>
<tr>
<td>整体进展</td>
<td>通常停滞</td>
<td>其他进程仍可完成</td>
</tr>
<tr>
<td>必要条件</td>
<td>四个条件同时成立</td>
<td>无必然死锁条件</td>
</tr>
<tr>
<td>解决方法</td>
<td>预防、避免、检测解除</td>
<td>老化、优先级上限、公平队列</td>
</tr>
</tbody>
</table></div>
<p><span>易错</span>饥饿不必然导致死锁，死锁也不一定只影响两个进程。SJF 可能使长作业饥饿，但不构成死锁；哲学家全部持有左筷并等待右筷则构成死锁。</p>
<h3>第九节 同步综合题通用解题模板</h3>
<p><span>大题</span>通用步骤：</p>
<ol>
<li><strong>识别实体</strong>：明确有几类进程、线程或活动；</li>
<li><strong>确定共享资源</strong>：列出缓冲区、设备、计数器和队列；</li>
<li><strong>确定同步关系</strong>：写清“谁完成什么后才允许谁做什么”；</li>
<li><strong>设置信号量</strong>：互斥信号量通常初值为 1，资源信号量初值等于可用资源数；</li>
<li><strong>分配 P/V</strong>：进入临界区前 P 互斥量，退出后 V；申请资源前 P 资源量，释放资源后 V；</li>
<li><strong>检查顺序</strong>：互斥与资源同步组合时，先获取资源再进入临界区；离开时先出临界区再释放资源，避免自己阻塞自己；</li>
<li><strong>边界验证</strong>：测试缓冲区空、满、一个生产者、一个消费者、资源数为 0 等边界；</li>
<li><strong>性能判断</strong>：是否存在忙等、饥饿、死锁和低并发。</li>
</ol>
<p>模板代码：</p>
<pre class="code"><span>C</span><code>Semaphore mutex = <span>1</span>;
Semaphore resource = initial_count;

process:
    P(resource);
    P(mutex);
    operate_shared_resource();
    V(mutex);
    V(resource);</code></pre>
<p><span>易错</span>资源信号量和互斥信号量的角色不能互换；P 操作不能交换时随意交换；临界区应保持短小；访问多个资源时要统一申请顺序，防止循环等待。</p>
<h3>第十节 本章综合例题</h3>
<p><strong>例 1：P/V 变化。</strong> 两个进程共享初值为 1 的 mutex，以及初值为 2 的资源信号量 S。P1 执行 P(S)、P(mutex)；P2 执行 P(S)、P(S)。</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>S</th>
<th>mutex</th>
<th>状态</th>
</tr>
</thead>
<tbody>
<tr>
<td>初始</td>
<td>2</td>
<td>1</td>
<td>两进程就绪</td>
</tr>
<tr>
<td>P1 执行 P(S)</td>
<td>1</td>
<td>1</td>
<td>P1 继续</td>
</tr>
<tr>
<td>P1 执行 P(mutex)</td>
<td>1</td>
<td>0</td>
<td>P1 进入临界区</td>
</tr>
<tr>
<td>P2 执行第一次 P(S)</td>
<td>0</td>
<td>0</td>
<td>P2 继续等待资源</td>
</tr>
<tr>
<td>P2 执行第二次 P(S)</td>
<td>-1</td>
<td>0</td>
<td>P2 阻塞，进入 S 队列</td>
</tr>
<tr>
<td>P1 执行 V(mutex)</td>
<td>-1</td>
<td>1</td>
<td>mutex 队列无等待者</td>
</tr>
<tr>
<td>P1 执行 V(S)</td>
<td>0</td>
<td>1</td>
<td>唤醒 P2，P2 从第一次 P(S) 后继续</td>
</tr>
<tr>
<td>P2 执行第二次 P(S)</td>
<td>-1</td>
<td>1</td>
<td>P2 再次阻塞</td>
</tr>
</tbody>
</table></div>
<p>答案要求说明 S 为负时绝对值表示等待进程数；mutex 被 P1 释放时若无等待者，不会唤醒任何进程。</p>
<p><strong>例 2：死锁判断。</strong> 三个进程分别需要打印机、扫描仪和绘图仪各一台，系统各有一台。P0 已获得打印机并请求扫描仪，P1 已获得扫描仪并请求绘图仪，P2 已获得绘图仪并请求打印机。</p>
<p>四个必要条件均满足：打印机等资源互斥；每个进程保持一个资源并申请下一个；资源不可抢占；P0→扫描仪→P1→绘图仪→P2→打印机形成环。因此系统死锁。</p>
<p>解除方案：终止 P0，释放打印机，使 P2 完成，随后 P1 完成，最后 P0 重启；或回滚 P1，使 P2 获得绘图仪完成。选择代价较低的进程作为牺牲者。</p>
<p><span>考法</span>综合题若要求给出“最少终止几个进程”，应从打破环的最小割集出发，并结合进程代价，而不是只返回环的长度。</p>
<h3>第十一节 本章总复习表</h3>
<div><table>
<thead>
<tr>
<th>知识点</th>
<th>核心工具</th>
<th>关键约束</th>
<th>常见错误</th>
</tr>
</thead>
<tbody>
<tr>
<td>互斥</td>
<td>mutex、锁</td>
<td>一次一个进入</td>
<td>临界区遗漏 P/V</td>
</tr>
<tr>
<td>生产者—消费者</td>
<td>empty、full、mutex</td>
<td>先资源后互斥</td>
<td>顺序颠倒导致死锁</td>
</tr>
<tr>
<td>读者—写者</td>
<td>rw_mutex、count</td>
<td>读者计数原子更新</td>
<td>写者饥饿</td>
</tr>
<tr>
<td>哲学家进餐</td>
<td>筷子信号量</td>
<td>防止循环等待</td>
<td>只拿一筷后永久等待</td>
</tr>
<tr>
<td>吸烟者</td>
<td>三类组合信号量</td>
<td>供应者与吸烟者配对</td>
<td>缺少完成同步</td>
</tr>
<tr>
<td>理发师</td>
<td>customers、barber、mutex</td>
<td>等待椅计数一致</td>
<td>顾客离开未释放锁</td>
</tr>
<tr>
<td>银行家算法</td>
<td>Max、Need、Available</td>
<td>分配后仍需安全</td>
<td>把 Need 当成 Available</td>
</tr>
</tbody>
</table></div>
<p><span>大题</span>最终答题格式：先写文字分析，再给信号量表，然后写完整代码，最后用边界例子说明互斥和同步。这样能保证互斥、避免忙等、避免死锁、资源释放和边界条件五类踩分点齐全。</p>
<p><strong>例 3：读者优先中写者是否可能永远等待？</strong> 会。若读者持续到达，每个读者看到 read_count&gt;0 后都不释放 rw_mutex，后续写者将一直等待。解决方式包括写者优先、公平排队、限制连续读者数量，或在读锁中加入写者等待标志。</p>
<p><strong>例 4：银行家算法不分配就一定安全吗？</strong> 不分配当前请求只能保持现状，不能说明新请求必然不安全。只有分配后模拟发现所有进程均无法完成时，才应拒绝；银行家算法是充分安全检验，不是预测未来唯一结果。</p>
</section><section><h2><span>▾</span>四、内存管理</h2>
<h3>1.1 内存管理要解决的五个基本问题</h3>
<h4>1.1.1 分配、回收、保护、重定位、内存扩充</h4>
<p><strong>内存管理的目标是把有限的物理内存安全、高效、透明地交给多个进程。</strong> 五个基本职能并不是彼此孤立：分配决定“给谁”，回收决定“何时收回”，保护决定“越权如何拦截”，重定位决定“逻辑地址怎样变成物理地址”，扩充则决定“物理内存不足时如何给用户更大的空间”。</p>
<p><span>重点</span>分配是把一个连续或离散的内存区域登记给某个进程。分配前要检查进程申请量是否合法、是否有足够空闲区；分配后要更新空闲区和进程占用记录。回收则把进程释放的区域重新登记，并尽量与相邻空闲区合并。若只回收不合并，碎片会越来越多。</p>
<p><span>重点</span>保护要求一个进程不能读写另一个进程的数据。硬件通常通过重定位寄存器、界地址寄存器、页表/段表的权限位、TLB 权限位、CPU 特权级共同实现。保护检查必须与地址转换同时发生；转换成功但权限不足，同样产生异常。</p>
<p><span>难点</span>重定位是把程序中的逻辑地址变成装入后的物理地址。静态重定位在装入时完成，程序一旦装入，不能再随意移动；动态重定位由硬件在运行时完成，基址寄存器保存起始物理地址，程序中的地址都是“相对于基址”的，因此进程可以被移动。这正是紧凑技术的前提。</p>
<p><span>重点</span>内存扩充不是真的增加物理 RAM，而是让程序看起来拥有更大的地址空间。覆盖由程序员手动决定哪些模块可以共用同一内存区；交换由操作系统把整个进程换入换出；虚拟内存则按页/段把当前不用的部分留在外存，用户视角下的逻辑地址空间可以远大于物理内存。</p>
<p><span>易错</span></p>
<ol>
<li>“内存扩充”不意味着物理内存容量增加，也不意味着程序运行一定更快。访问外存会带来延迟，分配不当还会引起抖动。</li>
<li>保护与地址转换是两个层面：缺页、越界、权限错误可能都被笼统称为“内存访问异常”，但触发条件不同。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li><strong>选择题</strong>：给出一个机制，要求判断属于分配、保护、重定位还是扩充。抓住“是否有地址映射”这一核心：重定位一定涉及地址转换；保护不一定重定位，例如界地址检查；扩充强调透明地扩大可用空间。</li>
<li><strong>综合题</strong>：通常会让考生先描述地址转换，再补充保护位检查。完整踩分顺序是：解析逻辑地址→检查合法性/权限→取得物理基址或页框号→计算物理地址→访问控制检查。</li>
</ul>
<h4>1.1.2 覆盖与交换</h4>
<p><strong>覆盖解决“程序太大、但同一时刻不会同时使用所有模块”的问题；交换解决“内存中并发进程太多”的问题。</strong> 前者是模块级，后者是进程级。</p>
<p>覆盖的典型结构是树形调用关系：根模块常驻，调用 A 时装入 A，调用 B 时装入 B，A 与 B 可共享覆盖区。程序员必须向系统说明覆盖关系，系统不分析程序语义。优点是能用较小内存运行较大程序；缺点是编程复杂、覆盖调入仍有时间开销。</p>
<p>交换是由操作系统把暂时不能运行的进程完整移出到外存交换区，需要时再换入。可交换的通常是私有数据、堆栈、页表等，而共享代码只要未被修改通常不需要重复换出。进程换入时最好回到原物理位置；若不能，就必须采用动态重定位。</p>
<p>设交换出去时写盘时间为 $T_{out}$，换入读盘时间为 $T_{in}$，额外调度与拷贝开销为 $T_{ov}$。交换一个进程的大致时间为：</p>
$$
T_{swap}=T_{out}+T_{in}+T_{ov}
$$
<p>若进程大小为 $S$，磁盘持续传输率为 $R$，且不考虑寻道和旋转：</p>
$$
T_{swap}\approx 2S/R+T_{ov}
$$
<p><strong>例题：进程大小为 8 MB，交换磁盘持续读写速率均为 40 MB/s，额外控制开销 2 ms，忽略寻道和旋转，求完整换出再换入的时间。</strong></p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>数据量</th>
<th>速率</th>
<th>时间</th>
</tr>
</thead>
<tbody>
<tr>
<td>换出</td>
<td>8 MB</td>
<td>40 MB/s</td>
<td>0.2 s</td>
</tr>
<tr>
<td>换入</td>
<td>8 MB</td>
<td>40 MB/s</td>
<td>0.2 s</td>
</tr>
<tr>
<td>控制开销</td>
<td>—</td>
<td>—</td>
<td>0.002 s</td>
</tr>
<tr>
<td><strong>合计</strong></td>
<td>—</td>
<td>—</td>
<td><strong>0.402 s</strong></td>
</tr>
</tbody>
</table></div>
<p><span>易错</span></p>
<ol>
<li>交换的对象是进程或进程的一部分，不是单个页；虚拟内存通常以页为单位按需调入。</li>
<li>换出不等于进程终止。换出后 PCB 通常仍在内存；进程状态变为就绪/挂起，换入后仍应从中断点继续。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题判断覆盖和交换的作用层次。关键词是“模块共用区”对应覆盖，“整个进程换入换出”对应交换。</li>
<li>计算题代入公式即可，但必须区分 MB/s 与 Mb/s、注意 ms 与 s 的单位换算。</li>
</ul>
<h4>1.1.3 内部碎片与外部碎片</h4>
<p><strong>碎片是指已经分配给系统、却不能有效使用的小块空闲内存。</strong> 内部碎片位于已分配区域内部，外部碎片位于已分配区域之间。</p>
<p>内部碎片：分配给进程的区域大于实际需要，剩余部分位于分配区内部。例如页面大小为 4 KB，进程只需要 1 字节，仍会占满最后一页中的 4 KB，未使用的部分即内部碎片。</p>
<p>外部碎片：存在足够总量的空闲空间，但被已分配区切散成若干小块，没有一块足以满足新请求。连续分配特别容易产生外部碎片。</p>
<div><table>
<thead>
<tr>
<th>项目</th>
<th>内部碎片</th>
<th>外部碎片</th>
</tr>
</thead>
<tbody>
<tr>
<td>所在位置</td>
<td>已分配区域内部</td>
<td>已分配区域之间</td>
</tr>
<tr>
<td>能否立即分配给另一进程</td>
<td>不能，因为已随原分配一并给出</td>
<td>单块可能太小，合并后可能可以</td>
</tr>
<tr>
<td>典型机制</td>
<td>固定分区、分页、段页式</td>
<td>动态分区、分段</td>
</tr>
<tr>
<td>解决方法</td>
<td>缩小分配单位、合并为页</td>
<td>紧凑、空闲链表合并、分页</td>
</tr>
</tbody>
</table></div>
<p>设分区大小为 $P_i$，进程实际需求为 $R_i$，则内部碎片为 $I_i=P_i-R_i$。所有已分配区内部碎片之和：</p>
$$
I=\sum_{i=1}^{n}(P_i-R_i)
$$
<p>外部碎片不能用一个简单公式概括，必须根据空闲区链表逐项判断。它衡量的是“当前无法被下一次请求使用的空间”。</p>
<p><span>易错</span></p>
<ol>
<li>分页只有内部碎片，但页表本身会占用额外内存；不能说“分页没有任何额外开销”。</li>
<li>分段会产生外部碎片，但不是每段末尾都有内部碎片；段按逻辑长度分配，一般段内没有被迫补齐的内部碎片。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>给一组分区和请求，要求分别统计两种碎片。</li>
<li>判断某种机制主要产生哪种碎片。原则：固定单位分配常产生内部碎片；动态切分后留下零散空隙常产生外部碎片。</li>
</ul>
<h3>1.2 连续分配管理方式</h3>
<h4>1.2.1 单一连续分配</h4>
<p><strong>单一连续分配把内存分成系统区和用户区，同一时间只运行一个用户程序。</strong> 它最简单，但无法实现多道程序，内存利用率低。</p>
<p>用户程序装入固定的用户区，逻辑地址通常等于物理地址，或使用一个固定的重定位寄存器。内存保护可用界地址寄存器：若逻辑地址超过用户区上限，则产生越界异常。</p>
<p>设用户区范围为 $[B,B+L)$，访问地址为 $A$，重定位基址为 $B$。物理地址为：</p>
$$
P=B+A
$$
<p>保护条件是：</p>
$$
0\le A&lt;L
$$
<p>若采用绝对地址，保护条件就是 $B\le P&lt;B+L$。</p>
<p><strong>例题：内存 0～64 KB，系统区占 0～8 KB，用户区为 8～64 KB。逻辑地址 5000，求物理地址；逻辑地址 60000 是否合法？</strong></p>
<div><table>
<thead>
<tr>
<th>项目</th>
<th>计算</th>
</tr>
</thead>
<tbody>
<tr>
<td>基址 $B$</td>
<td>8 KB = 8192</td>
</tr>
<tr>
<td>逻辑地址 $A$</td>
<td>5000</td>
</tr>
<tr>
<td>物理地址</td>
<td>8192 + 5000 = 13192</td>
</tr>
<tr>
<td>用户区长度</td>
<td>64 KB − 8 KB = 56 KB = 57344</td>
</tr>
<tr>
<td>60000 判断</td>
<td>60000 &lt; 57344，越界</td>
</tr>
</tbody>
</table></div>
<p>因此 5000 映射为 13192；60000 越界。</p>
<p><span>易错</span></p>
<ol>
<li>单一连续并非“完全没有重定位”：只要系统区和用户区分开，装入时就有基址偏移。</li>
<li>不能把用户程序可用内存算成整个 64 KB；系统区必须扣除。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题判断其是否支持多道、是否产生碎片、是否需要重定位。</li>
<li>综合题先判断地址合法性，再算物理地址；越界时不能继续相加。</li>
</ul>
<h4>1.2.2 固定分区分配</h4>
<p><strong>固定分区把内存预先划分成若干大小固定的分区，每个分区一次装入一个进程。</strong> 实现简单、保护容易，但小进程会浪费分区尾部空间。</p>
<p>分区可以大小相等，也可以不等。系统维护一张分区说明表：</p>
<div><table>
<thead>
<tr>
<th>分区号</th>
<th>起始地址</th>
<th>大小</th>
<th>状态</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>0 KB</td>
<td>16 KB</td>
<td>已分配</td>
</tr>
<tr>
<td>2</td>
<td>16 KB</td>
<td>32 KB</td>
<td>空闲</td>
</tr>
<tr>
<td>3</td>
<td>48 KB</td>
<td>64 KB</td>
<td>空闲</td>
</tr>
</tbody>
</table></div>
<p>分配时按顺序找第一个足够且空闲的分区；回收时把对应表项改回空闲。由于分区边界固定，不需要复杂合并。</p>
<p>设第 $i$ 个分区起始地址为 $B_i$，长度为 $L_i$，进程大小为 $R$。若能装入：</p>
$$
R\le L_i
$$
<p>内部碎片为：</p>
$$
I_i=L_i-R
$$
<p><strong>例题：固定分区为 16 KB、32 KB、64 KB，依次有进程 10 KB、30 KB、60 KB。列出分配与碎片。</strong></p>
<div><table>
<thead>
<tr>
<th>进程</th>
<th>选择分区</th>
<th>分配大小</th>
<th>内部碎片</th>
</tr>
</thead>
<tbody>
<tr>
<td>10 KB</td>
<td>16 KB</td>
<td>16 KB</td>
<td>6 KB</td>
</tr>
<tr>
<td>30 KB</td>
<td>32 KB</td>
<td>32 KB</td>
<td>2 KB</td>
</tr>
<tr>
<td>60 KB</td>
<td>64 KB</td>
<td>64 KB</td>
<td>4 KB</td>
</tr>
<tr>
<td><strong>合计</strong></td>
<td>—</td>
<td>—</td>
<td><strong>12 KB</strong></td>
</tr>
</tbody>
</table></div>
<p>若进程 65 KB 到达，则没有单个分区可容纳，即使总空闲量足够也无法分配，这就是固定分区对大进程和空间利用率的限制。</p>
<p><span>易错</span></p>
<ol>
<li>固定分区主要产生内部碎片；但如果采用大小不等的分区，剩余大分区也可能因无人匹配而成为不可用空间，不能把所有空闲空间都误算成“外部碎片”。</li>
<li>“空闲总量足够”不等于“可以分配”，必须看单个分区是否足够。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题识别固定分区特征。</li>
<li>填空题填分区表状态、计算内部碎片。</li>
<li>应用题要求分析大进程为何无法装入。</li>
</ul>
<h4>1.2.3 动态分区：四种适应算法</h4>
<p><strong>动态分区根据进程实际需要切分空闲区，因此不会产生固定分区那样的内部碎片，但反复分配回收会产生外部碎片。</strong> 四种适应算法只在“从多个足够空闲区中选择哪一个”上不同。</p>
<p>设空闲区按地址排序为 $F_1,F_2,\ldots,F_n$，大小为 $S_i$，请求为 $R$。候选集合为：</p>
$$
C=\{F_i\mid S_i\ge R\}
$$
<p>四种算法分别选择：</p>
<ul>
<li><strong>首次适应（First Fit）</strong>：从低地址开始，选第一个 $F_i\in C$。</li>
<li><strong>最佳适应（Best Fit）</strong>：选 $\min_{F_i\in C}S_i$，通常要求空闲区按大小升序。</li>
<li><strong>最坏适应（Worst Fit）</strong>：选 $\max_{F_i\in C}S_i$，通常要求空闲区按大小降序。</li>
<li><strong>邻近适应（Next Fit）</strong>：从上一次分配结束的位置继续循环查找第一个足够分区。</li>
</ul>
<p>剩余空闲区处理方法：若剩余部分仍能构成有效空闲区，则更新其起始地址和大小；否则整块分配。一般教材默认“分割后剩余部分仍保留为空闲区”。</p>
<p><strong>例题：初始空闲区按地址为 100 KB、500 KB、200 KB、300 KB。请求序列 212 KB、417 KB、112 KB、98 KB。分别用首次、最佳、最坏、邻近适应模拟。假设每次分割后剩余部分仍保留，本题只讨论首次适应。</strong></p>
<p>初始空闲表：</p>
<div><table>
<thead>
<tr>
<th>空闲区</th>
<th>起始地址</th>
<th>大小</th>
</tr>
</thead>
<tbody>
<tr>
<td>F1</td>
<td>1000</td>
<td>100 KB</td>
</tr>
<tr>
<td>F2</td>
<td>2000</td>
<td>500 KB</td>
</tr>
<tr>
<td>F3</td>
<td>5000</td>
<td>200 KB</td>
</tr>
<tr>
<td>F4</td>
<td>7000</td>
<td>300 KB</td>
</tr>
</tbody>
</table></div>
<p><strong>首次适应模拟表：</strong></p>
<div><table>
<thead>
<tr>
<th>请求</th>
<th>选择</th>
<th>剩余空间</th>
<th>分割后空闲区</th>
<th>分配地址</th>
</tr>
</thead>
<tbody>
<tr>
<td>212 KB</td>
<td>F2</td>
<td>500−212=288 KB</td>
<td>2000+212=2212，288 KB</td>
<td>2000</td>
</tr>
<tr>
<td>417 KB</td>
<td>无</td>
<td>100、288、200、300 均不足</td>
<td>失败</td>
<td>—</td>
</tr>
<tr>
<td>112 KB</td>
<td>F4</td>
<td>300−112=188 KB</td>
<td>7000+112=7112，188 KB</td>
<td>7000</td>
</tr>
<tr>
<td>98 KB</td>
<td>F1</td>
<td>100−98=2 KB</td>
<td>1000+98=1098，2 KB</td>
<td>1000</td>
</tr>
</tbody>
</table></div>
<p>注意，首次适应只看地址顺序，不把 300 KB 和 200 KB 合并。417 KB 请求失败，因为剩余空闲总量是 100+288+200+188=776 KB，但没有任何单块达到 417 KB。</p>
<p><strong>四种算法碎片分析表：</strong></p>
<div><table>
<thead>
<tr>
<th>算法</th>
<th>选择依据</th>
<th>优点</th>
<th>缺点</th>
<th>主要碎片类型</th>
</tr>
</thead>
<tbody>
<tr>
<td>首次适应</td>
<td>地址最低的足够块</td>
<td>高地址大块保留，低地址容易碎片化</td>
<td>低地址多次分割后形成大量小碎片</td>
<td>外部碎片</td>
</tr>
<tr>
<td>最佳适应</td>
<td>满足要求的最小块</td>
<td>表面最省空间</td>
<td>极易留下难以利用的极小碎片</td>
<td>外部碎片</td>
</tr>
<tr>
<td>最坏适应</td>
<td>满足要求的最大块</td>
<td>剩余块仍较大，便于后续使用</td>
<td>大块快速消耗</td>
<td>外部碎片</td>
</tr>
<tr>
<td>邻近适应</td>
<td>从上一位置继续</td>
<td>空闲区使用较均匀</td>
<td>可能跳过前段并留下无法利用的组合</td>
<td>外部碎片</td>
</tr>
</tbody>
</table></div>
<p><span>易错</span></p>
<ol>
<li>最佳适应并不“最佳”：它最小化当前剩余碎片，却容易制造大量极小块。</li>
<li>邻近适应不是“找地址最小块”，而是从上次结束位置开始循环；它与首次适应的差别仅在搜索起点。</li>
<li>所有算法面对同一请求时可能都失败，原因是外部碎片，而不是算法实现错误。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>手工模拟题：必须写出每步选择的块、分割后起始地址和剩余大小。</li>
<li>综合题常问“为什么总空闲足够却分配失败”，答案是没有连续足够块，应触发合并或紧凑。</li>
</ul>
<h4>1.2.4 紧凑与动态重定位</h4>
<p><strong>紧凑把分散的已用内存搬到一起，合并空闲区；动态重定位保证移动后程序仍能正确执行。</strong> 两者合起来才能解决外部碎片。</p>
<p>紧凑通常由操作系统完成：暂停相关进程，把各占用区向一端移动，同时更新页表/基址寄存器/界地址寄存器和重定位信息。设移动的数据总量为 $M$，内存复制带宽为 $B$，额外映射更新时间为 $T_{fix}$，则：</p>
$$
T_{compact}\approx M/B+T_{fix}
$$
<p>紧凑后，若原物理地址为 $P$，新基址为 $B'$，旧基址为 $B$，重定位后的地址为：</p>
$$
P'=B'+(P-B)
$$
<p>若该地址由逻辑地址 $A$ 经 $P=B+A$ 得到，则移动后只要把基址从 $B$ 改为 $B'$，物理地址自动变为 $B'+A$。</p>
<p><strong>例题：进程逻辑地址 5000，旧基址 20000，紧凑后基址变为 8000。求移动后的物理地址，并说明为何必须修改寄存器。</strong></p>
$$
P'=8000+5000=13000
$$
<p>若仍用旧基址，会得到 25000，指向错误区域。所以“移动内存内容”必须配合“修改重定位信息”，缺一不可。</p>
<p>紧凑算法可概括如下：</p>
<pre class="code"><span>C</span><code><span>for</span> (每个已分配区 p) {
    新起始地址 = 当前空闲区起点;
    复制 p 的全部数据到新起始地址;
    更新 p-&gt;基址 = 新起始地址;
    更新重定位表或页表/段表;
    更新全局空闲区起点 = 新起始地址 + p-&gt;长度;
}
合并所有分散空闲区为一个连续空闲区;</code></pre>
<p><span>易错</span></p>
<ol>
<li>紧凑解决的是外部碎片，不是内部碎片。</li>
<li>正在执行 DMA 或设备直接访问物理地址时不能任意移动；这是紧凑和系统停顿要考虑的问题。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题问紧凑的前提，答案是动态重定位。</li>
<li>计算题给出移动量、带宽、进程数，要求估算紧凑开销并说明为什么动态重定位不可缺少。</li>
</ul>
<h3>1.3 基本页式管理</h3>
<h4>1.3.1 页面、页框与页表项字段</h4>
<p><strong>分页把进程逻辑空间等分为页面，把物理内存等分为同样大小的页框。</strong> 页面是逻辑单位，页框是物理单位；两者大小相同，从而实现离散装入。</p>
<p>页面大小 $P$ 通常是 2 的整数次幂，例如 4 KB。若逻辑地址共 $n$ 位，页面大小 $P=2^m$ 字节，则低 $m$ 位是页内偏移，高 $n-m$ 位是页号。</p>
<p>基本页表项至少需要页框号。请求分页还会增加状态位、修改位、访问位、外存地址等。</p>
<div><table>
<thead>
<tr>
<th>字段</th>
<th>含义</th>
</tr>
</thead>
<tbody>
<tr>
<td>页框号</td>
<td>页面对应的物理页框</td>
</tr>
<tr>
<td>有效位/存在位</td>
<td>页面是否已在物理内存</td>
</tr>
<tr>
<td>访问位/引用位</td>
<td>页面近期是否被访问，供置换参考</td>
</tr>
<tr>
<td>修改位/脏位</td>
<td>页面是否被修改，决定换出时是否写回</td>
</tr>
<tr>
<td>读/写/执行权限位</td>
<td>控制访问方式</td>
</tr>
<tr>
<td>外存地址</td>
<td>页面在外存交换区的位置</td>
</tr>
</tbody>
</table></div>
<p>设逻辑地址为 $A$，页面大小为 $P$：</p>
$$
p=\lfloor A/P\rfloor,\qquad w=A\bmod P
$$
<p>页表长度必须覆盖全部逻辑页：</p>
$$
\text{页数}=\lceil \text{逻辑地址空间大小}/P\rceil
$$
<p><strong>例题：逻辑地址 32 位，页面大小 4 KB，求页号和偏移位数。</strong></p>
$$
4\text{ KB}=2^{12},\quad m=12
$$
<p>页内偏移占 12 位，页号占 $32-12=20$ 位，最多有 $2^{20}$ 个页面。</p>
<p><span>易错</span></p>
<ol>
<li>页面与页框大小一定相等；但页面数量与页框数量不必相等。</li>
<li>页表项大小通常不等于页面大小。页表通常按“项”组织，每个项只保存若干字段。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>根据地址位数和页面大小计算页号/偏移位数。</li>
<li>给出页表项字段，要求解释缺页、写回、共享保护分别使用哪些位。</li>
</ul>
<h4>1.3.2 逻辑地址结构与地址转换</h4>
<p><strong>页式地址转换分为“拆地址、查页表、拼物理地址”三步，越界检查发生在查表之前。</strong></p>
<p>设逻辑地址 $A$，页号 $p$，页内偏移 $w$，页表项中的页框号为 $f$：</p>
$$
p=\lfloor A/P\rfloor,\quad w=A\bmod P
$$
$$
\text{物理地址}=f\times P+w
$$
<p>越界条件为：</p>
$$
p\ge \text{页表长度}
$$
<p><strong>完整例题：页面大小 1 KB，页表为 0→5、1→3、2→8、3→6。求逻辑地址 2500 对应的物理地址。</strong></p>
$$
P=1024
$$
$$
p=\lfloor2500/1024\rfloor=2,\qquad w=2500\bmod1024=452
$$
$$
f=8
$$
$$
\text{物理地址}=8\times1024+452=8644
$$
<p>验算：</p>
$$
2\times1024+452=2500,\qquad 8\times1024+452=8644
$$
<pre class="code"><span>C</span><code>#define PAGE_SIZE <span>1024</span>

<span>int</span> logical_to_physical(<span>int</span> addr, <span>int</span> page_table[], <span>int</span> table_len) {
    <span>int</span> p = addr / PAGE_SIZE;
    <span>int</span> w = addr % PAGE_SIZE;
    <span>if</span> (p &lt; <span>0</span> || p &gt;= table_len) {
        trigger_trap(ADDRESS_OUT_OF_BOUNDS);
    }
    <span>int</span> f = page_table[p];
    <span>return</span> f * PAGE_SIZE + w;
}</code></pre>
<p><span>易错</span></p>
<ol>
<li>越界检查必须先做；页表只覆盖合法页号，访问越界页号会访问到非法项。</li>
<li>页表项中的“块号”就是页框号，不是字节地址；最终必须乘页面大小再加偏移。</li>
<li>没有快表时，访问一次数据需要两次访存：一次访问页表，一次访问数据。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题常把页号除错、把偏移直接当物理地址，或漏乘页大小。</li>
<li>综合题先求页号和偏移，再查表，最后拼地址；若页号超过页表长度，立即判越界。</li>
</ul>
<h4>1.3.3 页表基址寄存器、快表与有效访问时间</h4>
<p><strong>页表基址寄存器保存当前进程页表的起始物理地址，快表用于缓存最近使用的页表项。</strong></p>
<p>进程切换时，系统把新进程的页表基址装入页表基址寄存器。逻辑地址中的页号作为页表内部索引：</p>
$$
\text{页表项地址}=\text{PTBR}+p\times e
$$
<p>其中 $e$ 为页表项大小。</p>
<p>TLB 命中时，页表项从 TLB 直接获得，可省去一次页表访存。TLB 未命中时，访问内存页表，再把项装入 TLB。命中率 $h$ 表示访问 TLB 且命中的比例。</p>
<p>设：</p>
<ul>
<li>$t_m$：访问一次物理内存所需时间；</li>
<li>$t_t$：访问 TLB 所需时间；</li>
<li>$t_{pt}$：页表装入或更新等额外开销；</li>
<li>$h$：TLB 命中率。</li>
</ul>
<p>若访问数据前必须先访问 TLB，则平均有效访问时间：</p>
$$
EAT=h(t_t+t_m)+(1-h)(t_t+t_m+t_{pt}+t_m)
$$
<p>若 TLB 访问与页表访问硬件上并行，则命中路径可写成 $t_m$，不同教材会采用不同近似。408 综合题中最稳妥的做法是<strong>显式写出自己的访存模型</strong>。</p>
<p>常见简化模型把 TLB 访问时间并入一次内存访问，得到：</p>
$$
EAT=h\times t_m+(1-h)\times2t_m
$$
<p><strong>例题：内存访问时间 100 ns，TLB 访问 20 ns，TLB 命中率 90%，未命中时再访问内存页表并装入 TLB。采用顺序模型。</strong></p>
<p>命中路径：TLB + 数据访存 = 20 + 100 = 120 ns。</p>
<p>未命中路径：TLB + 页表访存 + 装入 + 数据访存 = 20 + 100 + 20 + 100 = 240 ns。</p>
$$
EAT=0.9\times120+0.1\times240=108+24=132\text{ ns}
$$
<p>若使用简化模型：</p>
$$
EAT=0.9\times100+0.1\times200=90+20=110\text{ ns}
$$
<p>两个结果不同，是因为前者单独计算了 TLB 时间。解题时必须先说明采用哪一种模型，不能混用。</p>
<p><span>易错</span></p>
<ol>
<li>TLB 未命中通常仍是两次访存，而不是一次。TLB 命中才是一次。</li>
<li>TLB 容量远小于完整页表，不能把 TLB 当成整个页表。</li>
<li>命中率越高，EAT 越接近一次内存访问，但不可能完全等于 TLB 访问加数据访问的精确模型值。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题常比较 EAT 表达式。核心是命中次数与未命中次数。</li>
<li>计算题给出命中率、内存时间和 TLB 时间，要求推导 EAT；必须列公式、代值、写单位。</li>
</ul>
<h4>1.3.4 多级页表与页表大小</h4>
<p><strong>多级页表把巨大的一级页号再拆成多级索引，以“按需分配中间页表”避免为所有虚拟页连续分配页表。</strong></p>
<p>设逻辑地址为 $n$ 位，页面大小 $P=2^m$，页表项大小为 $e$。若一级页表有 $N$ 项，则：</p>
$$
N=2^{n-m}
$$
<p>一级页表大小为：</p>
$$
S=N\times e
$$
<p>若每级页表必须装在一个页面内，则该页表最多容纳：</p>
$$
k=P/e
$$
<p>项，因此每级索引占 $\lceil\log_2 k\rceil$ 位。</p>
<p><strong>例题：32 位系统，页面 4 KB，页表项 4 字节。求一级页表大小；若采用两级页表，每级页表不超过一页，求各级索引位数。</strong></p>
<p>一级页数：</p>
$$
2^{32}/2^{12}=2^{20}
$$
<p>一级页表大小：</p>
$$
2^{20}\times4\text{ B}=4\text{ MB}
$$
<p>每个页表可容纳：</p>
$$
2^{12}/2^2=2^{10}=1024
$$
<p>项，所以每级索引占 10 位。剩余 12 位为页内偏移，两级页号共 20 位，正好每级 10 位。</p>
<pre class="code"><span>C</span><code>#define PAGE_BITS <span>12</span>
#define LEVEL_BITS <span>10</span>

uint32_t walk_two_level(uint32_t addr, PTE *pdir) {
    uint32_t p1 = (addr &gt;&gt; (PAGE_BITS + LEVEL_BITS)) &amp; 0x3FF;
    uint32_t p2 = (addr &gt;&gt; PAGE_BITS) &amp; 0x3FF;
    uint32_t off = addr &amp; 0xFFF;
    PTE *table = phys_to_virt(pdir[p1].frame &lt;&lt; PAGE_BITS);
    <span>if</span> (!pdir[p1].valid || !table[p2].valid) {
        page_fault(addr);
    }
    <span>return</span> (table[p2].frame &lt;&lt; PAGE_BITS) | off;
}</code></pre>
<p><span>易错</span></p>
<ol>
<li>多级页表只是降低页表连续占用的内存，并不会减少虚拟地址空间大小。</li>
<li>每级页表“有多少项”与“占用多少字节”不同；要乘页表项大小。</li>
<li>两级页表访问数据需要三次访存：顶级页目录、次级页表、数据；若考虑 TLB 命中可减少。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>计算题要求算页表大小、各级位数、最大进程数可容纳多少页表。</li>
<li>综合题把多级页表与 TLB、缺页结合，逐层说明访存次数。</li>
</ul>
<h4>1.3.5 页共享与保护</h4>
<p><strong>页共享让多个进程映射到同一个物理页框，保护则保证共享后仍遵守只读、只执行等规则。</strong></p>
<p>共享代码页可设置多个页表项指向同一页框。由于页表项中有权限位，共享库代码通常设置只读/可执行；若某个进程需要写，则通常通过写时复制建立独立副本，而不能与所有共享者共同修改。</p>
<p>保护检查与地址转换同时完成。若页表项权限为只读，而程序执行写操作，即使页存在也会产生保护异常。</p>
<div><table>
<thead>
<tr>
<th>机制</th>
<th>实现</th>
<th>主要用途</th>
<th>风险</th>
</tr>
</thead>
<tbody>
<tr>
<td>共享只读页</td>
<td>多个页表项指向同一页框</td>
<td>共享代码、共享库</td>
<td>不应允许共享写</td>
</tr>
<tr>
<td>写时复制</td>
<td>初映射为只读，写时复制</td>
<td>进程创建、私有数据</td>
<td>首次写需要额外分配</td>
</tr>
<tr>
<td>权限位</td>
<td>读/写/执行组合</td>
<td>隔离与保护</td>
<td>权限错误会产生异常</td>
</tr>
</tbody>
</table></div>
<p><strong>例题：进程 A、B 共享代码页框 7，各自页表项为 A:第 2 页→7，B:第 5 页→7。代码页只读。若 B 试图写入该页，会发生什么？</strong></p>
<p>由于页表项权限为只读，写操作触发保护异常，而不是修改 A 和 B 共享的代码。若这是可写的私有数据，操作系统会创建该页的副本，让 B 映射到新页框，再重试写操作。</p>
<p><span>易错</span></p>
<ol>
<li>共享只读页与写时复制是不同的机制。前者一直共用，后者在首次写时分离。</li>
<li>共享页的物理页框相同，并不意味着逻辑地址相同。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题要求区分共享、写时复制、私有映射。</li>
<li>综合题判断某一写操作会影响哪些进程，关键看是否共享写权限及是否写时复制。</li>
</ul>
<h3>1.4 段式管理</h3>
<h4>1.4.1 段表、地址转换与越界检查</h4>
<p><strong>分段按程序逻辑单位划分，每段长度可变；段表保存段基址、段长和权限。</strong></p>
<p>逻辑地址是二维的 $(s,w)$：段号 $s$ 和段内偏移 $w$。段表项至少包含基址 $B_s$ 与段长 $L_s$。转换条件是：</p>
$$
0\le w&lt;L_s
$$
<p>物理地址为：</p>
$$
P=B_s+w
$$
<p>若 $s$ 超过段表长度，或 $w\ge L_s$，均触发越界中断。</p>
<p><strong>例题：段表如下，访问 (段号, 偏移) = (1,1500)。</strong></p>
<div><table>
<thead>
<tr>
<th>段号</th>
<th>基址</th>
<th>段长</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>1200</td>
<td>800</td>
</tr>
<tr>
<td>1</td>
<td>5600</td>
<td>2000</td>
</tr>
<tr>
<td>2</td>
<td>9000</td>
<td>1500</td>
</tr>
</tbody>
</table></div>
$$
1500&lt;2000
$$
<p>所以：</p>
$$
P=5600+1500=7100
$$
<p>若访问 (2,1500)，因 1500≥1500，触发越界；若访问 (3,0)，段号越界。</p>
<pre class="code"><span>C</span><code><span>typedef</span> <span>struct</span> { <span>int</span> base, length, r, w, x; } Segment;

<span>int</span> seg_translate(<span>int</span> s, <span>int</span> w, Segment table[], <span>int</span> len) {
    <span>if</span> (s &lt; <span>0</span> || s &gt;= len) trap(SEGMENT_NUMBER_FAULT);
    <span>if</span> (w &lt; <span>0</span> || w &gt;= table[s].length) trap(SEGMENT_LENGTH_FAULT);
    <span>return</span> table[s].base + w;
}</code></pre>
<p><span>易错</span></p>
<ol>
<li>分段的偏移是“小于段长”，不是“小于等于”。</li>
<li>段号和页号都从 0 开始编号，但段长度可变，页长度固定。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题要求指出分段与分页地址结构差异。</li>
<li>计算题先做越界检查，再算基址加偏移；必须先检查后转换。</li>
</ul>
<h4>1.4.2 分段与分页的完整对比</h4>
<div><table>
<thead>
<tr>
<th>维度</th>
<th>分页</th>
<th>分段</th>
<th>段页式</th>
</tr>
</thead>
<tbody>
<tr>
<td>划分依据</td>
<td>固定大小、对用户透明</td>
<td>逻辑模块、对用户可见</td>
<td>先按段，段内再分页</td>
</tr>
<tr>
<td>地址结构</td>
<td>一维页号＋偏移</td>
<td>二维段号＋段内偏移</td>
<td>段号＋页号＋页内偏移</td>
</tr>
<tr>
<td>碎片</td>
<td>有内部碎片</td>
<td>有外部碎片</td>
<td>有内部碎片</td>
</tr>
<tr>
<td>共享保护</td>
<td>按页，粒度固定</td>
<td>按逻辑段，自然</td>
<td>通常按段及页权限结合</td>
</tr>
<tr>
<td>物理连续性</td>
<td>页框可离散</td>
<td>整段通常连续</td>
<td>页面离散</td>
</tr>
<tr>
<td>访存次数</td>
<td>基本分页两次；多级更多</td>
<td>两次</td>
<td>无 TLB 时三次</td>
</tr>
<tr>
<td>主要优点</td>
<td>无外部碎片、离散分配</td>
<td>模块化、共享、保护、动态增长</td>
<td>兼顾两者</td>
</tr>
</tbody>
</table></div>
<p><span>易错</span></p>
<ol>
<li>分页不产生外部碎片，但不能说分页完全没有碎片。</li>
<li>分段便于共享，是因为段具有逻辑意义；页通常不具有程序模块语义。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>表格填空是高频选择题型。</li>
<li>综合题要求根据“是否有外部碎片、是否一维、是否便于共享”选择管理方式。</li>
</ul>
<h3>1.5 段页式管理</h3>
<h4>1.5.1 地址结构、转换过程与综合例题</h4>
<p><strong>段页式先把程序分成段，再把每个段分成与物理页框等大的页。</strong> 逻辑地址由段号、段内页号和页内偏移组成。</p>
<p>设段号 $s$、段内页号 $p$、页内偏移 $w$。系统先查段表，得到该段页表的基址和段长度/页数；再用 $p$ 查段页表，得到页框号 $f$；最终：</p>
$$
P=f\times P_{size}+w
$$
<p>若段表项有段长，还应检查整个段内地址是否越界；若段页表项有页数，也可直接检查页号。</p>
<p><strong>例题：段号 8 位、段内页号 8 位、页内偏移 12 位；段表项给出页表基址 0x4000；该段页表项中第 3 页映射到页框 9。访问逻辑地址高 8 位为 2、中间 8 位为 3、低 12 位为 500。求物理地址。</strong></p>
<p>页面大小 $2^{12}=4096$。页框号 9，因此：</p>
$$
P=9\times4096+500=36864+500=37364
$$
<p>十六进制：</p>
$$
0x9000+0x1F4=0x91F4
$$
<p>无 TLB 时访问过程：</p>
<ol>
<li>查段表：1 次访存；</li>
<li>查该段页表：1 次访存；</li>
<li>访问数据：1 次访存。</li>
</ol>
<p>共 3 次访存。若段表项已在 CPU 寄存器或高速缓存中，可省去第一次；若页表项在 TLB 中，可省去第二次。</p>
<pre class="code"><span>C</span><code><span>int</span> seg_paged_translate(<span>int</span> s, <span>int</span> p, <span>int</span> w,
                        SegDesc seg_table[], PTE *page_tables[],
                        <span>int</span> page_size) {
    <span>if</span> (s &lt; <span>0</span> || s &gt;= SEG_MAX) trap(SEGMENT_FAULT);
    SegDesc sd = seg_table[s];
    <span>if</span> (p &gt;= sd.page_count) trap(SEGMENT_LENGTH_FAULT);
    PTE *pt = phys_to_virt(sd.page_table_base);
    <span>if</span> (!pt[p].valid) page_fault(s, p);
    <span>return</span> (pt[p].frame &lt;&lt; sd.page_bits) | w;
}</code></pre>
<p><span>易错</span></p>
<ol>
<li>段页式不是两次离散：段与段之间可以不连续，段内页面也可离散。</li>
<li>段页式仍有内部碎片，因为页面内部可能有未使用部分。</li>
<li>“三次访存”是忽略 TLB、Cache 和基本段表缓存后的下限模型。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题问访存次数、碎片类型。</li>
<li>综合题拆三段地址，查段表、页表，最后拼地址。</li>
</ul>
<h3>1.6 虚拟内存</h3>
<h4>1.6.1 局部性原理与请求分页</h4>
<p><strong>局部性原理说明程序在一段时间内只密集访问一小部分地址，因此不需要把所有页长期驻留内存。</strong></p>
<ul>
<li><strong>时间局部性</strong>：刚访问的指令或数据很可能很快再次访问。</li>
<li><strong>空间局部性</strong>：访问某地址后，其邻近地址很可能随后被访问。</li>
</ul>
<p>请求分页只装入当前需要的页面。页表项增加存在位、访问位、修改位和外存块号。当存在位为 0，硬件触发缺页异常。</p>
<div><table>
<thead>
<tr>
<th>请求页表字段</th>
<th>作用</th>
</tr>
</thead>
<tbody>
<tr>
<td>页框号</td>
<td>页面当前驻留的页框</td>
</tr>
<tr>
<td>存在位</td>
<td>是否在内存</td>
</tr>
<tr>
<td>访问位</td>
<td>近似最近使用</td>
</tr>
<tr>
<td>修改位</td>
<td>决定换出是否写回</td>
</tr>
<tr>
<td>权限位</td>
<td>读写执行控制</td>
</tr>
<tr>
<td>外存地址</td>
<td>调页来源</td>
</tr>
</tbody>
</table></div>
<p><span>易错</span></p>
<ol>
<li>局部性只是一种统计规律，不保证所有程序都成立；若工作集超过可用页框，局部性也不能避免抖动。</li>
<li>缺页时页面可能来自文件、共享库、交换区，不必然来自交换分区。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题要求解释局部性；通常用循环、数组顺序访问、栈操作举例。</li>
<li>综合题要求描述请求分页相比基本分页增加哪些字段及机制。</li>
</ul>
<h4>1.6.2 缺页异常完整处理流程</h4>
<p><strong>缺页处理遵循“保留现场—查合法性—分配页框—调页—更新映射—重执行”的顺序。</strong></p>
<ol>
<li>CPU 访问逻辑地址，MMU 查 TLB/页表，发现存在位为 0。</li>
<li>硬件保存当前部分现场并陷入操作系统。</li>
<li>操作系统检查页号、访问权限和后备存储位置。</li>
<li>若非法访问，向进程发送错误，不调页。</li>
<li>若合法，查找空闲页框；无空闲页框则选择牺牲页。</li>
<li>若牺牲页修改位为 1，先写回外存。</li>
<li>把所需页读入页框，等待 I/O 时可调度其他进程。</li>
<li>I/O 完成后更新页表：设置页框号、存在位为 1、修改位为 0、访问位。</li>
<li>恢复现场，重新执行引发缺页的指令。</li>
</ol>
<pre class="code"><span>C</span><code><span>void</span> handle_page_fault(PCB *p, uint32_t addr) {
    uint32_t vpn = addr &gt;&gt; PAGE_BITS;
    PTE *pte = get_pte(p, vpn);
    <span>if</span> (!is_valid_access(p, addr, current_mode)) {
        send_sigsegv(p);
        <span>return</span>;
    }
    Frame *f = get_free_frame();
    <span>if</span> (!f) f = select_victim_frame();
    <span>if</span> (pte-&gt;dirty) write_back(f, pte-&gt;disk_slot);
    disk_read_async(pte-&gt;disk_slot, f, page_fault_done, pte);
    p-&gt;state = BLOCKED;
    schedule();
}

<span>void</span> page_fault_done(PTE *pte, Frame *f) {
    pte-&gt;frame = f-&gt;id;
    pte-&gt;present = <span>1</span>;
    pte-&gt;dirty = <span>0</span>;
    pte-&gt;accessed = <span>1</span>;
    unblock_owner(pte);
}</code></pre>
<p><span>易错</span></p>
<ol>
<li>缺页处理完成后重执行原指令，不是执行下一条指令。</li>
<li>硬件保存的“现场”不一定包含全部通用寄存器；体系结构不同。</li>
<li>不是所有访问非法地址的情况都先分配页框；应先判断地址和权限。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>综合题要求按步骤写出流程，重点写“合法性检查、分配、写回、读入、更新、重执行”。</li>
<li>选择题可能要求判断哪个阶段由硬件完成、哪个由操作系统完成。</li>
</ul>
<h4>1.6.3 缺页率与有效访问时间</h4>
<p><strong>缺页会使一次访存膨胀为多次外存访问，缺页率越高，平均访问时间越长。</strong></p>
<p>设内存访问时间为 $t_m$，缺页异常处理时间（不含页框写回）为 $t_d$，缺页率为 $f$。若缺页时牺牲页一定不需要写回，简化公式为：</p>
$$
EAT=(1-f)t_m+f(t_m+t_d)
$$
<p>更完整地区分干净页与脏页：设缺页中需要写回的比例为 $d$，写回时间为 $t_w$，调入时间为 $t_r$，忽略极短的中断处理：</p>
$$
EAT=(1-f)t_m+f[d(t_w+t_r)+(1-d)t_r]
$$
<p><strong>例题：内存访问 100 ns，缺页处理与调页共 8 ms，其中 30% 的缺页需要写回，写回另需 2 ms。缺页率为 0.1%，求 EAT。</strong></p>
<p>普通缺页时间：</p>
$$
8\text{ ms}
$$
<p>脏页缺页时间：</p>
$$
2+8=10\text{ ms}
$$
<p>平均缺页时间：</p>
$$
0.3\times10+0.7\times8=3+5.6=8.6\text{ ms}
$$
$$
EAT=(1-0.001)\times100\text{ ns}+0.001\times8.6\text{ ms}
$$
$$
=99.9\text{ ns}+8600\text{ ns}=8699.9\text{ ns}
$$
<p>约为 8.70 μs。可见少量缺页也会使平均访存时间增加数十倍。</p>
<p><span>易错</span></p>
<ol>
<li>缺页率必须统一为比例或百分数；0.1% 代入公式时是 0.001。</li>
<li>缺页处理时间远大于内存访问时间，不能忽略。</li>
<li>缺页率与页面置换算法、分配页框数、程序局部性都有关。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>公式推导题先写访存分类，再合并普通访问与缺页。</li>
<li>计算题统一单位，通常把 ms 转换为 ns。</li>
</ul>
<h4>1.6.4 写时复制与内存映射文件</h4>
<p><strong>写时复制延迟数据复制，内存映射文件把文件页直接映射进进程地址空间。</strong></p>
<p>写时复制（Copy-On-Write，COW）：父进程创建子进程时，不立即复制所有页面，而把相关页表项标记为只读且共享。任意一方写时才复制该页。它适合 <code>fork</code> 后可能立即 <code>exec</code> 的场景。</p>
<p>设进程共享 $n$ 个页，其中最终有 $w$ 个页发生写时复制，每页复制时间为 $t_c$。与普通立即复制相比，COW 通常只复制真正发生写的页。</p>
<p>内存映射文件（mmap）把文件的若干页映射到虚拟地址空间。文件页可被多个进程共享；写回可以由系统按脏页策略延迟执行。它与普通 <code>read/write</code> 的区别是：映射后可通过指针直接访问，而不必显式执行系统调用逐次拷贝。</p>
<p><span>易错</span></p>
<ol>
<li>COW 首次写需要分配与复制，并非永远比立即复制快；其优势在于避免无谓复制。</li>
<li>mmap 不保证文件立即全部读入内存；缺页时才可能调入。</li>
<li>私有映射的写通常不影响底层文件；共享映射的写可能写回文件。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题比较 COW、私有映射、共享映射。</li>
<li>综合题说明为何 <code>fork</code> 后逻辑上父子各有完整地址空间，但物理上可共享只读页。</li>
</ul>
<h4>1.6.5 页框分配、驻留集、工作集与抖动</h4>
<p><strong>驻留集是进程当前在内存中的页面集合，工作集是进程最近实际访问的页面集合。分配页框不足会引发抖动。</strong></p>
<p>若分配策略固定，每个进程最多保持 $m_i$ 个页框；若可变，则系统根据缺页频率动态调整。全局置换允许从其他进程夺取页框，局部置换只在当前进程驻留集中选择牺牲页。</p>
<p>工作集可定义为时间窗口 $\Delta$ 内被访问过的页集合：</p>
$$
WS(t)=\{p\mid p\text{ 在 }(t-\Delta,t]\text{ 内被访问过}\}
$$
<p>工作集大小：</p>
$$
w(t)=|WS(t)|
$$
<p>抖动指页框不足时，进程不断换出即将使用的页，CPU 时间大部分消耗在调页。若总页框数为 $M$，各进程工作集为 $w_i$，则不发生抖动的必要条件近似为：</p>
$$
\sum_i w_i\le M
$$
<p>这只是资源需求条件，实际还要考虑全局置换、脏页写回和并发 I/O 竞争。</p>
<p><strong>例题：系统有 4 个进程，当前工作集大小分别为 3、4、2、3 页，总页框 10。判断是否满足上述近似条件。</strong></p>
$$
3+4+2+3=12&gt;10
$$
<p>总需求 12 页，物理页框只有 10 个，按该简化条件不能满足，可能发生抖动。若总页框增加到 13，则 $12\le13$，资源条件满足。</p>
<p>工作集模型要求系统定期检查各进程工作集并调整页框。若缺页率过高，增加页框；若缺页率过低，回收部分页框。</p>
<p><span>易错</span></p>
<ol>
<li>工作集是“一段时间内实际访问的页”，不是进程地址空间大小。</li>
<li>驻留集可以大于或小于工作集；但驻留集长期小于工作集通常是抖动前兆。</li>
<li>全局置换提高单个进程短期命中率，却可能从其他进程夺取页框，导致系统整体不稳定。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题要求识别抖动原因、全局与局部置换差异。</li>
<li>计算题根据工作集和页框数判断是否满足近似条件。</li>
</ul>
<h3>1.7 页面置换算法</h3>
<img/>
<p><em>图 2：同一访问序列、3 个页框时 LRU 缺页最多；OPT 是理论下界，FIFO 存在 Belady 异常风险。Clock 与改进 Clock 结果依赖访问位/修改位的初始设置与扫描规则。数据来源：访问序列 1、2、3、4、1、2、5、1、2、3、4、5。</em></p>
<h4>1.7.1 同一访问序列的 FIFO、OPT、LRU、Clock、改进 Clock、LFU 模拟</h4>
<p><strong>置换算法只在缺页且当前没有空闲页框时选择牺牲页。</strong> 下面统一采用：物理块（页框）数为 3；初始页框为空；访问序列为 1、2、3、4、1、2、5、1、2、3、4、5。</p>
<p>“装入”指首次访问页框时放入；此后该页已在内存，再次访问不缺页。置换次数统计真正发生的换出动作。</p>
<p><strong>FIFO：淘汰最早装入的页。</strong></p>
<div><table>
<thead>
<tr>
<th>访问</th>
<th>页框状态（左=最早）</th>
<th>是否缺页</th>
<th>动作</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>1</td>
<td>是</td>
<td>装入 1</td>
</tr>
<tr>
<td>2</td>
<td>1 2</td>
<td>是</td>
<td>装入 2</td>
</tr>
<tr>
<td>3</td>
<td>1 2 3</td>
<td>是</td>
<td>装入 3</td>
</tr>
<tr>
<td>4</td>
<td>2 3 4</td>
<td>是</td>
<td>淘汰 1</td>
</tr>
<tr>
<td>1</td>
<td>3 4 1</td>
<td>是</td>
<td>淘汰 2</td>
</tr>
<tr>
<td>2</td>
<td>4 1 2</td>
<td>是</td>
<td>淘汰 3</td>
</tr>
<tr>
<td>5</td>
<td>1 2 5</td>
<td>是</td>
<td>淘汰 4</td>
</tr>
<tr>
<td>1</td>
<td>1 2 5</td>
<td>否</td>
<td>命中</td>
</tr>
<tr>
<td>2</td>
<td>1 2 5</td>
<td>否</td>
<td>命中</td>
</tr>
<tr>
<td>3</td>
<td>2 5 3</td>
<td>是</td>
<td>淘汰 1</td>
</tr>
<tr>
<td>4</td>
<td>5 3 4</td>
<td>是</td>
<td>淘汰 2</td>
</tr>
<tr>
<td>5</td>
<td>5 3 4</td>
<td>否</td>
<td>命中</td>
</tr>
</tbody>
</table></div>
<p>FIFO 缺页 9 次，置换 6 次，缺页率 $9/12=75\%$。</p>
<p><strong>OPT：淘汰未来最晚使用的页。</strong></p>
<div><table>
<thead>
<tr>
<th>访问</th>
<th>页框状态</th>
<th>是否缺页</th>
<th>动作</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>1</td>
<td>是</td>
<td>装入 1</td>
</tr>
<tr>
<td>2</td>
<td>1 2</td>
<td>是</td>
<td>装入 2</td>
</tr>
<tr>
<td>3</td>
<td>1 2 3</td>
<td>是</td>
<td>装入 3</td>
</tr>
<tr>
<td>4</td>
<td>1 2 4</td>
<td>是</td>
<td>3 未来最晚</td>
</tr>
<tr>
<td>1</td>
<td>1 2 4</td>
<td>否</td>
<td>命中</td>
</tr>
<tr>
<td>2</td>
<td>1 2 4</td>
<td>否</td>
<td>命中</td>
</tr>
<tr>
<td>5</td>
<td>2 4 5</td>
<td>是</td>
<td>1 未来不再用</td>
</tr>
<tr>
<td>1</td>
<td>1 4 5</td>
<td>是</td>
<td>2 未来最晚</td>
</tr>
<tr>
<td>2</td>
<td>1 2 5</td>
<td>是</td>
<td>4 未来最晚</td>
</tr>
<tr>
<td>3</td>
<td>1 2 3</td>
<td>是</td>
<td>5 未来最晚</td>
</tr>
<tr>
<td>4</td>
<td>1 3 4</td>
<td>是</td>
<td>2 未来不再用</td>
</tr>
<tr>
<td>5</td>
<td>3 4 5</td>
<td>否</td>
<td>命中</td>
</tr>
</tbody>
</table></div>
<p>OPT 缺页 9 次。注意，OPT 必须有完整未来序列；实际系统无法预知未来，因此它是理论下界。</p>
<p><strong>LRU：淘汰最久未使用的页。</strong></p>
<div><table>
<thead>
<tr>
<th>访问</th>
<th>页框状态（左=最久）</th>
<th>是否缺页</th>
<th>动作</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>1</td>
<td>是</td>
<td>装入 1</td>
</tr>
<tr>
<td>2</td>
<td>1 2</td>
<td>是</td>
<td>装入 2</td>
</tr>
<tr>
<td>3</td>
<td>1 2 3</td>
<td>是</td>
<td>装入 3</td>
</tr>
<tr>
<td>4</td>
<td>2 3 4</td>
<td>是</td>
<td>1 最久</td>
</tr>
<tr>
<td>1</td>
<td>3 4 1</td>
<td>是</td>
<td>2 最久</td>
</tr>
<tr>
<td>2</td>
<td>4 1 2</td>
<td>是</td>
<td>3 最久</td>
</tr>
<tr>
<td>5</td>
<td>1 2 5</td>
<td>是</td>
<td>4 最久</td>
</tr>
<tr>
<td>1</td>
<td>2 5 1</td>
<td>否</td>
<td>访问 1</td>
</tr>
<tr>
<td>2</td>
<td>5 1 2</td>
<td>否</td>
<td>访问 2</td>
</tr>
<tr>
<td>3</td>
<td>1 2 3</td>
<td>是</td>
<td>5 最久</td>
</tr>
<tr>
<td>4</td>
<td>2 3 4</td>
<td>是</td>
<td>1 最久</td>
</tr>
<tr>
<td>5</td>
<td>3 4 5</td>
<td>否</td>
<td>访问 5</td>
</tr>
</tbody>
</table></div>
<p>LRU 缺页 10 次，缺页率约 83.3%。LRU 可用栈或时间戳实现，精确实现代价较高。</p>
<p><strong>Clock：扫描循环队列，访问位为 1 则清 0，为 0 则淘汰。初始访问位为 0。</strong></p>
<p>设扫描指针按顺序移动。访问页时设置访问位；缺页扫描时执行“给一次机会”。</p>
<div><table>
<thead>
<tr>
<th>访问</th>
<th>页框及访问位</th>
<th>是否缺页</th>
<th>动作</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>(1,1)</td>
<td>是</td>
<td>装入 1</td>
</tr>
<tr>
<td>2</td>
<td>(1,1)(2,1)</td>
<td>是</td>
<td>装入 2</td>
</tr>
<tr>
<td>3</td>
<td>(1,1)(2,1)(3,1)</td>
<td>是</td>
<td>装入 3</td>
</tr>
<tr>
<td>4</td>
<td>1→清 0→(2,0)；淘汰 2</td>
<td>是</td>
<td>装入 4</td>
</tr>
<tr>
<td>1</td>
<td>访问 1，置位</td>
<td>否</td>
<td>命中</td>
</tr>
<tr>
<td>2</td>
<td>先淘汰 3（旧位 0），装入 2</td>
<td>是</td>
<td>缺页</td>
</tr>
<tr>
<td>5</td>
<td>淘汰 4，装入 5</td>
<td>是</td>
<td>缺页</td>
</tr>
<tr>
<td>1</td>
<td>命中</td>
<td>否</td>
<td>访问 1</td>
</tr>
<tr>
<td>2</td>
<td>命中</td>
<td>否</td>
<td>访问 2</td>
</tr>
<tr>
<td>3</td>
<td>淘汰 1，装入 3</td>
<td>是</td>
<td>缺页</td>
</tr>
<tr>
<td>4</td>
<td>淘汰 5，装入 4</td>
<td>是</td>
<td>缺页</td>
</tr>
<tr>
<td>5</td>
<td>命中</td>
<td>否</td>
<td>访问 5</td>
</tr>
</tbody>
</table></div>
<p>本序列 Clock 为 9 次缺页。不同初始化、扫描起点或“置位时机”会影响手工过程，考试必须按题目给定规则。</p>
<p><strong>改进 Clock：先按（访问位, 修改位）分类。</strong></p>
<p>优先级从高到低：</p>
<ol>
<li>类 0：未访问、未修改，最先淘汰；</li>
<li>类 1：未访问、已修改，次优；</li>
<li>类 2：已访问、未修改；</li>
<li>类 3：已访问、已修改，最后考虑。</li>
</ol>
<p>第一轮扫描把遇到的访问位 1 清 0；第二轮再按修改位选择。其目标是优先淘汰无须写回的干净页。</p>
<p><strong>LFU：淘汰访问频率最低的页；频率相同可使用 FIFO 或 LRU 作为辅助规则。</strong></p>
<p>LFU 适合稳定热点，但旧热点即使长期不用也可能保持高频计数。因此需要定期衰减：</p>
$$
count_i\leftarrow count_i/2
$$
<p>或采用指数加权移动平均。若本题不设置老化规则，3 个页框、12 次访问的结果对“频率相同时如何选”非常敏感，不能只写“LFU 缺页 9 次”而不给辅助规则。</p>
<p><strong>六种算法对比表：</strong></p>
<div><table>
<thead>
<tr>
<th>算法</th>
<th>核心准则</th>
<th>实现成本</th>
<th>优点</th>
<th>缺点</th>
</tr>
</thead>
<tbody>
<tr>
<td>OPT</td>
<td>未来最久不用</td>
<td>实际不可实现</td>
<td>理论最优</td>
<td>需预知未来</td>
</tr>
<tr>
<td>FIFO</td>
<td>最早进入</td>
<td>低</td>
<td>简单</td>
<td>可能 Belady 异常</td>
</tr>
<tr>
<td>LRU</td>
<td>最近最久未用</td>
<td>中到高</td>
<td>较符合局部性</td>
<td>维护代价较高</td>
</tr>
<tr>
<td>Clock</td>
<td>近似 LRU</td>
<td>低</td>
<td>循环扫描、开销小</td>
<td>只是近似</td>
</tr>
<tr>
<td>改进 Clock</td>
<td>访问位＋修改位</td>
<td>低到中</td>
<td>减少脏页写回</td>
<td>规则较多</td>
</tr>
<tr>
<td>LFU</td>
<td>访问频率最低</td>
<td>中</td>
<td>识别长期热点</td>
<td>历史计数不易衰减</td>
</tr>
</tbody>
</table></div>
<h4>1.7.2 Belady 异常演示</h4>
<p><strong>Belady 异常指 FIFO 在物理块增加时缺页次数不降反升。</strong> 它不是算法实现错误，而是 FIFO 不满足栈算法性质。</p>
<p>采用序列 1、2、3、1、2、3、4、1、2、3、4，分别模拟页框 3 和 4。</p>
<p><strong>页框 3：</strong></p>
<div><table>
<thead>
<tr>
<th>访问</th>
<th>页框</th>
<th>是否缺页</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>1</td>
<td>是</td>
</tr>
<tr>
<td>2</td>
<td>1 2</td>
<td>是</td>
</tr>
<tr>
<td>3</td>
<td>1 2 3</td>
<td>是</td>
</tr>
<tr>
<td>1</td>
<td>2 3 1</td>
<td>是</td>
</tr>
<tr>
<td>2</td>
<td>3 1 2</td>
<td>是</td>
</tr>
<tr>
<td>3</td>
<td>1 2 3</td>
<td>是</td>
</tr>
<tr>
<td>4</td>
<td>2 3 4</td>
<td>是</td>
</tr>
<tr>
<td>1</td>
<td>3 4 1</td>
<td>是</td>
</tr>
<tr>
<td>2</td>
<td>4 1 2</td>
<td>是</td>
</tr>
<tr>
<td>3</td>
<td>1 2 3</td>
<td>是</td>
</tr>
<tr>
<td>4</td>
<td>2 3 4</td>
<td>是</td>
</tr>
</tbody>
</table></div>
<p>页框 3 时缺页 11 次。</p>
<p><strong>页框 4：</strong></p>
<div><table>
<thead>
<tr>
<th>访问</th>
<th>页框</th>
<th>是否缺页</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>1</td>
<td>是</td>
</tr>
<tr>
<td>2</td>
<td>1 2</td>
<td>是</td>
</tr>
<tr>
<td>3</td>
<td>1 2 3</td>
<td>是</td>
</tr>
<tr>
<td>1</td>
<td>1 2 3 4</td>
<td>是</td>
</tr>
<tr>
<td>2</td>
<td>1 2 3 4</td>
<td>否</td>
</tr>
<tr>
<td>3</td>
<td>1 2 3 4</td>
<td>否</td>
</tr>
<tr>
<td>4</td>
<td>1 2 3 4</td>
<td>否</td>
</tr>
<tr>
<td>1</td>
<td>1 2 3 4</td>
<td>否</td>
</tr>
<tr>
<td>2</td>
<td>1 2 3 4</td>
<td>否</td>
</tr>
<tr>
<td>3</td>
<td>1 2 3 4</td>
<td>否</td>
</tr>
<tr>
<td>4</td>
<td>1 2 3 4</td>
<td>否</td>
</tr>
</tbody>
</table></div>
<p>页框 4 时缺页 4 次，本序列没有异常，因此必须另选专门构造的反例。</p>
<p>采用经典反例 1、2、3、4、1、2、5、1、2、3、4、5，3 个页框时上面已得 FIFO 9 次；4 个页框继续模拟。</p>
<p><strong>页框 4 的 FIFO：</strong></p>
<div><table>
<thead>
<tr>
<th>访问</th>
<th>页框</th>
<th>是否缺页</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>1</td>
<td>是</td>
</tr>
<tr>
<td>2</td>
<td>1 2</td>
<td>是</td>
</tr>
<tr>
<td>3</td>
<td>1 2 3</td>
<td>是</td>
</tr>
<tr>
<td>4</td>
<td>1 2 3 4</td>
<td>是</td>
</tr>
<tr>
<td>1</td>
<td>2 3 4 1</td>
<td>是</td>
</tr>
<tr>
<td>2</td>
<td>3 4 1 2</td>
<td>是</td>
</tr>
<tr>
<td>5</td>
<td>4 1 2 5</td>
<td>是</td>
</tr>
<tr>
<td>1</td>
<td>4 1 2 5</td>
<td>否</td>
</tr>
<tr>
<td>2</td>
<td>4 1 2 5</td>
<td>否</td>
</tr>
<tr>
<td>3</td>
<td>1 2 5 3</td>
<td>是</td>
</tr>
<tr>
<td>4</td>
<td>2 5 3 4</td>
<td>是</td>
</tr>
<tr>
<td>5</td>
<td>2 5 3 4</td>
<td>否</td>
</tr>
</tbody>
</table></div>
<p>4 个页框缺页 10 次，大于 3 个页框的 9 次，构成 Belady 异常。</p>
<p><span>易错</span></p>
<ol>
<li>缺页次数不等于置换次数；前若干次装入没有“换出”。</li>
<li>LRU 和 OPT 在页框增加时缺页次数不会增加，但 LRU 不一定优于 FIFO；具体序列可能相反。</li>
<li>改进 Clock 中“修改位为 1”不意味着该页必然立即写回，只是作为选择牺牲页的次要依据。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>大题通常给出同一序列，要求按算法填页框状态。</li>
<li>解题步骤：写清规则→画出列→每次判断命中或缺页→缺页且满时才置换→最后统计次数、缺页率。</li>
<li>Belady 题要明确说“FIFO 不满足栈算法性质”，不能泛化到所有算法。</li>
</ul>
<h3>1.8 地址转换全链路综合题</h3>
<h4>1.8.1 逻辑地址→TLB→页表→Cache→主存</h4>
<p><strong>完整链路不是简单相加，必须先判断 TLB、页表、Cache、缺页、权限和 Cache 命中等多种状态。</strong></p>
<p>设：</p>
<ul>
<li>$t_t$：TLB 访问时间；</li>
<li>$t_m$：访问一级内存/页表或数据的时间；</li>
<li>$t_c$：访问 Cache 时间；</li>
<li>$t_d$：缺页调入时间；</li>
<li>$h_t$：TLB 命中率；</li>
<li>$h_c$：Cache 命中率；</li>
<li>$p$：缺页率。</li>
</ul>
<p>访问序列可写为：</p>
<pre class="code"><span>TEXT</span><code>CPU → TLB → 命中：获得页框号
               → 未命中：访问页表 → 缺页或获得页框号
                   → 页表项加入 TLB
获得物理地址 → Cache → 命中：访问 Cache
                     → 未命中：访问主存 → 可选装入 Cache</code></pre>
<p>完整 C 风格代码：</p>
<pre class="code"><span>C</span><code>uint8_t read_byte(uint32_t va) {
    TLB_Entry *te = tlb_lookup(va);
    uint32_t pa;
    <span>if</span> (te &amp;&amp; te-&gt;valid &amp;&amp; perm_ok(te, READ)) {
        pa = (te-&gt;frame &lt;&lt; PAGE_BITS) | (va &amp; PAGE_OFFSET_MASK);
    } <span>else</span> {
        PTE *pte = walk_page_table(va);
        <span>if</span> (!pte-&gt;present) page_fault(va);
        <span>if</span> (!perm_ok(pte, READ)) protection_fault(va);
        tlb_fill(va, pte);
        pa = (pte-&gt;frame &lt;&lt; PAGE_BITS) | (va &amp; PAGE_OFFSET_MASK);
    }
    <span>return</span> cache_read(pa);
}</code></pre>
<h4>1.8.2 缺页与 Cache 失效组合时间分析</h4>
<p><strong>缺页发生后 Cache 中可能不存在目标数据，但缺页时间远大于 Cache 未命中时间，因此组合题必须分状态计算。</strong></p>
<p>可能的状态：</p>
<ol>
<li>TLB 命中、Cache 命中：最快；</li>
<li>TLB 命中、Cache 未命中：一次 Cache 失效；</li>
<li>TLB 未命中、页表命中、Cache 命中；</li>
<li>TLB 未命中、页表命中、Cache 未命中；</li>
<li>TLB/页表缺页：调页，访问数据重新执行。</li>
</ol>
<p>近似 EAT 可写成：</p>
$$
EAT\approx h_t[h_c t_c+(1-h_c)(t_c+t_m)]+(1-h_t)\{p\,T_{fault}+(1-p)[h_c(t_m+t_c)+(1-h_c)(t_m+t_c+t_m)]\}
$$
<p>这是模型而非唯一标准答案。关键不是套复杂式子，而是把每一分支的访存次数写清楚。</p>
<p><strong>例题：TLB 命中率 95%，Cache 命中率 90%，TLB 20 ns，Cache 30 ns，内存 100 ns，缺页率 0.01%，缺页处理 10 ms。忽略页表装入 TLB 时间，且假定缺页后重新访问 Cache。</strong></p>
<p>普通非缺页路径：</p>
$$
0.95\times[0.9\times30+0.1\times(30+100)]+0.05\times[0.9\times(100+30)+0.1\times(100+30+100)]
$$
$$
=0.95\times39+0.05\times143=37.05+7.15=44.20\text{ ns}
$$
<p>缺页项：</p>
$$
0.0001\times10\text{ ms}=0.0001\times10^7\text{ ns}=1000\text{ ns}
$$
$$
EAT\approx44.20+1000=1044.20\text{ ns}
$$
<p><strong>状态分析表：</strong></p>
<div><table>
<thead>
<tr>
<th>状态</th>
<th>典型访问链</th>
<th>是否真正访存</th>
<th>关键结论</th>
</tr>
</thead>
<tbody>
<tr>
<td>TLB 命中、Cache 命中</td>
<td>TLB→Cache</td>
<td>否</td>
<td>不经过页表</td>
</tr>
<tr>
<td>TLB 命中、Cache 失效</td>
<td>TLB→Cache→主存</td>
<td>是</td>
<td>页表项已知，仍需数据访存</td>
</tr>
<tr>
<td>TLB 失效、无缺页、Cache 命中</td>
<td>TLB→页表→Cache</td>
<td>是</td>
<td>页表访存通常不能省</td>
</tr>
<tr>
<td>TLB 失效、无缺页、Cache 失效</td>
<td>TLB→页表→主存→Cache</td>
<td>两次</td>
<td>二级页表还可能更多</td>
</tr>
<tr>
<td>缺页</td>
<td>TLB/页表→I/O→重启访问</td>
<td>最终至少一次</td>
<td>缺页时间占主导</td>
</tr>
</tbody>
</table></div>
<p><span>易错</span></p>
<ol>
<li>Cache 缺失不等于缺页；Cache 未命中只是数据不在 Cache，缺页是页不在主存。</li>
<li>页表项装入 TLB 与数据装入 Cache 是两件不同的事。</li>
<li>出现缺页后，该指令通常会重执行，因此不能只把“页表访存”计入一次。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>大题要求画状态树，写出 EAT 表达式并计算。</li>
<li>必须区分题目是否把 TLB、Cache、页表访问并行；没有说明时，逐次串行是最稳妥的显式模型。</li>
</ul>
<h4>1.8.3 固定/可变分配与全局/局部置换组合</h4>
<p><strong>分配策略决定给进程多少页框，置换范围决定从何处选择牺牲页，两者可以正交组合。</strong></p>
<div><table>
<thead>
<tr>
<th>组合</th>
<th>页框总数</th>
<th>置换候选范围</th>
<th>特点</th>
</tr>
</thead>
<tbody>
<tr>
<td>固定分配＋局部置换</td>
<td>每个进程固定 $m_i$</td>
<td>仅本进程页框</td>
<td>隔离性好，但 $m_i$ 难以静态确定</td>
</tr>
<tr>
<td>可变分配＋局部置换</td>
<td>缺页频繁时增加，过少时回收</td>
<td>仅本进程页框</td>
<td>能动态调整，仍避免抢占他进程</td>
</tr>
<tr>
<td>固定分配＋全局置换</td>
<td>名义固定，但页框可被抢</td>
<td>所有进程</td>
<td>较少采用，语义易混乱</td>
</tr>
<tr>
<td>可变分配＋全局置换</td>
<td>动态变化</td>
<td>所有进程</td>
<td>实现较简单，但一个进程可能影响全局</td>
</tr>
</tbody>
</table></div>
<p>设系统总页框 $M$，当前进程 $P_i$ 拥有 $m_i$ 个页框，全部进程驻留页框总数：</p>
$$
\sum_i m_i\le M
$$
<p>可变分配常用缺页率作为反馈：设上下阈值 $p_{low},p_{high}$。若进程缺页率超过 $p_{high}$，增加页框；低于 $p_{low}$，减少页框。全局置换则让缺页进程从所有候选页中选择牺牲页。</p>
<p><strong>例题：系统总页框 100，三个进程工作集分别为 25、30、20，当前驻留集 20、20、20。若采用可变分配且不允许超过工作集，判断能否都增加至工作集。</strong></p>
<p>总需求：</p>
$$
25+30+20=75\le100
$$
<p>可以增加。各进程分别增加 5、10、0 个页框后，总驻留集为 75。若工作集分别变成 40、35、30，则：</p>
$$
40+35+30=105&gt;100
$$
<p>不能全部满足，需要按比例或优先级分配。</p>
<p><span>易错</span></p>
<ol>
<li>增加页框通常会降低进程缺页率，但不能保证系统吞吐提高；全局争夺可能转移抖动。</li>
<li>“局部置换”表示候选范围有限，不表示页框数一定不变；若采用可变分配，页框数仍可调整。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题要求识别四类组合及抖动风险。</li>
<li>计算题先检查总需求是否超过总页框，再讨论分配方案。</li>
</ul>
<h4>1.8.4 分配页框数的缺页推导例题</h4>
<p><strong>页框数推导题的核心不是只套 FIFO/LRU，而是比较“装入次数”和“缺页次数”，并检查物理页框约束。</strong></p>
<p>设访问序列长度为 $N$，不同页数为 $U$，页框数为 $m$。初始为空时，前 $\min(m,U)$ 个不同页首次访问均发生装入。</p>
<p><strong>例题：序列为 1、2、3、1、2、3，分别求 FIFO 和 LRU 在页框 2、3 下的缺页次数。</strong></p>
<p>页框 2：</p>
<div><table>
<thead>
<tr>
<th>算法</th>
<th>状态变化</th>
<th>缺页次数</th>
</tr>
</thead>
<tbody>
<tr>
<td>FIFO</td>
<td>(1)(1,2)(2,3：淘汰1)(3,1)(1,2)(2,3)</td>
<td>6</td>
</tr>
<tr>
<td>LRU</td>
<td>同上每次命中/替换分析</td>
<td>6</td>
</tr>
</tbody>
</table></div>
<p>页框 3：</p>
<div><table>
<thead>
<tr>
<th>访问</th>
<th>FIFO</th>
<th>LRU</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>缺</td>
<td>缺</td>
</tr>
<tr>
<td>2</td>
<td>缺</td>
<td>缺</td>
</tr>
<tr>
<td>3</td>
<td>缺</td>
<td>缺</td>
</tr>
<tr>
<td>1</td>
<td>缺，淘汰2</td>
<td>命中</td>
</tr>
<tr>
<td>2</td>
<td>缺，淘汰3</td>
<td>命中</td>
</tr>
<tr>
<td>3</td>
<td>缺，淘汰1</td>
<td>命中</td>
</tr>
</tbody>
</table></div>
<p>FIFO 6 次，LRU 3 次。这个例子说明局部性存在时 LRU 能减少重复调页，但不是所有序列都如此。</p>
<p><span>易错</span></p>
<ol>
<li>同一个序列的“装入次数”可能等于不同算法的缺页次数，因为初始装入也算缺页。</li>
<li>对 FIFO 分析 Belady 异常时，只增加页框但保持序列不变；不能中途更换序列。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>综合题通常要求逐格画状态，并比较缺页率。</li>
<li>完整步骤：确定初始状态→逐个访问→判断是否命中→缺页且满才置换→写出牺牲页和页框状态→最后统计。</li>
</ul>
<p>（第一章至此完成。下一章将按文件概念、保护、逻辑与物理结构、目录、文件系统布局、空闲空间管理、性能综合题的顺序追加。）</p>
</section><section><h2><span>▾</span>五、文件管理</h2>
<h3>2.1 文件概念、属性、元数据与打开文件表</h3>
<h4>2.1.1 文件概念、属性与元数据</h4>
<p><strong>文件是具有符号名的数据集合；元数据是描述文件本身的数据，而不是文件内容。</strong></p>
<p>文件属性通常包括文件名、类型、大小、物理地址、创建/修改/访问时间、所有者、权限、链接计数等。元数据保存在索引结点（inode）或文件控制块（FCB）中，目录项只负责把文件名关联到该结构。</p>
<div><table>
<thead>
<tr>
<th>类别</th>
<th>典型内容</th>
<th>是否通常算元数据</th>
</tr>
</thead>
<tbody>
<tr>
<td>文件名</td>
<td>用户可见字符串</td>
<td>是</td>
</tr>
<tr>
<td>物理位置</td>
<td>盘块号、索引块</td>
<td>是</td>
</tr>
<tr>
<td>控制信息</td>
<td>权限、所有者、链接计数</td>
<td>是</td>
</tr>
<tr>
<td>时间信息</td>
<td>创建、修改、访问时间</td>
<td>是</td>
</tr>
<tr>
<td>文件内容</td>
<td>用户数据</td>
<td>否</td>
</tr>
</tbody>
</table></div>
<p>文件的“类型”可由扩展名、文件属性位或文件头内容识别，但扩展名只是一种约定，本身不保证内容格式正确。</p>
<p><span>易错</span></p>
<ol>
<li>文件大小通常既出现在 FCB/inode，也可能由数据块数量间接计算，但逻辑大小与占用盘块数不是一回事。</li>
<li>修改文件数据会改变修改时间，并可能改变大小和物理块集合，但文件名本身不一定变化。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题要求区分文件内容、属性、目录项。</li>
<li>综合题常把 FCB 字段与文件读写路径结合，要求写出读取某字节所需的磁盘访问次数。</li>
</ul>
<h4>2.1.2 inode 与 FCB 对比</h4>
<p><strong>FCB 是“文件名＋管理信息”的传统组合；inode 把文件名从管理信息中分离，使硬链接可以共享同一 inode。</strong></p>
<div><table>
<thead>
<tr>
<th>维度</th>
<th>FCB</th>
<th>inode</th>
</tr>
</thead>
<tbody>
<tr>
<td>典型内容</td>
<td>文件名、物理地址、权限、时间等</td>
<td>编号、权限、大小、时间、盘块索引、链接计数</td>
</tr>
<tr>
<td>文件名位置</td>
<td>常在 FCB 内</td>
<td>通常在目录项中，不在 inode</td>
</tr>
<tr>
<td>共享</td>
<td>多份目录项可能重复保存控制信息</td>
<td>多目录项指向同一 inode</td>
</tr>
<tr>
<td>链接计数</td>
<td>取决于具体实现</td>
<td>一般有显式链接计数</td>
</tr>
<tr>
<td>磁盘布局</td>
<td>传统教材模型</td>
<td>UNIX/Linux 常见模型</td>
</tr>
</tbody>
</table></div>
<p>设文件有 $k$ 个目录项指向同一 inode，inode 链接计数为 $link\_count$。删除一个目录项：</p>
$$
link\_count\leftarrow link\_count-1
$$
<p>只有当：</p>
$$
link\_count=0
$$
<p>且没有打开的文件描述符占用时，才释放数据块和 inode。</p>
<p><strong>例题：文件 A 有 3 个硬链接，另有一个进程已打开 A。删除其中 2 个链接后，文件数据是否释放？再关闭该进程呢？</strong></p>
<p>删除两个链接后计数由 3 变为 1，数据不释放，进程仍可继续访问。进程关闭后，若没有其他目录项且没有打开的文件表项，inode 和盘块才释放。</p>
<p><span>易错</span></p>
<ol>
<li>inode 不保存文件名；目录项保存文件名到 inode 编号的映射。</li>
<li>删除链接与释放文件不是同一时刻：链接计数和打开文件状态均可能阻止立即回收。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题要求根据硬链接数判断何时回收文件。</li>
<li>综合题结合目录解析路径，要求累加目录项、inode 和数据块的读取次数。</li>
</ul>
<h4>2.1.3 open、read、write、close 与打开表</h4>
<p><strong>open 把磁盘文件元数据装入内存并创建打开文件对象；read/write 使用内存中的打开结构；close 减少引用计数并回收资源。</strong></p>
<p>基本流程：</p>
<pre class="code"><span>C</span><code>fd = open(<span>"/a/b.txt"</span>, O_RDWR);
read(fd, buf, n);
write(fd, buf, n);
close(fd);</code></pre>
<p>内核通常维护：系统打开文件表（打开文件对象，含文件位置、访问模式、引用计数）和进程打开文件表（文件描述符到打开对象的映射）。open 的伪代码：</p>
<pre class="code"><span>C</span><code><span>int</span> sys_open(<span>const</span> <span>char</span> *path, <span>int</span> mode) {
    目录解析结果 res = namei(path);
    <span>if</span> (!res.inode) <span>return</span> -ENOENT;
    <span>if</span> (!has_permission(res.inode, mode, current_cred()))
        <span>return</span> -EACCES;
    Inode *in = iget(res.dev, res.ino);
    OpenFile *of = alloc_open_file(in, mode, current_offset(mode));
    <span>int</span> fd = fd_install(current, of);
    <span>return</span> fd;
}</code></pre>
<p>read 根据当前文件偏移、缓冲区长度与文件物理结构定位数据块，复制数据到用户缓冲区并更新偏移。write 可能需要分配新盘块，并修改 inode 的索引和时间信息。close 使打开对象引用计数减一，归零后释放。</p>
<p><span>易错</span></p>
<ol>
<li>多个进程打开同一文件可以共享打开对象，也可以各自有独立文件偏移，取决于系统实现和 <code>dup</code>、<code>fork</code> 等行为。</li>
<li>close 不是立即删除磁盘文件；它只是关闭一个打开实例。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题问 open 后哪些结构进入内存、何时读入 inode。</li>
<li>综合题按“目录项→inode→数据块”的顺序计算磁盘访问次数。</li>
</ul>
<h3>2.2 文件保护</h3>
<h4>2.2.1 访问矩阵、ACL 与能力表</h4>
<p><strong>保护机制要回答“哪个主体对哪个对象能做什么”。访问矩阵是模型，ACL 与能力表是两种实现视角。</strong></p>
<p>设主体集合为 $S$，对象集合为 $O$，权限集合为 $R$。访问矩阵 $A$：</p>
$$
A:S\times O\rightarrow 2^R
$$
<p>$A(s,o)$ 表示主体 $s$ 对对象 $o$ 拥有的权限。</p>
<div><table>
<thead>
<tr>
<th>机制</th>
<th>组织方式</th>
<th>查找方式</th>
<th>优点</th>
<th>缺点</th>
</tr>
</thead>
<tbody>
<tr>
<td>访问矩阵</td>
<td>主体×对象</td>
<td>二维矩阵</td>
<td>概念完整</td>
<td>通常稀疏，浪费空间</td>
</tr>
<tr>
<td>ACL</td>
<td>按对象列出主体权限</td>
<td>访问对象时查该对象列表</td>
<td>适合文件授权</td>
<td>列表可能增长</td>
</tr>
<tr>
<td>能力表</td>
<td>按主体列出对象权限</td>
<td>主体持“能力”访问</td>
<td>权限转移与检查快</td>
<td>能力可能被复制、回收难</td>
</tr>
</tbody>
</table></div>
<p>ACL（访问控制列表）通常保存在文件元数据中。能力表则由内核向主体发放“能力票据”，访问时验证票据有效性和权限。能力不依赖每次按名检索对象。</p>
<p><span>易错</span></p>
<ol>
<li>ACL 与能力表描述的是同一矩阵的不同投影：一个按列，一个按行。</li>
<li>读权限不等于执行权限；对目录的执行权限通常指可搜索，而非读取目录项内容。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题要求识别按主体、按对象或按矩阵的实现方式。
2.2 节属于概念辨析题，完整步骤是先找操作对象，再找与主体关联的权限列表，最后判断是否允许。</li>
</ul>
<h3>2.3 文件逻辑结构</h3>
<h4>2.3.1 无结构、顺序、索引与索引顺序文件</h4>
<p><strong>逻辑结构是用户看到的组织方式；物理结构是数据在磁盘上的组织方式。</strong></p>
<div><table>
<thead>
<tr>
<th>类型</th>
<th>组织方式</th>
<th>访问特点</th>
<th>适合场景</th>
</tr>
</thead>
<tbody>
<tr>
<td>无结构文件</td>
<td>字节流</td>
<td>顺序或按偏移访问</td>
<td>文本、二进制流</td>
</tr>
<tr>
<td>---</td>
<td>---</td>
<td>---</td>
<td></td>
</tr>
<tr>
<td>顺序文件</td>
<td>记录按关键码有序</td>
<td>顺序访问、折半查找</td>
<td>批量处理</td>
</tr>
<tr>
<td>索引文件</td>
<td>记录＋索引表</td>
<td>索引随机访问</td>
<td>频繁按关键码查询</td>
</tr>
<tr>
<td>索引顺序文件</td>
<td>数据顺序，分块建立稀疏索引</td>
<td>先索引、后块内顺序</td>
<td>兼顾顺序与随机访问</td>
</tr>
</tbody>
</table></div>
<p>无结构文件通过逻辑偏移访问；顺序文件可顺序扫描或二分，但插入删除可能需要移动；索引文件用索引项保存记录位置，实现快速定位；索引顺序文件按块建立稀疏索引，索引项指向块而非每条记录。</p>
<p>设每块存 $b$ 条记录，共有 $n$ 条，则块数为：</p>
$$
\lceil n/b\rceil
$$
<p>若稀疏索引每个块一个条目，则索引项数为块数。索引顺序文件访问时先定位块，再在块内顺序查找。</p>
<p><span>易错</span></p>
<ol>
<li>“索引文件”的索引在逻辑结构中通常是记录索引；“索引结构”作为物理结构时是盘块索引。两者名称相近但层次不同。</li>
<li>索引顺序文件不是把每个记录地址都存进索引；稀疏索引牺牲一点局部搜索换取索引更小。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题要求根据“是否按键有序、是否支持随机访问、插入效率”选择结构。</li>
<li>计算题给出记录数、块容量，要求算索引项数和访问块数。</li>
</ul>
<h3>2.4 文件物理结构</h3>
<h4>2.4.1 连续分配</h4>
<p><strong>连续分配把文件所有盘块放在相邻柱面/扇区，支持顺序访问和直接定位。</strong></p>
<p>设文件起始块为 $b_0$，第 $i$ 个逻辑块对应物理块：</p>
$$
b_i=b_0+i
$$
<p>访问第 $i$ 块只需一次数据访问（假设 inode/盘块号已在内存），前提是连续区域没有磁盘故障和碎片。文件长度为 $L$ 块时，占用块数为 $L$。</p>
<p><strong>例题：文件从 100 号块开始连续存放，共 8 块。求逻辑块 0～7 的物理块号及访问逻辑块 5 的块号。</strong></p>
$$
100+5=105
$$
<p>物理块依次为 100～107。访问逻辑块 5 需访问 105 号块。</p>
<p>连续分配会产生外部碎片；文件增长可能需要整体迁移。若 FCB 只保存起始块和长度，中间插入非常昂贵。</p>
<p><span>易错</span></p>
<ol>
<li>连续分配的外部碎片不是盘块内部的浪费，而是磁盘上零散的空闲区。</li>
<li>已知起始块就能计算任一逻辑块，不需要额外访问索引。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题要求判断连续分配适合顺序访问、是否支持随机访问、碎片类型。</li>
<li>计算题给出起始块和逻辑块号，直接计算物理块号。</li>
</ul>
<h4>2.4.2 链接分配：隐式链接与 FAT</h4>
<p><strong>链接分配把盘块通过指针或文件分配表串起来，文件可以不连续，但随机访问需要沿链扫描。</strong></p>
<p>隐式链接的每个数据块包含数据和下一个块号：</p>
<pre class="code"><span>C</span><code><span>typedef</span> <span>struct</span> {
    <span>char</span> data[BLOCK_SIZE - <span>sizeof</span>(<span>int</span>)];
    <span>int</span> next_block;
} ImplicitBlock;</code></pre>
<p>访问第 $i$ 块需要从首块开始顺序读取 $i$ 次。因此顺序访问时，除首块已知外，第 $i$ 块还需要 $i$ 次额外访问。</p>
<p>FAT（文件分配表）把链接指针集中存放在一张表中。文件目录项保存起始簇号，系统读取 FAT 即可找到下一簇。FAT 的主要优点是随机访问不需要连续读取数据链；缺点是 FAT 本身占用内存或磁盘空间。</p>
<p>设 FAT 表项大小为 $e$，磁盘共有 $N$ 个簇，则 FAT 大小：</p>
$$
S_{FAT}=N\times e
$$
<p><strong>例题：磁盘 2 GB，盘块 1 KB，FAT 表项 4 字节。若把整个 FAT 装入内存，求 FAT 内存占用。</strong></p>
<p>簇数：</p>
$$
2\text{ GB}/1\text{ KB}=2\times1024\times1024=2097152
$$
<p>FAT 大小：</p>
$$
2097152\times4=8388608\text{ B}=8\text{ MB}
$$
<p>若 FAT 项本身按 4 字节编码，最大可表示簇数约为 $2^{32}$；本题 2097152 个簇远未超过该数量。</p>
<p>隐式链接访问第 $i$ 个逻辑块所需数据访问次数（目录和首块已知）为：</p>
$$
i+1
$$
<p>FAT 随机访问时，FAT 查找可在内存完成，若目录和 FAT 已在内存，通常数据本身只需 1 次访问。若 FAT 不在内存，则每跳一簇可能还需要 FAT 块访问。</p>
<p><span>易错</span></p>
<ol>
<li>FAT 不把整个文件读入内存，只是把链接关系集中保存。</li>
<li>隐式链接若只访问逻辑块 0，不需要遍历链表；访问越靠后，遍历开销越大。</li>
<li>FAT 表项大小决定可寻址簇数，盘块大小决定每块的可用数据量；两者不能混用。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题判断 FAT 和隐式链接的区别。</li>
<li>计算题要求比较 FAT 内存占用及不同链接方式的随机访问时间。</li>
</ul>
<h4>2.4.3 单级索引、多级索引与 UNIX 混合索引</h4>
<p><strong>索引结构用一级或多级索引块保存数据块地址，能在保持离散分配的同时支持较快随机访问。</strong></p>
<p>设盘块大小为 $B$，块号大小为 $e$，则一个索引块可保存：</p>
$$
N_i=B/e
$$
<p>个块地址。</p>
<p>单级索引最大数据块数：</p>
$$
N_i
$$
<p>大小：</p>
$$
N_i\times B
$$
<p>两级索引最大数据块数：</p>
$$
N_i^2
$$
<p>三级索引最大数据块数：</p>
$$
N_i^3
$$
<p>UNIX 经典混合索引有 10 个直接地址、1 个一级间接、1 个二级间接、1 个三级间接。总数据块数：</p>
$$
10+N_i+N_i^2+N_i^3
$$
<p><strong>例题：盘块 4 KB，块号 4 字节。求各层块数与最大文件大小。</strong></p>
$$
N_i=4096/4=1024
$$
<div><table>
<thead>
<tr>
<th>层级</th>
<th>数据块数</th>
<th>容量</th>
</tr>
</thead>
<tbody>
<tr>
<td>直接</td>
<td>10</td>
<td>40 KB</td>
</tr>
<tr>
<td>一级间接</td>
<td>1024</td>
<td>4 MB</td>
</tr>
<tr>
<td>二级间接</td>
<td>1024² = 1,048,576</td>
<td>4 GB</td>
</tr>
<tr>
<td>三级间接</td>
<td>1024³ = 1,073,741,824</td>
<td>4 TB</td>
</tr>
<tr>
<td><strong>合计</strong></td>
<td><strong>1,074,790,634</strong></td>
<td><strong>约 4.004 TB</strong></td>
</tr>
</tbody>
</table></div>
<p><strong>例题：读取偏移 10 MB 的一个字节，需要访问磁盘多少次？假设目录项、inode 已在内存。</strong></p>
$$
10\text{ MB}=10\times1024\text{ KB}=10240\text{ KB}
$$
$$
10240/4=2560\text{ 个数据块}
$$
<p>直接块覆盖 10 块，一级间接覆盖 1024 块，共覆盖 1034 块。二级间接从 1034 开始，覆盖 1,048,576 块。2560 位于二级间接范围。</p>
<p>访问链：</p>
<ol>
<li>一级索引块：1 次；</li>
<li>二级索引块：1 次；</li>
<li>数据块：1 次。</li>
</ol>
<p>共 3 次。若目录项和 inode 不在内存，还要额外加目录项与 inode 访问。</p>
<p><strong>混合索引磁盘访问次数表：</strong></p>
<div><table>
<thead>
<tr>
<th>数据块下标</th>
<th>层级</th>
<th>读取目标块所需磁盘次数</th>
</tr>
</thead>
<tbody>
<tr>
<td>0～9</td>
<td>直接</td>
<td>1</td>
</tr>
<tr>
<td>10～1033</td>
<td>一级间接</td>
<td>2</td>
</tr>
<tr>
<td>1034～1049609</td>
<td>二级间接</td>
<td>3</td>
</tr>
<tr>
<td>1049610 及以上</td>
<td>三级间接</td>
<td>4</td>
</tr>
</tbody>
</table></div>
<pre class="code"><span>C</span><code><span>int</span> read_mixed_inode(Inode *inode, uint64_t offset, <span>void</span> *buf) {
    <span>int</span> block_index = offset / BLOCK_SIZE;
    <span>if</span> (block_index &lt; <span>10</span>) {
        read_block(inode-&gt;direct[block_index], buf);
        <span>return</span> <span>1</span>;
    }
    <span>if</span> (block_index &lt; <span>10</span> + N) {
        read_indirect(inode-&gt;ind1, block_index - <span>10</span>, <span>1</span>, buf);
        <span>return</span> <span>2</span>;
    }
    <span>if</span> (block_index &lt; <span>10</span> + N + N * N) {
        read_indirect(inode-&gt;ind2, block_index - <span>10</span> - N, <span>2</span>, buf);
        <span>return</span> <span>3</span>;
    }
    read_indirect(inode-&gt;ind3, block_index - <span>10</span> - N - N * N, <span>3</span>, buf);
    <span>return</span> <span>4</span>;
}</code></pre>
<p><span>易错</span></p>
<ol>
<li>块号数量与容量都要乘盘块大小；不能直接把 1024 当作字节数。</li>
<li>“读取一个字节”通常需要把整个目标数据块读入，不能只从磁盘读一个字节。</li>
<li>inode 已在内存是题目常见前提；若未说明，目录解析和 inode 读取还要计入。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>最大文件题先算 $N_i=B/e$，再分别累加直接、一级、二级、三级。</li>
<li>访问次数题先用偏移除以盘块大小得到数据块下标，再判断落在哪一层。</li>
</ul>
<h3>2.5 目录结构</h3>
<h4>2.5.1 单级、两级、树形与无环图目录</h4>
<p><strong>目录是文件名到文件控制信息的映射集合；目录结构决定查找效率、命名空间和组织关系。</strong></p>
<div><table>
<thead>
<tr>
<th>结构</th>
<th>特点</th>
<th>优点</th>
<th>缺点</th>
</tr>
</thead>
<tbody>
<tr>
<td>单级</td>
<td>全部文件在一个目录</td>
<td>简单</td>
<td>命名冲突、查找慢</td>
</tr>
<tr>
<td>两级</td>
<td>系统目录＋用户目录</td>
<td>减少用户间冲突</td>
<td>仍不够灵活</td>
</tr>
<tr>
<td>树形</td>
<td>目录形成有根树</td>
<td>层次清晰、路径唯一</td>
<td>共享不便</td>
</tr>
<tr>
<td>无环图</td>
<td>允许目录项指向同一文件，无环</td>
<td>支持共享</td>
<td>删除和遍历复杂</td>
</tr>
</tbody>
</table></div>
<p>树形目录中路径唯一，可用绝对路径或相对路径访问。无环图允许多个目录项指向同一文件，因此必须防止删除后留下悬空引用；硬链接计数正是解决这一问题的关键。</p>
<p>路径解析算法：</p>
<pre class="code"><span>C</span><code>Inode *namei(<span>const</span> <span>char</span> *path) {
    Inode *dir = path[<span>0</span>] == <span>'/'</span> ? root_inode() : current_working_directory();
    <span>char</span> component[NAME_MAX];
    <span>while</span> ((component = next_component(&amp;path)) != <span>NULL</span>) {
        <span>if</span> (!is_directory(dir)) <span>return</span> <span>NULL</span>;
        Inode *child = lookup(dir, component);
        <span>if</span> (!child) <span>return</span> <span>NULL</span>;
        dir = child;
    }
    <span>return</span> dir;
}</code></pre>
<p>每一步从一个目录读取目录项，找到下一组件并继续解析。假设每个目录项对应一个目录块，最差情况下每级目录可能访问一个目录块。</p>
<p><strong>例题：绝对路径 <code>/usr/local/bin/gcc</code>，每个目录占用一个目录块，inode 与根目录已在内存。求定位最终文件最少和最多各访问多少磁盘块？</strong></p>
<p>最少 4 次：分别访问 <code>usr</code>、<code>local</code>、<code>bin</code> 目录块，最后读取 <code>gcc</code> 的 inode/目录项。</p>
<p>最多情况取决于路径组件是否可能在同一目录块；若题目明确每级一个块，且最终文件 inode 需另读，则可能还要增加一次最终目录项或 inode 访问。具体取决于“定位文件”是否包含读取目标文件 inode。若包含，最多 5 次。</p>
<p><span>易错</span></p>
<ol>
<li>目录中的文件名不是文件内容；目录保存映射，文件数据由 inode 和盘块索引定位。</li>
<li>树形目录不支持同一文件被多个父目录直接共享而不产生复制；无环图目录才支持。</li>
<li>解析 <code>/a/b</code> 通常访问 <code>a</code> 目录后再访问 <code>b</code> 的目录项/inode，不只是两次“任意磁盘访问”。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题要求根据共享能力、路径唯一性判断目录结构。</li>
<li>综合题要求计算路径解析访问磁盘次数，关键是每级目录块与 inode 是否已在内存。</li>
</ul>
<h4>2.5.2 硬链接与软链接</h4>
<p><strong>硬链接共享同一 inode；软链接是一个独立文件，其内容是目标路径。</strong></p>
<p>硬链接创建时增加 inode 的链接计数。删除一个硬链接只是减少计数，不复制数据。软链接创建新 inode 和新文件，文件中保存目标路径。删除软链接不影响目标；删除目标后软链接成为悬空链接。</p>
<div><table>
<thead>
<tr>
<th>维度</th>
<th>硬链接</th>
<th>软链接</th>
</tr>
</thead>
<tbody>
<tr>
<td>inode</td>
<td>与原文件相同</td>
<td>新建独立 inode</td>
</tr>
<tr>
<td>数据</td>
<td>共享</td>
<td>不共享，保存路径</td>
</tr>
<tr>
<td>跨文件系统</td>
<td>通常不可</td>
<td>可以</td>
</tr>
<tr>
<td>指向目录</td>
<td>通常受限</td>
<td>通常可以</td>
</tr>
<tr>
<td>目标删除后</td>
<td>数据仍可通过其他链接访问</td>
<td>通常悬空</td>
</tr>
<tr>
<td>链接计数</td>
<td>影响回收</td>
<td>通常不影响目标回收</td>
</tr>
</tbody>
</table></div>
<p><strong>例题：文件 F 有 2 个硬链接、1 个软链接。删除 F 的一个硬链接后，另一硬链接和软链接能否访问原数据？再删除原文件呢？</strong></p>
<p>删除一个硬链接，链接计数由 3 变为 2，原数据仍在，两个链接均可访问。删除原文件（即另一硬链接对应的目录项）后，计数变为 1，仍有一个硬链接可访问原数据。软链接只是保存路径，若目标路径已不存在，软链接访问时解析失败。</p>
<p><span>易错</span></p>
<ol>
<li>“软链接有自己的 inode”是关键；它不是直接复制目标文件的数据。</li>
<li>跨文件系统只能使用软链接或显式复制，不能创建指向另一文件系统 inode 的普通硬链接。</li>
<li>软链接路径解析可能需要递归解析，而硬链接访问路径与原始访问路径共享同一 inode。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题判断删除、重命名、跨文件系统时的行为。</li>
<li>综合题要求维护链接计数并判断何时释放文件。</li>
</ul>
<h3>2.6 文件系统全局布局与内存结构</h3>
<h4>2.6.1 磁盘全局布局</h4>
<p><strong>文件系统磁盘布局把启动、管理、索引和数据分开，便于装载和分配。</strong></p>
<p>典型 UNIX 文件系统布局：</p>
<div><table>
<thead>
<tr>
<th>区域</th>
<th>内容</th>
</tr>
</thead>
<tbody>
<tr>
<td>引导块</td>
<td>启动代码</td>
</tr>
<tr>
<td>超级块</td>
<td>文件系统总块数、空闲块、inode 数量等</td>
</tr>
<tr>
<td>inode 区</td>
<td>所有 inode 连续存放</td>
</tr>
<tr>
<td>数据区</td>
<td>文件数据、目录、间接索引块</td>
</tr>
</tbody>
</table></div>
<p>超级块在挂载时被读取到内存，用于描述空闲资源、块大小、inode 总数等。inode 区中的第 $i$ 个 inode 有固定磁盘位置。文件创建时从 inode 位图找到空闲 inode，再按物理结构分配数据块。</p>
<p>若 inode 区从第 $B_{inode}$ 块开始，每个 inode 大小为 $s$，则 inode 编号 $i$ 的块号：</p>
$$
b=B_{inode}+\lfloor i\times s/B_{block}\rfloor
$$
<p>块内偏移：</p>
$$
o=(i\times s)\bmod B_{block}
$$
<p><span>易错</span></p>
<ol>
<li>超级块不是每个文件的私有信息；它是整个文件系统的全局管理块。</li>
<li>数据区既保存普通文件数据，也保存目录和索引块，并不是“只有文件内容”。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题要求说明各区域职责。</li>
<li>计算题给定块大小、inode 大小、起始块，计算某 inode 所在盘块和偏移。</li>
</ul>
<h4>2.6.2 内存结构与挂载</h4>
<p><strong>内存中的打开文件结构使重复访问不必每次重新解析路径；挂载把文件系统根并入目录树。</strong></p>
<p>系统打开文件表保存打开实例、读写位置、引用计数和指向 inode 的指针。进程打开文件表保存文件描述符及其标志。二者分层避免了每个进程重复保存完整路径和共享状态。</p>
<p>挂载过程：</p>
<ol>
<li>读取待挂载文件系统的超级块；</li>
<li>在内存中建立 vnode/挂载点；</li>
<li>把挂载点目录与目标文件系统根关联；</li>
<li>后续访问该目录项时转入目标文件系统。</li>
</ol>
<p>路径解析遇到挂载点后，从目标文件系统的根继续解析。卸载时要保证没有进程仍在使用该文件系统中的文件。</p>
<p><span>补充</span>VFS（虚拟文件系统）提供统一文件操作接口，允许不同具体文件系统以相同方式挂载。它是操作系统抽象层，不属于所有教材的基础必背细节，但理解它有助于跨文件系统综合题。</p>
<p><span>易错</span></p>
<ol>
<li>挂载点只是目录，不是复制整个文件系统。</li>
<li>卸载失败常见原因是仍有打开文件或工作目录位于该文件系统。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题区分系统打开文件表和进程打开文件表。</li>
<li>综合题结合挂载点分析路径解析顺序。</li>
</ul>
<h4>2.6.3 一致性与日志</h4>
<p><strong>一致性问题来自元数据更新不是原子的；日志先把预定操作记录下来，再提交，以降低崩溃后恢复复杂度。</strong></p>
<p>若同时更新数据块、inode 和空闲位图，崩溃可能使这些更新部分完成。日志文件系统在真正提交前先写日志记录“事务要做哪些修改”；事务完成后再写提交标记。恢复时重放未完成的已提交事务，或撤销未完成事务。</p>
<p><span>补充</span>日志并不是“把文件内容全部写两遍”。它通常只记录元数据或逻辑操作，并且可通过日志区循环复用减少写放大。</p>
<p><span>易错</span></p>
<ol>
<li>日志提高一致性，不保证应用层面的数据逻辑正确；程序仍可能只写一半业务数据。</li>
<li>日志提交和检查点是不同概念：日志记录事务，检查点用于缩短恢复扫描范围。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题解释为什么先写日志、如何恢复。</li>
<li>综合题要求比较写回、日志、检查点在故障恢复中的作用。</li>
</ul>
<h3>2.7 外存空闲空间管理</h3>
<h4>2.7.1 位图大小计算</h4>
<p><strong>位图用一个二进制位表示一个盘块是否空闲，简单且能快速找到连续空间。</strong></p>
<p>设磁盘有 $N$ 个可分配块，位图需要 $N$ 位：</p>
$$
S_{bitmap}=\lceil N/8\rceil\text{ 字节}
$$
<p>若磁盘容量 $C$，盘块大小 $B$，则：</p>
$$
N=C/B
$$
<p>位图中第 $i$ 位对应第 $i$ 个盘块：</p>
$$
\text{字节下标}=\lfloor i/8\rfloor,\qquad \text{位号}=i\bmod8
$$
<p><strong>例题：磁盘 16 GB，盘块 4 KB，求位图所需字节数。</strong></p>
$$
N=16\text{ GB}/4\text{ KB}=4\times1024\times1024=4194304
$$
$$
S=4194304/8=524288\text{ B}=512\text{ KB}
$$
<p>若题目只用 2 KB 记录 16384 个盘块：</p>
$$
16384/8=2048\text{ B}=2\text{ KB}
$$
<p>这说明该空间足够。</p>
<p><span>易错</span></p>
<ol>
<li>位图记录的是“块是否空闲”，不是每个文件的块链表。</li>
<li>GB、GiB、十进制和二进制换算可能不同；题目未说明时按给定单位换算，并注意答案上下文。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>计算题统一到位、字节、块；不要漏除 8。</li>
<li>选择题要求判断位图、空闲表、链表、成组链接各自的适用规模。</li>
</ul>
<h4>2.7.2 空闲表、空闲链表与成组链接</h4>
<p><strong>空闲表适合连续分配，空闲链表管理离散块，成组链接兼顾大量块和内存占用。</strong></p>
<p>空闲表记录连续空闲区的起始块和长度；分配连续文件时可合并相邻项。空闲链表把空闲块用指针连接，分配一个块时从链头取出。成组链接把大量块号分组存放在若干索引块中，既不必连续存放全部空闲块号，也不必维护极长的单链表。</p>
<p>成组链接典型操作：</p>
<pre class="code"><span>C</span><code>Block *alloc_block() {
    GroupHeader *g = get_group_header();
    <span>if</span> (g-&gt;count == <span>0</span>) {
        <span>/* 该组块号实际指向下一组索引块 */</span>
        GroupHeader *next = load_next_group(g-&gt;next_group_block);
        free_block(g);
        current_group = next;
    }
    Block *b = get_block(current_group-&gt;blocks[--current_group-&gt;count]);
    <span>return</span> b;
}</code></pre>
<p><strong>成组链接例题：每组保存 3 个空闲块号；当前组块号为 20，其内容为 12、15、18，且有一个下一组指针 30。连续分配两个块。</strong></p>
<p>分配过程：</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>当前组剩余</th>
<th>分配块</th>
</tr>
</thead>
<tbody>
<tr>
<td>初始</td>
<td>3（12,15,18）</td>
<td>—</td>
</tr>
<tr>
<td>第1次</td>
<td>2（15,18）</td>
<td>18</td>
</tr>
<tr>
<td>第2次</td>
<td>1（15）</td>
<td>15</td>
</tr>
</tbody>
</table></div>
<p>两次分配后当前组只剩 15。若再分配一次且当前组为空，则先把 20 作为普通空闲块释放或回收，再读取下一组 30 的块号。不同教材对“组头块本身何时加入空闲”规定不同，考试应按题目约定。</p>
<p><span>易错</span></p>
<ol>
<li>成组链接的下一组指针可能位于当前组的某个特殊位置；不要和普通数据块号混淆。</li>
<li>回收时要判断是否填满当前组，满组后需要新建立组头。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题要求区分四种管理方法的块连续性和内存开销。</li>
<li>手工模拟题按“取块/回收、修改计数、必要时切换组”的顺序写状态表。</li>
</ul>
<h3>2.8 文件系统性能与磁盘 I/O 综合题</h3>
<h4>2.8.1 混合索引与路径解析综合题</h4>
<p><strong>性能综合题要把目录解析、inode、间接索引、数据块访问逐层相加，并明确哪些已在内存。</strong></p>
<p>设读取逻辑块 $b$ 所需磁盘访问次数为 $A_{block}(b)$，路径有 $d$ 级目录，每级目录访问一个目录块。若目录 inode、目标 inode 不在内存，则：</p>
$$
A=A_{dir}+A_{inode}+A_{block}(b)
$$
<p>若题目声明相关目录项和目标 inode 已在内存，则不必重复加入。</p>
<p><strong>例题：磁盘 1 KB 块，4 字节块号，UNIX 混合索引；目标文件位于一级间接块，其数据块尚未在缓存。路径解析需访问 3 个目录块和 1 个目标 inode，均不在内存。求读取第 100 个数据字节的访问次数。</strong></p>
<p>第 100 字节位于第 0 个数据块，一级间接块号从 inode 的直接项之外开始。该例中第 100 字节实际落在直接块范围，因此需要先判断层级：</p>
$$
100/1024=0
$$
<p>第 0 个数据块属于直接块。若目标 inode 已在内存，则只需 1 次数据块访问；但本题目录和目标 inode 不在内存：</p>
$$
3+1+1=5\text{ 次}
$$
<p>前 3 次为目录块，1 次为目标 inode，1 次为数据块。</p>
<p><strong>例题：读取第 5000 字节，块大小 1 KB。</strong></p>
$$
5000/1024=4
$$
<p>属于第 4 个数据块。10 个直接项覆盖 0～9，因此仍是直接块。若 inode 在内存、数据块不在缓存，只需 1 次数据块访问。若目录、inode 均不在内存，则另加目录和目标 inode 访问。</p>
<p><span>易错</span></p>
<ol>
<li>计算逻辑块号时是整数除法；不要先减 1 再除，除非题目明确块从 1 编号。</li>
<li>“inode 已在内存”是前提，不是默认事实；题目未说明时通常应按完整磁盘访问分析。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>完整解题步骤：判断块号→判断直接/一级/二级/三级→列目录与 inode 前提→逐层加磁盘访问。</li>
<li>综合题常问“至少多少次”，此时应假定目录项、inode、页表等已在缓存，但仍要访问目标数据。</li>
</ul>
<h4>2.8.2 连续插入与链式修改访问次数</h4>
<p><strong>物理结构决定插入代价：连续结构可能移动大量块，链式结构必须逐块扫描。</strong></p>
<p>连续文件插入一个逻辑块可能要把其后所有块后移。设文件有 $n$ 个块，插入点后有 $k$ 个块，每个块读写各一次，新块写一次：</p>
$$
A=2k+1
$$
<p>若使用隐式链接，定位第 $i$ 块需要访问 $i+1$ 个块，但插入时只需修改前后指针，不必移动其他数据。</p>
<p><strong>例题：隐式链接文件有 30 个块，在第 29 块后插入新块。假设目录、首块已知。</strong></p>
<p>先访问第 1～29 块定位，共 29 次；访问第 29 块后可得第 30 块地址。修改第 29 块指针并写新块：读取第 29 块、写第 29 块、写新块，共 3 次。若首块已知且不重新读，定位路径已包含第 29 块，则常见答案是：</p>
$$
29+2=31\text{ 次}
$$
<p>若每个中间链接都只访问一次并保留修改，则按“为读取链接而访问的数据块”统计为 29 次，再写第 29 块和新块，合计 31 次。</p>
<p><span>易错</span></p>
<ol>
<li>链式定位必须沿着块号前进，不能像连续结构一样直接算出第 29 块地址。</li>
<li>块内指针占用空间会减少每块的可用数据量；最大文件长度计算要扣除指针。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>比较题要求同时写出移动块数、读写次数和最终目录/FCB 变化。</li>
<li>大题常要求给出“至少”的访问次数，因此不能把已缓存项重复计入。</li>
</ul>
<p>（第二章至此完成。下一章将覆盖 I/O 层次、控制方式、中断、缓冲、设备分配、磁盘调度、SSD/NVMe 与跨章综合链路。）</p>
</section><section><h2><span>▾</span>六、输入/输出管理</h2>
<h3>3.1 I/O 软件层次与完整请求流程</h3>
<h4>3.1.1 五层职责</h4>
<p><strong>I/O 软件按“用户接口—通用功能—设备相关—中断响应—硬件”分层，使上层程序尽量与设备细节隔离。</strong></p>
<div><table>
<thead>
<tr>
<th>层次</th>
<th>主要职责</th>
</tr>
</thead>
<tbody>
<tr>
<td>用户层 I/O</td>
<td>库函数、格式化、缓冲接口</td>
</tr>
<tr>
<td>设备独立性软件</td>
<td>命名、保护、通用块/字符接口、设备分配</td>
</tr>
<tr>
<td>设备驱动程序</td>
<td>设备寄存器、命令序列、设备特有协议</td>
</tr>
<tr>
<td>中断处理程序</td>
<td>确认中断、保存状态、唤醒等待者</td>
</tr>
<tr>
<td>硬件</td>
<td>控制器、端口、DMA、设备本身</td>
</tr>
</tbody>
</table></div>
<p>用户层不直接操纵端口；设备驱动把统一请求翻译成设备命令；中断处理完成底层响应；设备独立性软件向用户提供一致接口。</p>
<p><strong>一次读请求完整流程：</strong></p>
<pre class="code"><span>TEXT</span><code>用户调用 read(fd,buf,len)
   ↓
库函数检查参数，进入系统调用
   ↓
设备独立性软件根据 fd 找到打开对象、检查权限、确定设备或逻辑块号
   ↓
设备驱动构造控制器命令、设置寄存器、启动设备
   ↓
进程阻塞等待；CPU 调度其他任务
   ↓
设备完成，控制器发中断
   ↓
中断处理程序读取状态，唤醒等待进程或加入完成队列
   ↓
驱动完成后续处理，把数据交给缓冲区
   ↓
内核把数据复制到用户缓冲区，read 返回</code></pre>
<p>伪代码：</p>
<pre class="code"><span>C</span><code><span>int</span> sys_read(<span>int</span> fd, <span>void</span> *buf, <span>int</span> len) {
    OpenFile *of = get_open_file(current, fd);
    <span>if</span> (!of || !perm_ok(of, READ)) <span>return</span> -EPERM;
    Buffer *b = get_block_buffer(of-&gt;inode, of-&gt;offset / BLOCK_SIZE);
    <span>int</span> copied = copy_to_user(buf, b-&gt;data, len);
    of-&gt;offset += copied;
    <span>return</span> copied;
}</code></pre>
<p><span>易错</span></p>
<ol>
<li>系统调用返回不等于设备操作在用户态完成；设备启动后进程可能阻塞。</li>
<li>设备驱动负责具体设备，但不是直接替代中断处理；中断到来后仍由中断处理程序响应。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题要求把功能归到正确层次。</li>
<li>综合题要求按“用户层→独立层→驱动→中断→硬件”写出完整调用链。</li>
</ul>
<h3>3.2 设备分类、控制器与 I/O 接口编址</h3>
<h4>3.2.1 块设备与字符设备</h4>
<p><strong>块设备以定长块为单位随机访问，字符设备以字符流顺序处理。</strong></p>
<div><table>
<thead>
<tr>
<th>类型</th>
<th>单位</th>
<th>访问方式</th>
<th>典型设备</th>
</tr>
</thead>
<tbody>
<tr>
<td>块设备</td>
<td>块</td>
<td>随机、可缓存</td>
<td>磁盘、SSD</td>
</tr>
<tr>
<td>字符设备</td>
<td>字节/字符</td>
<td>顺序流</td>
<td>终端、串口</td>
</tr>
<tr>
<td>独占设备</td>
<td>临界资源</td>
<td>单进程使用</td>
<td>打印机、磁带</td>
</tr>
<tr>
<td>共享设备</td>
<td>可并发访问</td>
<td>分时共享</td>
<td>磁盘</td>
</tr>
<tr>
<td>虚拟设备</td>
<td>由软件模拟</td>
<td>提高利用率</td>
<td>SPOOLing 打印机</td>
</tr>
</tbody>
</table></div>
<p>独占设备必须分配后才可使用，使用完释放；共享设备可通过调度让多个进程并发使用，但并发不等于同时。虚拟设备借助外存和后台进程，把物理独占设备表现为多个逻辑设备。</p>
<p><span>易错</span></p>
<ol>
<li>共享设备通常也一次只能执行一个 I/O 命令，只是从进程视角看可以分时。</li>
<li>块设备随机访问能力不等于不需要调度；寻道、旋转和命令队列仍影响性能。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题要求判断设备类别和共享方式。</li>
<li>综合题常结合设备分配安全性，要求说明打印机为何需要 SPOOLing。</li>
</ul>
<h4>3.2.2 控制器、端口统一编址与独立编址</h4>
<p><strong>I/O 接口包含设备状态、命令、数据等寄存器；CPU 可以通过独立 I/O 指令或内存映射方式访问它们。</strong></p>
<p>统一编址（内存映射 I/O）把设备寄存器映射到物理地址空间，可用普通访存指令访问；独立编址设置单独的 I/O 地址空间，通常使用专用 <code>in/out</code> 指令。</p>
<p>设独立 I/O 地址线有 $a$ 位，则最多可寻址 $2^a$ 个 I/O 端口；若数据总线为 $w$ 位，一次可传输的数据量受其限制。</p>
<p><strong>例题：某系统 I/O 端口地址 16 位，数据总线 32 位。求最大独立端口数和端口访问字长。</strong></p>
<p>最大端口数：</p>
$$
2^{16}=65536
$$
<p>每次端口访问通常传输 32 位，即 4 字节。</p>
<p>控制器通常由处理器/接口逻辑、寄存器、内部缓冲区、控制逻辑组成。CPU 写入命令寄存器启动操作，轮询或中断获知完成，再从数据寄存器读取/写入。</p>
<p><span>易错</span></p>
<ol>
<li>I/O 端口数由端口地址线决定，不必然等于物理设备数量。</li>
<li>内存映射 I/O 占用物理地址，但不会因此“占用全部物理内存”；具体范围由硬件设计决定。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题区分统一/独立编址及访问指令。</li>
<li>计算题根据地址线位数求端口数量。</li>
</ul>
<h3>3.3 I/O 控制方式</h3>
<h4>3.3.1 程序查询方式</h4>
<p><strong>程序查询由 CPU 不断读取设备状态，设备未就绪就持续轮询。</strong></p>
<pre class="code"><span>C</span><code><span>void</span> programmed_io_read(Device *d, <span>void</span> *buf, <span>int</span> n) {
    <span>for</span> (<span>int</span> i = <span>0</span>; i &lt; n; i++) {
        <span>while</span> (!(*d-&gt;status &amp; READY)) ;   <span>/* 持续轮询 */</span>
        buf[i] = *d-&gt;data;
    }
}</code></pre>
<p>CPU 参与每一次数据传送。设每次传输数据量为 $B$，总数据量为 $D$，CPU 处理每个单位所需时间 $t_c$，则 CPU 忙碌时间近似为：</p>
$$
T_{busy}\approx D/B\times t_c
$$
<p>查询方式下 CPU 占用率接近 100%，因为 CPU 必须等待慢速设备。</p>
<p><span>易错</span></p>
<ol>
<li>程序查询不是中断；CPU 主动等待，设备不会主动打断 CPU。</li>
<li>查询可能漏掉短时状态变化，除非设备状态由控制器锁存。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题要求根据“持续测试状态位”判断方式。</li>
<li>计算题要求说明 CPU 占用率及等待时间。</li>
</ul>
<h4>3.3.2 程序中断方式</h4>
<p><strong>程序中断方式在设备就绪时主动通知 CPU，使 CPU 不必持续轮询；但每个数据单位通常仍需 CPU 参与复制。</strong></p>
<p>CPU 启动设备后执行其他任务；设备完成后发中断。中断处理程序读状态、传输数据并唤醒进程。</p>
<p>设每次中断传输一个单位数据 $B$，总时间 $T$ 内传输数据量 $D$，CPU 处理一次中断的时间为 $t_{isr}$。中断带来的 CPU 占用率近似为：</p>
$$
U_{int}=\frac{D}{B}\times\frac{t_{isr}}{T}
$$
<p>若数据传输率为 $R=D/T$，则：</p>
$$
U_{int}=R\times\frac{t_{isr}}{B}
$$
<p><strong>例题：设备以 1000 B/s 产生数据，每个中断传输 4 B，CPU 处理一次中断 20 μs。求 CPU 占用率。</strong></p>
$$
R=1000\text{ B/s}
$$
$$
B=4\text{ B}
$$
$$
U=1000\times20\times10^{-6}/4=0.005=0.5\%
$$
<p>但此公式只统计中断服务时间；若 CPU 还要执行轮询式状态等待，占用率会更高。</p>
<p><span>易错</span></p>
<ol>
<li>中断不是“完全不用 CPU”；它只避免忙等，仍要处理中断和复制数据。</li>
<li>中断传输率不等于设备数据传输率；CPU 来不及处理时可能发生数据丢失。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题区分中断与 DMA 的 CPU 参与度。</li>
<li>计算题先统一 s、μs 等单位，再代入 CPU 占用率公式。</li>
</ul>
<h4>3.3.3 DMA 方式与通道</h4>
<p><strong>DMA 让设备绕过 CPU 直接访问内存，CPU 只在传输开始和结束时参与；通道进一步把 I/O 指令组织成程序，由 I/O 处理器执行。</strong></p>
<p>DMA 流程：</p>
<ol>
<li>CPU 设置内存起始地址、传输字节数、设备方向；</li>
<li>DMA 控制器接管总线，在设备与内存间传输；</li>
<li>传输完成或出错后 DMA 发中断；</li>
<li>CPU 处理完成中断。</li>
</ol>
<p>设数据总量 $D$，总线持续传输率 $R_b$，DMA 启动和中断处理总时间 $t_s$，忽略总线争用：</p>
$$
T_{DMA}\approx t_s+D/R_b
$$
<p>CPU 只需配置和收尾，不必逐字节参与。</p>
<p>通道是一种专用 I/O 处理器，执行通道程序。它比 DMA 控制器功能更强，可处理复杂的命令链和多种设备操作。</p>
<p><strong>例题：外设通过 DMA 向内存传输 16 KB，总线持续传输率 8 MB/s，DMA 启动与完成中断共 12 μs。忽略总线争用，求传输时间和 CPU 干预时间。</strong></p>
$$
D=16\text{ KB}=16384\text{ B}
$$
$$
16384/(8\times1024\times1024)=0.002\text{ s}=2\text{ ms}
$$
$$
T=2\text{ ms}+0.012\text{ ms}=2.012\text{ ms}
$$
<p>CPU 干预只有配置和完成中断，数据传输期间 CPU 可执行其他任务。</p>
<p><span>易错</span></p>
<ol>
<li>DMA 仍需要 CPU 进行初始化，传输结束也需要中断；只是中间数据路径绕开 CPU。</li>
<li>DMA 占用系统总线，与 CPU 访存可能发生争用；高带宽设备可能降低 CPU 可用带宽。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>计算题要求比较 DMA 与中断的 CPU 占用率。</li>
<li>选择题判断 DMA、通道、中断各自的功能边界。</li>
</ul>
<h4>3.3.4 中断与 DMA 完整对比</h4>
<div><table>
<thead>
<tr>
<th>维度</th>
<th>程序中断</th>
<th>DMA</th>
<th>通道</th>
</tr>
</thead>
<tbody>
<tr>
<td>数据路径</td>
<td>设备→CPU→内存</td>
<td>设备→内存</td>
<td>设备→内存</td>
</tr>
<tr>
<td>CPU 参与粒度</td>
<td>每个单位或每次中断</td>
<td>每次 DMA 传输</td>
<td>整个通道程序</td>
</tr>
<tr>
<td>并行度</td>
<td>设备与 CPU 中断处理有重叠</td>
<td>传输与 CPU 高度并行</td>
<td>传输与 CPU 并行</td>
</tr>
<tr>
<td>实现复杂度</td>
<td>较低</td>
<td>中</td>
<td>高</td>
</tr>
<tr>
<td>适合场景</td>
<td>低速、少量、字符设备</td>
<td>高速块传输</td>
<td>大量异构设备</td>
</tr>
</tbody>
</table></div>
<p><span>易错</span></p>
<ol>
<li>DMA 控制器本身不一定有通用计算能力；通道更接近专用处理器。</li>
<li>高速并不自动意味着 DMA 最优；极少量数据的中断或 PIO 可能延迟更低。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>表格填空或排序题要求按 CPU 干预粒度、并行度、适用设备分类。</li>
</ul>
<h3>3.4 中断处理</h3>
<h4>3.4.1 响应优先级与处理优先级</h4>
<p><strong>响应优先级决定中断到达时谁先打断 CPU；处理优先级决定中断服务程序中谁可打断谁。两者可以不同。</strong></p>
<p>响应优先级由硬件排队器或向量号决定。处理优先级可由中断屏蔽字动态设置：屏蔽位为 1 表示当前进程/内核不响应对应中断。</p>
<p>设中断优先级为 $1,2,3,4$，其中 1 最高。某时刻处理中断 3，屏蔽字允许优先级 1、2，屏蔽 3、4。新中断 2 可打断 3；新中断 4 不能打断 3。</p>
<pre class="code"><span>C</span><code><span>void</span> do_interrupt(<span>int</span> irq) {
    <span>int</span> saved_mask = set_interrupt_mask(priority_table[irq].allowed);
    handle_device(irq);
    acknowledge(irq);
    restore_interrupt_mask(saved_mask);
}</code></pre>
<p><span>易错</span></p>
<ol>
<li>响应优先级高不代表服务时间一定更短。</li>
<li>屏蔽不是撤销已发生的中断；它只是延迟当前对后续中断的响应。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题要求解释响应优先级与处理优先级为何分离。</li>
<li>综合题给出优先级和屏蔽字，要求推导执行顺序。</li>
</ul>
<h4>3.4.2 中断屏蔽字改变处理顺序推演</h4>
<p><strong>改变屏蔽字可以产生嵌套中断，处理顺序由“到达时间＋新屏蔽规则”共同决定。</strong></p>
<p><strong>例题：中断 A、B、C 的响应优先级为 A＞B＞C。初始屏蔽字为全 0，即屏蔽所有同级及更低优先级。处理 B 时把屏蔽字改为允许 A、屏蔽 B、允许 C。中断到达顺序为 B、A、C。</strong></p>
<div><table>
<thead>
<tr>
<th>时间</th>
<th>事件</th>
<th>当前状态</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>B 到达</td>
<td>初始可处理</td>
<td>开始处理 B</td>
</tr>
<tr>
<td>2</td>
<td>A 到达</td>
<td>B 屏蔽字允许 A</td>
<td>A 打断 B</td>
</tr>
<tr>
<td>3</td>
<td>C 到达</td>
<td>A 优先级高于 C</td>
<td>C 暂不处理</td>
</tr>
<tr>
<td>4</td>
<td>A 完成</td>
<td>回到 B</td>
<td>恢复 B 上下文</td>
</tr>
<tr>
<td>5</td>
<td>B 未完成时发生 C</td>
<td>未屏蔽 C</td>
<td>取决于 B 是否仍处于更高处理态</td>
</tr>
</tbody>
</table></div>
<p>若处理 A 时保持原始屏蔽，C 仍被屏蔽，则 A 完成后回到 B；B 结束后再处理 C。最终顺序为 B→A→C。</p>
<p><span>易错</span></p>
<ol>
<li>即使屏蔽字允许低优先级中断，当前处理中也可能由更高优先级策略继续屏蔽；必须按服务程序设置的屏蔽字判断。</li>
<li>多重中断并不等于所有中断都可嵌套；能否嵌套取决于实际屏蔽字。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>大题要求按时间轴列出到达、屏蔽、完成、恢复动作。</li>
<li>完整步骤：写出初始响应→开始服务→列出新屏蔽字→检查后续到达→确定嵌套/延迟→回到原服务。</li>
</ul>
<h4>3.4.3 多重中断</h4>
<p><strong>多重中断允许高优先级中断打断低优先级服务程序，但需要保存中断现场并防止栈溢出。</strong></p>
<p>多重中断保存当前 PC、寄存器、旧屏蔽字等；中断返回时恢复。若允许过多嵌套且每次保存现场，可能增加栈空间和管理开销。</p>
<p><span>易错</span></p>
<ol>
<li>多重中断需要硬件和操作系统共同支持，不是“只要有中断就能嵌套”。</li>
<li>频繁嵌套可能导致栈溢出或优先级反转，必须设置合理深度和优先级。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题要求识别多重中断的必要条件。</li>
<li>综合题结合时间轴，要求给出中断服务完成顺序。</li>
</ul>
<h3>3.5 设备驱动程序与设备独立性</h3>
<h4>3.5.1 设备驱动程序</h4>
<p><strong>设备驱动是内核中与具体设备强相关的模块，负责解释通用命令、操作寄存器并处理设备中断。</strong></p>
<p>驱动通常包括：初始化、打开/关闭、读/写、控制、中断处理。它把统一 I/O 请求转换为控制器可识别的命令序列。</p>
<pre class="code"><span>C</span><code><span>typedef</span> <span>struct</span> {
    <span>int</span> (*open)(Inode *, <span>int</span>);
    <span>int</span> (*read)(OpenFile *, <span>void</span> *, <span>int</span>);
    <span>int</span> (*write)(OpenFile *, <span>const</span> <span>void</span> *, <span>int</span>);
    <span>int</span> (*ioctl)(OpenFile *, <span>int</span>, <span>void</span> *);
    <span>int</span> (*close)(OpenFile *);
} FileOperations;</code></pre>
<p><span>易错</span></p>
<ol>
<li>驱动在内核态执行，错误可能破坏整个系统；用户程序不能直接执行驱动内部函数。</li>
<li>同一驱动可能支持一类兼容设备，不是必须一对一绑定。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题要求判断驱动承担的是设备相关还是设备无关功能。</li>
</ul>
<h4>3.5.2 设备独立性</h4>
<p><strong>设备独立性让程序按逻辑名使用设备，不绑定具体物理端口。</strong></p>
<p>设备独立性软件维护逻辑设备到物理设备的映射、统一缓冲接口、命名空间、权限检查。用户程序使用 <code>/dev/xxx</code> 或文件描述符，不必知道寄存器地址。</p>
<p>优点：程序可移植；设备可更换；统一接口便于缓冲和错误处理。代价是增加一层间接与转换。</p>
<p><span>易错</span></p>
<ol>
<li>设备独立性不是“所有设备接口完全相同”；底层仍由驱动处理差异。</li>
<li>块设备和字符设备的统一接口可能只是文件操作表，并不表示语义完全一致。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题要求说明为何按逻辑设备名访问能提高可移植性。</li>
<li>综合题让考生把某个操作归入独立层或驱动层。</li>
</ul>
<h3>3.6 缓冲管理</h3>
<h4>3.6.1 单缓冲、双缓冲与并行处理</h4>
<p><strong>缓冲通过暂存数据使 CPU 与设备可以流水，并减少低速设备产生中断的频率。</strong></p>
<p>设输入一块数据到缓冲区的时间为 $T$，CPU 处理该块时间为 $C$，从系统缓冲区复制到用户区的时间为 $M$。单缓冲近似处理一块的时间为：</p>
$$
T_{single}=\max(T,C+M)
$$
<p>若输入和处理能够重叠，双缓冲可使总时间接近：</p>
$$
T_{double}=T+C+M
$$
<p>但要注意，处理第 $k$ 块时，输入可能占用另一块；连续流水不能简单把每块都压缩到 $\max(T,C)$。</p>
<p><strong>例题：磁盘连续读 3 块，每块输入 20 ms，CPU 处理 10 ms，复制到用户区 5 ms。</strong></p>
<p>单缓冲：</p>
$$
\max(20,10+5)=20\text{ ms}
$$
<p>总处理时间近似：</p>
$$
3\times20=60\text{ ms}
$$
<p>双缓冲允许输入与处理重叠，关键路径大致为第一块 20 ms，此后每块 20 ms，并最后补一段 CPU 处理：</p>
$$
20\times3+15=75\text{ ms}
$$
<p>如果采用“上一步复制与下一步输入并行”的模型，具体结果取决于题目规定。因此解题时必须先定义缓冲区切换方式，不能直接套唯一公式。</p>
<p><span>易错</span></p>
<ol>
<li>双缓冲不是每块都按 $\max(T,C)$；最后一块仍需 CPU 处理。</li>
<li>缓冲能减少等待，但不能使设备传输速率超过硬件上限。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>时间轴题要画“输入/处理/复制”三个状态，写清块号与时间。</li>
<li>完整步骤：确定每块操作→检查双缓冲重叠条件→画时间线→统计完成时刻。</li>
</ul>
<h4>3.6.2 循环缓冲与缓冲池</h4>
<p><strong>循环缓冲把多个缓冲区构成环形队列；缓冲池按空闲、输入、输出队列动态分配。</strong></p>
<p>循环缓冲用输入指针、输出指针和计数管理：</p>
<pre class="code"><span>C</span><code><span>typedef</span> <span>struct</span> {
    Buffer *buf[N];
    <span>int</span> in, out, count;
    Mutex lock;
    Cond not_empty, not_full;
} CircularBuffer;</code></pre>
<p>当 <code>count == N</code> 时缓冲满，生产者等待；<code>count == 0</code> 时缓冲空，消费者等待。</p>
<p>缓冲池通常把缓冲区分为空闲、输入、输出三类队列。生产者从空闲队列取块，填充后移入输入队列；消费者取块处理，再归还空闲队列。</p>
<p><strong>例题：循环缓冲 4 个块，生产者依次放入 A、B、C、D、E。当放入第 5 块时状态如何？</strong></p>
<p>前 4 块使缓冲区变满，计数为 4。第 5 块到达时：</p>
<ul>
<li>若生产者阻塞：等待消费者取走数据；</li>
<li>若覆盖：按具体策略覆盖 <code>out</code> 指向的块；</li>
<li>若丢弃：丢弃 E 并记录溢出。</li>
</ul>
<p>题目未说明覆盖策略时，不能擅自假定“覆盖”。</p>
<p><span>易错</span></p>
<ol>
<li>循环缓冲“逻辑环形”不等于物理上把内存连成环；只是指针模 $N$ 回绕。</li>
<li>缓冲池中的块可能被输入、输出、空闲三类队列共享，必须由锁和状态保护。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题要求说明循环缓冲的生产者—消费者条件。</li>
<li>计算题要求画指针、计数变化并判断是否阻塞。</li>
</ul>
<h3>3.7 设备分配与回收</h3>
<h4>3.7.1 DCT、COCT、CHCT、SDT</h4>
<p><strong>设备数据结构把设备、控制器、通道层层关联，并记录当前分配状态。</strong></p>
<div><table>
<thead>
<tr>
<th>缩写</th>
<th>含义</th>
<th>主要字段</th>
</tr>
</thead>
<tbody>
<tr>
<td>DCT</td>
<td>设备控制表</td>
<td>设备类型、状态、队列、对应控制器</td>
</tr>
<tr>
<td>COCT</td>
<td>控制器控制表</td>
<td>控制器状态、通道指针、等待队列</td>
</tr>
<tr>
<td>CHCT</td>
<td>通道控制表</td>
<td>通道状态、控制器队列</td>
</tr>
<tr>
<td>SDT</td>
<td>系统设备表</td>
<td>全部设备总览、驱动入口、引用计数</td>
</tr>
</tbody>
</table></div>
<p>分配流程：查 SDT 找到 DCT→检查设备忙闲→沿控制器、通道判断通路→若通路均空闲则分配→否则进入等待队列。</p>
<pre class="code"><span>C</span><code><span>int</span> allocate_device(<span>int</span> devno, PCB *p) {
    DCT *d = &amp;system_device_table[devno];
    <span>if</span> (d-&gt;status == BUSY) {
        enqueue(d-&gt;wait_queue, p);
        <span>return</span> -EBUSY;
    }
    COCT *c = d-&gt;controller;
    CHCT *ch = c-&gt;channel;
    <span>if</span> (c-&gt;busy || ch-&gt;busy) {
        enqueue(ch-&gt;wait_queue, p);
        <span>return</span> -EBUSY;
    }
    d-&gt;owner = p;
    c-&gt;busy = ch-&gt;busy = <span>1</span>;
    <span>return</span> <span>0</span>;
}</code></pre>
<p><span>易错</span></p>
<ol>
<li>设备空闲不代表控制器或通道一定空闲；分配要检查整条通路。</li>
<li>SDT 是系统级总表，DCT 描述具体设备，不能混淆。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题要求把字段归入正确控制表。</li>
<li>综合题要求画设备—控制器—通道关系并判断是否有可用通路。</li>
</ul>
<h4>3.7.2 分配安全性与死锁</h4>
<p><strong>设备分配要考虑请求边和分配边是否形成环路；破坏环路或采用预分配可提高安全性。</strong></p>
<p>死锁四个条件：互斥、占有且等待、不可抢占、循环等待。设备分配可通过：</p>
<ul>
<li>静态预分配所有所需设备；</li>
<li>按固定顺序申请；</li>
<li>允许抢占高优先级任务；</li>
<li>超时或回滚。</li>
</ul>
<p>但是，预分配可能降低设备利用率。安全状态要求存在至少一个分配序列使所有进程最终完成。</p>
<p><span>易错</span></p>
<ol>
<li>设备忙排队不等于死锁；只有循环等待且没有外力打破时才是死锁。</li>
<li>SPOOLing 通过共享队列减少独占等待，但不自动解决所有死锁。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题要求识别哪条措施破坏哪个死锁条件。</li>
<li>综合题要求画资源分配图并判断是否存在环路。</li>
</ul>
<h4>3.7.3 SPOOLing 组成与打印机共享</h4>
<p><strong>SPOOLing 用磁盘输入井/输出井和后台进程把独占设备虚拟成可排队共享的设备。</strong></p>
<p>组成：</p>
<div><table>
<thead>
<tr>
<th>部分</th>
<th>职责</th>
</tr>
</thead>
<tbody>
<tr>
<td>输入井</td>
<td>暂存输入数据</td>
</tr>
<tr>
<td>输出井</td>
<td>暂存输出数据</td>
</tr>
<tr>
<td>预输入进程</td>
<td>把输入设备数据送入输入井</td>
</tr>
<tr>
<td>缓输出进程</td>
<td>把输出井数据送到独占设备</td>
</tr>
<tr>
<td>井管理程序</td>
<td>管理作业队列和盘块</td>
</tr>
</tbody>
</table></div>
<p>打印机是典型的独占设备。多个进程把打印任务写入输出井，后台守护进程按队列依次打印，用户进程不必等待物理打印机。</p>
<p><strong>例题：3 个进程同时请求打印机，物理打印机 1 台，无 SPOOLing。若采用 SPOOLing，分析是否能同时提交。</strong></p>
<p>无 SPOOLing 时，只有一个进程能占有打印机，其他进程必须等待。SPOOLing 下，三个进程都可将数据写入输出井，从“提交打印任务”角度看可并发；但后台物理打印机仍顺序服务，只是用户不必同步阻塞在设备。</p>
<p><span>易错</span></p>
<ol>
<li>虚拟设备提高提交并发度，不提高物理设备的并行输出速率。</li>
<li>输出井需要磁盘空间；空间不足时仍可能阻塞或拒绝任务。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题要求识别 SPOOLing 的组成部分。</li>
<li>综合题说明打印机为何由独占变为共享，以及后台进程的职责。</li>
</ul>
<h3>3.8 磁盘调度</h3>
<h4>3.8.1 FCFS、SSTF、SCAN、C-SCAN、LOOK、C-LOOK 手算</h4>
<p><strong>磁盘调度先按当前磁头位置和方向确定下一个服务请求，再累计各段寻道距离。</strong></p>
<p>统一示例：磁道 0～199，当前磁头在 53，初始向磁道号增大方向移动，请求队列为 98、183、37、122、14、124、65、67。后续算法统一保留初始方向。</p>
<p><strong>FCFS：严格按到达顺序服务。</strong></p>
<div><table>
<thead>
<tr>
<th>顺序</th>
<th>53→98</th>
<th>98→183</th>
<th>183→37</th>
<th>37→122</th>
<th>122→14</th>
<th>14→124</th>
<th>124→65</th>
<th>65→67</th>
</tr>
</thead>
<tbody>
<tr>
<td>距离</td>
<td>45</td>
<td>85</td>
<td>146</td>
<td>85</td>
<td>108</td>
<td>110</td>
<td>59</td>
<td>2</td>
</tr>
</tbody>
</table></div>
<p>总寻道距离：</p>
$$
45+85+146+85+108+110+59+2=640
$$
<p>平均寻道长度：</p>
$$
640/8=80
$$
<p><strong>SSTF：每次选择离当前磁头最近的未服务请求。</strong></p>
<p>从 53 开始，最近为 65；后续按 65、67、37、14、98、122、124、183 服务。距离：</p>
<div><table>
<thead>
<tr>
<th>顺序</th>
<th>53→65</th>
<th>65→67</th>
<th>67→37</th>
<th>37→14</th>
<th>14→98</th>
<th>98→122</th>
<th>122→124</th>
<th>124→183</th>
</tr>
</thead>
<tbody>
<tr>
<td>距离</td>
<td>12</td>
<td>2</td>
<td>30</td>
<td>23</td>
<td>84</td>
<td>24</td>
<td>2</td>
<td>59</td>
</tr>
</tbody>
</table></div>
<p>合计：</p>
$$
12+2+30+23+84+24+2+59=236
$$
<p>平均：</p>
$$
236/8=29.5
$$
<p><strong>SCAN：沿当前方向扫描到最后一个请求后反向。</strong></p>
<p>服务 65、67、98、122、124、183，然后反向服务 37、14。距离：</p>
<div><table>
<thead>
<tr>
<th>段</th>
<th>距离</th>
</tr>
</thead>
<tbody>
<tr>
<td>53→65</td>
<td>12</td>
</tr>
<tr>
<td>65→67</td>
<td>2</td>
</tr>
<tr>
<td>67→98</td>
<td>31</td>
</tr>
<tr>
<td>98→122</td>
<td>24</td>
</tr>
<tr>
<td>122→124</td>
<td>2</td>
</tr>
<tr>
<td>124→183</td>
<td>59</td>
</tr>
<tr>
<td>183→37</td>
<td>146</td>
</tr>
<tr>
<td>37→14</td>
<td>23</td>
</tr>
</tbody>
</table></div>
<p>合计：</p>
$$
12+2+31+24+2+59+146+23=299
$$
<p>平均：</p>
$$
299/8=37.375
$$
<p><strong>C-SCAN：单向扫描，到最大请求后跳回最小请求，再继续单向服务。</strong></p>
<p>服务 65、67、98、122、124、183，然后跳到 14，再服务 37。这里“跳回距离”按从 183 到 14：</p>
$$
183-14=169
$$
<div><table>
<thead>
<tr>
<th>段</th>
<th>距离</th>
</tr>
</thead>
<tbody>
<tr>
<td>53→65</td>
<td>12</td>
</tr>
<tr>
<td>65→67</td>
<td>2</td>
</tr>
<tr>
<td>67→98</td>
<td>31</td>
</tr>
<tr>
<td>98→122</td>
<td>24</td>
</tr>
<tr>
<td>122→124</td>
<td>2</td>
</tr>
<tr>
<td>124→183</td>
<td>59</td>
</tr>
<tr>
<td>183→14</td>
<td>169</td>
</tr>
<tr>
<td>14→37</td>
<td>23</td>
</tr>
</tbody>
</table></div>
<p>合计：</p>
$$
12+2+31+24+2+59+169+23=322
$$
<p>平均：</p>
$$
322/8=40.25
$$
<p><strong>LOOK：沿当前方向服务到该方向最后一个请求即反向，不空走到端点。</strong></p>
<p>服务 65、67、98、122、124、183 后反向，与本题 SCAN 访问顺序相同，因最后一个请求恰好在 183，但 LOOK 不继续走到端点 199。本题从 183 直接回到 37，总距离：</p>
$$
12+2+31+24+2+59+146+23=299
$$
<p>本题因最大请求为 183，LOOK 与 SCAN 结果相同。若磁道端点为 199，而最大请求低于端点，两者可能不同。</p>
<p><strong>C-LOOK：单向服务到最大请求后跳回最小请求。</strong></p>
<p>服务顺序与 C-SCAN 相同，但跳回距离从 183 到 14 为 169，不再经过端点。本题结果 322。</p>
<p>若题目采用“跳回磁道 0”的模型，则跳回距离为 183。此时合计：</p>
$$
299+183=482
$$
<p>平均：</p>
$$
482/8=60.25
$$
<p>不同教材对 C-SCAN/C-LOOK 跳回位置可能规定为最低请求或磁盘端点，因此必须明确题目约定。</p>
<img/>
<p><em>图 1：SSTF 总寻道距离最小，但远端请求可能饥饿；SCAN 与 LOOK 在本例最远请求相同，结果相同。数据来源：示例请求序列 98、183、37、122、14、124、65、67，当前磁道 53，方向增大；跳回采用最低请求。</em></p>
<p><strong>六种算法汇总表：</strong></p>
<div><table>
<thead>
<tr>
<th>算法</th>
<th>方向策略</th>
<th>本例总距离</th>
<th>本例平均值</th>
<th>特点</th>
</tr>
</thead>
<tbody>
<tr>
<td>FCFS</td>
<td>按队列顺序</td>
<td>640</td>
<td>80</td>
<td>公平但距离大</td>
</tr>
<tr>
<td>SSTF</td>
<td>最近优先</td>
<td>236</td>
<td>29.5</td>
<td>局部最优，可能饥饿</td>
</tr>
<tr>
<td>SCAN</td>
<td>扫到端点折返</td>
<td>299/331*</td>
<td>37.375/41.375*</td>
<td>避免饿死，较公平</td>
</tr>
<tr>
<td>C-SCAN</td>
<td>单向循环</td>
<td>322</td>
<td>40.25</td>
<td>响应延迟更均匀</td>
</tr>
<tr>
<td>LOOK</td>
<td>扫到最远请求折返</td>
<td>299</td>
<td>37.375</td>
<td>减少无效端程</td>
</tr>
<tr>
<td>C-LOOK</td>
<td>单向到最远请求后跳回</td>
<td>322/482**</td>
<td>40.25/60.25**</td>
<td>减少端点空走</td>
</tr>
</tbody>
</table></div>
<p>* 取决于是否空走到端点 199；本例最远请求 183，若只到端点则为 331。<br/>
** 取决于跳回 14 还是 0；跳回 0 时为 482。</p>
<p><span>易错</span></p>
<ol>
<li>初始方向不能忽略；SSTF 可能在两个等距请求间按题目约定选择。</li>
<li>SCAN 是否走到端点、C-SCAN 是否跳回端点必须按题目说明，否则结果不一致。</li>
<li>寻道距离是对磁道差的绝对值求和，不是最后磁道减起始磁道。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>大题必须画服务序列并逐段列出绝对距离。</li>
<li>完整步骤：写当前位置与方向→按算法选下一请求→累计→最后除以请求数。</li>
</ul>
<h4>3.8.2 磁盘访问时间、旋转延迟、传输时间与地址换算</h4>
<p><strong>磁盘一次访问时间包括寻道、旋转延迟、传输时间和少量控制器开销。</strong></p>
<p>设平均寻道时间为 $T_s$，磁盘转速为 $r$ 转/秒，单圈时间：</p>
$$
T_{rot}=1/r
$$
<p>平均旋转延迟通常近似为半圈：</p>
$$
T_l=T_{rot}/2
$$
<p>设一个磁道容量 $C_t$，读数据量 $D$，则传输时间：</p>
$$
T_{trans}=D/C_t\times T_{rot}
$$
<p>若每次读 $k$ 个扇区，每道 $S$ 个扇区：</p>
$$
T_{trans}=k/S\times T_{rot}
$$
<p>总访问时间近似：</p>
$$
T_{access}=T_s+T_l+T_{trans}+T_{controller}
$$
<p><strong>例题：磁盘 7200 rpm，平均寻道 4 ms，每道 400 个扇区，每次读取 4 个扇区，控制器开销忽略。</strong></p>
$$
r=7200/60=120\text{ 转/秒}
$$
$$
T_{rot}=1/120=8.333\text{ ms}
$$
$$
T_l=4.167\text{ ms}
$$
$$
T_{trans}=4/400\times8.333=0.08333\text{ ms}
$$
$$
T=4+4.167+0.08333=8.25\text{ ms}
$$
<p><strong>扇区—柱面—磁头—扇区地址换算例题：</strong></p>
<p>设磁盘有 $C$ 个柱面、$H$ 个磁头、$S$ 个扇区/磁道，采用“柱面—磁头—扇区”连续编号。逻辑扇区号 $L$：</p>
$$
t=L/S
$$
$$
head=t\bmod H
$$
$$
cylinder=\lfloor t/H\rfloor
$$
$$
sector=L\bmod S
$$
<p>若扇区和柱面均从 0 开始：</p>
<p><strong>例题：20 个柱面、8 磁头、63 扇区/磁道，求逻辑扇区 1000 的 CHS 地址。</strong></p>
$$
t=1000/63=15\text{（整除）}
$$
$$
sector=1000\bmod63=55
$$
$$
head=15\bmod8=7
$$
$$
cylinder=15/8=1
$$
<p>CHS 为柱面 1、磁头 7、扇区 55。注意不同 BIOS 或固件可能采用不同 CHS 转换约定，上例是常见教材连续编号模型。</p>
<p><span>易错</span></p>
<ol>
<li>平均旋转延迟是半圈期望，不是零、也不是整圈。</li>
<li>传输时间与读出的扇区数成正比，和寻道时间是两个独立部分。</li>
<li>CHS 编号约定多样；先确认柱面、磁头、扇区是否从 0 或 1 开始。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>计算题先求转一圈时间，再求半圈、扇区传输时间和总访问时间。</li>
<li>综合题将寻道长度与旋转、传输时间结合，通常先按调度算法算寻道，再加旋转和传输。</li>
</ul>
<h3>3.9 SSD、FTL、磨损均衡与 NVMe</h3>
<h4>3.9.1 SSD、FTL 与磨损均衡</h4>
<p><strong>SSD 以闪存页写入、块擦除，FTL 负责逻辑块到物理闪存地址的映射及垃圾回收。</strong></p>
<p>闪存不能覆盖写单个页，必须先擦除整个块。FTL 把写入定向到空闲页，并记录旧页无效；当无效页积累到一定程度，执行垃圾回收和块擦除。</p>
<p>磨损均衡使擦除操作分散到不同闪存块，避免少数块过早失效。动态磨损均衡把新写入分散到擦除次数较少的块；静态磨损均衡还迁移长期不修改的数据。</p>
<p>设擦除寿命为 $E$ 次，块 $i$ 已擦除 $e_i$ 次，平均擦除次数：</p>
$$
\bar e=\frac1N\sum_{i=1}^{N}e_i
$$
<p>磨损均衡希望 $e_i$ 尽量接近 $\bar e$，而不是少数块迅速达到 $E$。</p>
<p><span>补充</span>SSD 没有机械寻道和旋转延迟，传统 SCAN/SSTF 的磁道距离优势通常不明显；但 SSD 控制器内部仍有逻辑地址映射、磨损均衡、垃圾回收和并行通道调度。</p>
<p><span>易错</span></p>
<ol>
<li>SSD “随机访问快”不等于没有写放大或后台垃圾回收开销。</li>
<li>FTL 是闪存转换层，不是磁盘调度器。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题要求说明 SSD 页写与块擦除差异。</li>
<li>综合题比较 SSD 与磁盘在调度、旋转延迟、寻道上的区别。</li>
</ul>
<h4>3.9.2 NVMe 补充</h4>
<p><span>补充</span>NVMe 是为 PCIe 固态存储设计的协议，支持大量并行命令队列。与传统单队列 ATA/SCSI 命令接口相比，它能降低命令提交和完成路径的开销，但本质仍是主机与存储控制器之间的通信协议，不直接替代文件系统。</p>
<p><span>易错</span></p>
<ol>
<li>NVMe 不等于 SSD 硬件；它也可以描述控制器协议和软件接口。</li>
<li>使用 NVMe 仍可能受到 PCIe 带宽、闪存写入放大和控制器队列深度限制。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>选择题要求识别 NVMe 面向高速、多队列存储接口。</li>
</ul>
<h3>3.10 跨章综合链路</h3>
<h4>3.10.1 计组 DMA/中断与操作系统的接口</h4>
<p><strong>计组关注 CPU、总线、DMA 控制器和中断硬件；操作系统负责初始化、中断服务、缓冲区和设备状态管理。</strong></p>
<p>一次 DMA 读磁盘的跨层链路：</p>
<ol>
<li>用户进程发起 <code>read</code>；</li>
<li>文件系统把文件逻辑块转换为磁盘逻辑块号；</li>
<li>通用块层构造 bio/请求；</li>
<li>设备驱动写入 DMA 描述符和控制器寄存器；</li>
<li>DMA 控制器在磁盘控制器与内存间传输；</li>
<li>DMA 完成后发中断；</li>
<li>中断处理程序确认中断，标记页/缓冲区有效并唤醒进程；</li>
<li>进程把数据从内核缓冲区复制到用户空间。</li>
</ol>
<p>计组层关注传输期间总线周期、周期挪用、地址线和数据线；操作系统层关注请求构造、中断上下文、缓冲区状态。</p>
<p><span>易错</span></p>
<ol>
<li>DMA 完成中断不是每次传输一个字节都中断；它可以一次传输整个缓冲区。</li>
<li>文件逻辑块号不等于磁盘物理扇区号；中间还有文件系统映射和设备地址转换。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>综合题要求分别列出硬件事件和操作系统动作。</li>
<li>时间题要把“CPU 配置—DMA 传输—完成中断—复制”分开计算。</li>
</ul>
<h4>3.10.2 文件系统、缓冲、磁盘调度与 I/O 综合题</h4>
<p><strong>完整综合题通常按文件系统定位—内核缓冲—设备请求—磁盘访问四层累加时间。</strong></p>
<p>设路径解析访问 $d$ 个目录块，inode 访问 $i$ 个，索引块访问 $x$ 个，目标数据块因缓存命中而不访问磁盘；物理请求经过队列等待 $T_q$，寻道 $T_s$，旋转延迟 $T_l$，传输 $T_t$，DMA 完成及中断处理 $T_{isr}$。</p>
<p>若数据块不在缓存：</p>
$$
T_{miss}=dT_{dir}+iT_{inode}+xT_{index}+T_q+T_s+T_l+T_t+T_{isr}+T_{copy}
$$
<p>若已缓存：</p>
$$
T_{hit}=T_{cache\_lookup}+T_{copy}
$$
<p><strong>例题：读取一个文件第 8000 字节。块大小 4 KB，inode 在内存，一级索引块需 1 次磁盘访问，目标数据块在缓存。路径解析访问 2 个目录块，每访问磁盘 10 ms。复制 8 KB 到用户区需 2 ms。求总耗时。</strong></p>
<p>逻辑块号：</p>
$$
8000/4096=1
$$
<p>属于一级间接。路径解析 2 次访问，20 ms；inode 已在内存；一级索引块 1 次访问，10 ms；目标数据块在缓存，不产生磁盘访问；复制 2 ms。</p>
$$
T=20+10+2=32\text{ ms}
$$
<p>若数据块不在缓存，还需加入寻道、旋转、传输、DMA/中断和复制时间。</p>
<p><span>易错</span></p>
<ol>
<li>文件系统定位时间和磁盘机械访问时间不能只取其一。</li>
<li>“inode 已在内存”和“数据块已在页缓存”是不同前提，必须分别判断。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>大题先按文件物理结构确定索引层级，再判断缓存，最后加上磁盘调度/传输。</li>
<li>完整步骤：路径→inode→索引块→数据缓存状态→I/O 调度时间→中断/复制。</li>
</ul>
<h4>3.10.3 缺页、文件映射与写时复制综合链路的完整例题</h4>
<p><strong>缺页、文件映射和写时复制可能同时出现；必须区分只读共享、私有写时复制和匿名页。</strong></p>
<p><strong>例题：进程 A 通过私有 mmap 打开只读文件，进程 B 通过共享 mmap 打开同一文件；A 随后写映射页。说明物理页和文件变化。</strong></p>
<ol>
<li>初始时，若 A、B 均只读，可共享同一物理页框；</li>
<li>A 写时触发写时复制，系统分配新页框并复制内容；</li>
<li>A 的页表项指向新私有页，修改不影响 B；</li>
<li>私有映射写回不一定更新磁盘文件；共享映射的修改是否回写取决于同步/关闭策略。</li>
</ol>
<p>若 A 的映射是只读，而 A 尝试写入，则产生权限异常，而不是自动创建可写副本。</p>
<p><span>易错</span></p>
<ol>
<li>mmap 只读映射不能被用户态写入；写时复制要求映射具有私有属性且发生写。</li>
<li>文件页与匿名页的回收机制不同：文件页可能有后备文件，匿名页通常需要交换区。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>综合题要求画页表、页框、inode 和文件之间的关系。</li>
<li>判断“是否影响其他进程、是否写回磁盘”时，先看共享/私有，再看权限，最后看是否发生写时复制。</li>
</ul>
</section><section><h2><span>▾</span>附篇：公式、结构与易错汇总</h2>
<div><table>
<thead>
<tr>
<th>类别</th>
<th>公式或结论</th>
</tr>
</thead>
<tbody>
<tr>
<td>周转时间</td>
<td>$T=c-s$</td>
</tr>
<tr>
<td>带权周转时间</td>
<td>$W=T/p$</td>
</tr>
<tr>
<td>等待时间</td>
<td>$w=T-p$</td>
</tr>
<tr>
<td>响应比</td>
<td>$R=1+w/p$</td>
</tr>
<tr>
<td>上下文切换开销占比</td>
<td>近似 $t/(q+t)$</td>
</tr>
<tr>
<td>逻辑地址转换</td>
<td>动态重定位为物理地址 = 基址 + 逻辑地址</td>
</tr>
<tr>
<td>信号量 S&lt;0</td>
<td>$|S|$ 表示等待进程数</td>
</tr>
<tr>
<td>死锁预防</td>
<td>破坏四个必要条件之一</td>
</tr>
</tbody>
</table></div>
<p><span>重点</span>本附录不是独立考点，而是考前快速检查表。公式必须结合题意选择：吞吐量和响应时间适合批处理与交互系统，带权周转时间特别适合比较长短作业。</p>
<p><span>易错</span></p>
<ol>
<li>周转时间不是完成时间；周转时间减服务时间才是等待时间。</li>
<li>同时到达时 FCFS 与 SJF 可能结果相同，不能机械比较。</li>
<li>抢占 SJF 必须比较剩余时间，新到达时刻必须重新排序。</li>
<li>RR 的平均周转时间不一定优于 SJF，但交互响应通常更好。</li>
<li>系统调用发生模式切换，不一定发生进程切换。</li>
<li>进程切换需要保存完整上下文；模式切换不一定更换地址空间。</li>
<li>单标志法满足互斥但不满足空闲让进。</li>
<li>先关中断后进入临界区不能解决多处理器竞争。</li>
<li>生产者—消费者若先 P(mutex) 后 P(empty)，会造成死锁。</li>
<li>读者—写者问题中 count_mutex 只保护计数，不保护共享数据。</li>
<li>银行家算法中的 Need 是 Max 减 Allocation，不是剩余可用资源。</li>
<li>不安全状态不必然死锁，但拒绝请求可以保证不会因该次分配进入不安全状态。</li>
</ol>
<p><span>考法</span>综合应用题评分通常关注七项：正确建立数据结构、状态变化表完整、算法过程可复现、公式结果正确、指出同步关系、处理边界、分析时空复杂度或性能。手算题尽量把每一步时间、队列和关键变量写在同一行，减少遗漏。</p>
</section><section><h2><span>▾</span>附篇：操作系统接口与运行环境深入辨析</h2>
<p>操作系统的基础部分不仅考查定义，还经常把状态转换、地址映射、中断处理和程序装入放在同一题中进行串联。本节围绕“从用户指令到内核处理”的全过程，补充执行细节、边界条件和易错比较。</p>
<h3>第一节 系统调用接口与函数调用栈</h3>
<h4>1.1.1 调用链中的三种转换</h4>
<p>一个高级语言函数可能依次经过用户库、系统调用和内核服务例程。三层概念不能混为一谈：</p>
<div><table>
<thead>
<tr>
<th>层次</th>
<th>执行位置</th>
<th>是否切换特权级</th>
<th>典型例子</th>
</tr>
</thead>
<tbody>
<tr>
<td>用户函数</td>
<td>用户空间</td>
<td>否</td>
<td>计算数组平均值</td>
</tr>
<tr>
<td>库函数</td>
<td>多数在用户空间</td>
<td>否</td>
<td><code>printf</code> 的格式化处理</td>
</tr>
<tr>
<td>系统调用</td>
<td>进入内核执行</td>
<td>是</td>
<td><code>write</code>、<code>fork</code></td>
</tr>
<tr>
<td>内核函数</td>
<td>内核空间</td>
<td>已在内核态</td>
<td>文件系统写盘调度</td>
</tr>
</tbody>
</table></div>
<p><span>重点</span>库函数可以完全在用户态执行，也可以封装一次或多次系统调用；系统调用一定导致处理器进入内核态，但不一定发生进程切换。</p>
<p><span>易错</span>不能从“库函数实现于系统层”直接推出“所有库函数都是系统调用”。例如字符串复制、数学计算等库函数通常没有陷入指令。</p>
<h4>1.1.2 参数传递与内核空间复制</h4>
<p>系统调用的参数可能通过寄存器、用户栈或指定内存块传递。由于用户指针在内核执行期间可能发生变化，内核通常需要先把参数复制到内核空间。</p>
<pre class="code"><span>C</span><code><span>// 简化的 read 系统调用骨架</span>
<span>long</span> sys_read(<span>unsigned</span> <span>int</span> fd, <span>char</span> __user *buf, <span>size_t</span> count) {
    <span>if</span> (!access_ok(buf, count))
        <span>return</span> -EFAULT;
    <span>void</span> *kbuf = kmalloc(count);
    copy_from_user(kbuf, buf, count);   <span>// 用户态访问示例逻辑</span>
    <span>struct</span> file *f = get_file(fd);
    <span>long</span> ret = f-&gt;f_op-&gt;read(f, kbuf, count);
    copy_to_user(buf, kbuf, ret);
    kfree(kbuf);
    <span>return</span> ret;
}</code></pre>
<p>正确性推演：若内核直接使用用户缓冲区地址且不检查访问权限，恶意进程可能传入非法地址或正在被其他线程修改的内存；通过 <code>access_ok</code> 与复制，可以保证参数在内核处理期间稳定且可访问。</p>
<p><span>难点</span>“复制到内核”会产生额外开销，但这是用户态与内核态隔离的代价。对于大数据传输，内核可能使用共享映射或零拷贝技术，但基本调用模型仍要完成权限和地址合法性检查。</p>
<p><span>考法</span>选择题可能问为什么系统调用比普通函数慢。要点应依次列出：陷入指令、特权级切换、栈切换、参数检查与复制、内核调度和返回恢复。不能只回答“进入内核所以慢”。</p>
<h3>第二节 中断与异常的完整处理边界</h3>
<h4>1.2.1 异常的分类及执行结果</h4>
<p>异常分为故障、陷阱和终止：</p>
<ul>
<li><strong>故障</strong>：错误可恢复，返回地址通常是故障指令，如缺页异常；</li>
<li><strong>陷阱</strong>：执行完成后主动进入内核，返回地址是下一条指令，如断点或系统调用；</li>
<li><strong>终止</strong>：不可恢复错误，通常终止进程，如硬件故障。</li>
</ul>
<p><span>重点</span>系统调用虽然在执行机制上表现为同步异常，但其目的是请求服务；故障虽然也表示异常，却可能是正常虚拟内存管理的组成部分。</p>
<p><span>易错</span>“缺页异常一定会终止进程”是错误的。请求调页时缺页是正常的，只有访问非法地址或违反保护规则才可能终止进程。</p>
<h4>1.2.2 嵌套中断与中断屏蔽</h4>
<p>处理器进入内核后可以暂时屏蔽部分中断，以确保关键现场保存和调度数据不被破坏。支持中断嵌套的系统需要区分中断优先级，并确保栈空间足够。</p>
<pre class="code"><span>C</span><code><span>void</span> interrupt_handler(<span>int</span> vec) {
    save_registers();
    <span>if</span> (interrupts_enabled()) {
        enable_interrupts();      <span>// 允许高优先级中断</span>
        handle(vec);
        disable_interrupts();
    } <span>else</span> {
        handle(vec);
    }
    restore_registers();
    return_from_interrupt();
}</code></pre>
<p><span>重点</span>保存现场是中断处理正确性的前提；恢复现场后才能返回。若先处理、后保存，处理程序本身可能破坏被中断进程的寄存器。</p>
<p><span>易错</span>屏蔽中断不等于禁止所有中断。不可屏蔽中断通常仍用于处理严重硬件错误；可屏蔽中断也可分级允许嵌套。</p>
<h3>第三节 链接与装入的实例计算</h3>
<h4>1.3.1 外部引用的符号解析</h4>
<p>静态链接时，链接器需要把不同目标文件的段合并，并处理外部符号地址。假定模块 A 调用函数 <code>f</code>，模块 B 定义 <code>f</code>；链接器根据各段起始地址和相对偏移生成可重定位地址表，最终确定 <code>f</code> 的绝对入口。</p>
<div><table>
<thead>
<tr>
<th>项目</th>
<th>含义</th>
<th>变化时机</th>
</tr>
</thead>
<tbody>
<tr>
<td>符号表</td>
<td>函数与全局变量名称</td>
<td>编译生成</td>
</tr>
<tr>
<td>重定位表</td>
<td>需要修正的地址位置</td>
<td>汇编生成</td>
</tr>
<tr>
<td>段表</td>
<td>代码段、数据段起始</td>
<td>链接或装入生成</td>
</tr>
<tr>
<td>全局偏移表</td>
<td>动态链接跳转</td>
<td>运行时生成</td>
</tr>
</tbody>
</table></div>
<p><span>重点</span>静态链接在运行前完成地址绑定，启动快但占用磁盘与内存；动态链接可共享库代码，节省空间，但首次调用需要地址绑定，并增加版本依赖。</p>
<h4>1.3.2 重定位计算题</h4>
<p>例：某程序代码段逻辑地址从 0 开始，第一条指令地址为 0，数据段逻辑地址从 2048 开始。静态装入基址为 6000。</p>
<ul>
<li>代码逻辑地址 100 → 物理地址 $6000+100=6100$；</li>
<li>数据逻辑地址 2048 → 物理地址 $6000+2048=8048$；</li>
<li>若采用动态重定位，逻辑地址不变，重定位寄存器改为 8000，则物理地址分别为 8100、10048。</li>
</ul>
<p><span>易错</span>分段环境中逻辑地址先经过段选择符得到段基址，再加段内偏移；分页环境中逻辑地址先拆成分页结构再查页表。不能说“逻辑地址永远直接加基址”。</p>
<h3>第四节 进程运行时映像与线程栈</h3>
<h4>1.4.1 栈增长与越界</h4>
<p>栈通常向低地址增长，堆向高地址增长。若两者相遇，可能造成堆或栈覆盖。现代系统可能采用随机化布局增加安全性，并设置保护页检测越界。</p>
<pre class="code"><span>C</span><code><span>void</span> recursive(<span>int</span> n) {
    <span>char</span> buffer[<span>1024</span>];   <span>// 每次调用占用栈空间</span>
    <span>if</span> (n &gt; <span>0</span>)
        recursive(n - <span>1</span>);
}</code></pre>
<p><span>重点</span>递归过深会耗尽线程栈，造成栈溢出；堆内存由程序员控制，长期不释放会造成内存泄漏。线程栈通常比进程地址空间更有限，多线程程序中不宜使用过大局部数组。</p>
<h4>1.4.2 多线程地址空间布局</h4>
<p>同一进程中的线程共享代码、全局数据和堆，但每个线程拥有独立栈、寄存器集合和程序计数器。线程局部存储用于保存每个线程独立的数据副本。</p>
<div><table>
<thead>
<tr>
<th>区域</th>
<th>线程共享或独占</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>代码段</td>
<td>共享</td>
<td>通常只读</td>
</tr>
<tr>
<td>数据段</td>
<td>共享</td>
<td>需要同步保护</td>
</tr>
<tr>
<td>堆</td>
<td>共享</td>
<td><code>malloc</code> 等返回共享空间</td>
</tr>
<tr>
<td>线程栈</td>
<td>独占</td>
<td>保存局部变量和返回地址</td>
</tr>
<tr>
<td>寄存器</td>
<td>独占</td>
<td>上下文切换必须保存</td>
</tr>
<tr>
<td>线程 ID</td>
<td>独占</td>
<td>标识调度实体</td>
</tr>
<tr>
<td>信号屏蔽字</td>
<td>通常独占</td>
<td>不同线程可不同</td>
</tr>
<tr>
<td>文件描述符表</td>
<td>共享</td>
<td>一个线程关闭影响整个进程</td>
</tr>
</tbody>
</table></div>
<p><span>易错</span>全局变量由线程共享，并不等于自动安全。只读共享无需同步；只要有写者，就必须用互斥机制。线程局部变量也不会因线程切换自动复制到新处理器缓存。</p>
<h3>第五节 组织结构中的性能与可靠性</h3>
<h4>1.5.1 微内核通信成本</h4>
<p>微内核把设备驱动和文件系统移到用户态后，服务之间通常通过消息传递通信。一次读请求可能经过客户进程、文件系统服务和设备驱动，涉及多次模式切换。</p>
<p><span>重点</span>微内核牺牲性能换取模块化、安全性和可验证性；宏内核通过共享内核地址空间减少通信成本，但错误驱动可能使整个系统崩溃。</p>
<p><span>考法</span>综合题若问“为什么微内核系统调用开销更大”，应写“用户态与内核态切换、进程间消息复制、地址空间切换和调度等待”，不能只说模块化。</p>
<h4>1.5.2 外核与虚拟机比较</h4>
<p>外核负责资源保护与复用，让上层库直接管理资源；虚拟机则提供完整虚拟硬件接口。两者都面向多个执行环境隔离，但抽象层次不同。</p>
<div><table>
<thead>
<tr>
<th>技术</th>
<th>抽象对象</th>
<th>典型用途</th>
</tr>
</thead>
<tbody>
<tr>
<td>外核</td>
<td>物理资源分区</td>
<td>高性能隔离环境</td>
</tr>
<tr>
<td>第一类虚拟机</td>
<td>完整虚拟硬件</td>
<td>服务器整合</td>
</tr>
<tr>
<td>第二类虚拟机</td>
<td>宿主上的进程</td>
<td>开发测试环境</td>
</tr>
</tbody>
</table></div>
<p><span>易错</span>虚拟机中的“客户操作系统”不等于宿主机中的普通进程；但在第二类虚拟机中，虚拟机监视器确实作为宿主进程运行。</p>
</section><section><h2><span>▾</span>附篇：调度、切换与多线程进阶</h2>
<p>本章补充部分主要完善调度算法的边界情况、多线程执行模型和开销分析。综合题经常通过改变时间片、到达时间或抢占规则，检验考生能否重新推导队列和执行序列。</p>
<h3>第一节 调度算法边界条件</h3>
<h4>2.1.1 同时到达与相同服务时间</h4>
<p>当所有进程同时到达且服务时间相同时，FCFS、SJF、SRTN、非抢占优先级的平均周转时间可能相同。此时决定差异的是调度规则，而不是服务时间。</p>
<p>例：P1、P2、P3 同时到达，服务时间均为 4，采用时间片为 4 的 RR。完成时刻分别为 4、8、12，平均周转时间为 $8$。若时间片为 2，完成时刻仍为 4、8、12，因为没有任何进程会提前用完资源并让出处理器。</p>
<p><span>易错</span>时间片减小一定会增加切换次数，但未必改变完成时刻。只有出现抢占或新到达进程时，较小时间片才改变执行顺序。</p>
<h4>2.1.2 零服务时间与非零到达时间</h4>
<p>如果某进程到达时间晚于其所需服务时间可以忽略的时间点，仍需按其实际到达时间加入就绪队列。计算周转时间时，开始时间不能早于到达时间。</p>
<p>例：P1(0, 6)、P2(6, 3)。无论采用 FCFS 还是 SJF，P2 在时刻 6 之前都不会被调度。P1 完成于 6，P2 完成于 9；若误把 P2 的开始时间算为 0，就会得到错误结果。</p>
<h4>2.1.3 抢占发生时刻</h4>
<p>SRTN 的抢占发生在新进程到达时，而不是时间片边界。因此时间轴应同时记录“服务完成”和“新到达”两类事件。</p>
<p><strong>例题：SRTN 双事件。</strong> P1(0, 8)、P2(3, 4)、P3(5, 2)。</p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>事件</th>
<th>剩余时间比较</th>
<th>选择</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>P1 到达</td>
<td>P1=8</td>
<td>P1</td>
</tr>
<tr>
<td>3</td>
<td>P2 到达</td>
<td>P1=5、P2=4</td>
<td>P2</td>
</tr>
<tr>
<td>5</td>
<td>P3 到达</td>
<td>P2=2、P3=2</td>
<td>先到优先或按题设，选 P3</td>
</tr>
<tr>
<td>7</td>
<td>P3 完成</td>
<td>P2=2</td>
<td>P2</td>
</tr>
<tr>
<td>9</td>
<td>P2 完成</td>
<td>P1=5</td>
<td>P1</td>
</tr>
<tr>
<td>14</td>
<td>P1 完成</td>
<td>—</td>
<td>结束</td>
</tr>
</tbody>
</table></div>
<p>完成时刻为 14、9、7。若规则规定剩余时间相同时按编号选择，P3 在时刻 5 获得处理器；若按到达顺序，结果取决于题目定义。答题时必须声明假设。</p>
<h3>第二节 响应时间、周转时间与等待时间</h3>
<h4>2.2.1 交互系统中的响应时间</h4>
<p>响应时间是第一次给出响应所需的时间。对 RR 而言，短任务通常在一到两个时间片内获得响应；但等待队列长时，响应时间近似为队列前各进程一个时间片的累积。</p>
<p>例：四个进程都在时刻 0 到达，RR 时间片为 3。即使 P4 执行时间很长，它第一次获得处理器的时间也不晚于 $3\times3=9$。平均响应时间取决于队列顺序，而不是最终完成时间。</p>
<p><span>重点</span>吞吐量关注单位时间完成量，响应时间关注首次服务延迟，周转时间关注整个任务生命周期。一个算法可以高吞吐但响应慢，也可以响应快但上下文切换多。</p>
<h4>2.2.2 带权周转时间的极端值</h4>
<p>带权周转时间最小为 1，发生在无等待或等待时间为 0 时。服务时间越长，相同绝对等待造成的带权周转时间越小；因此 SJF 对短任务更公平。</p>
<p>例：A 服务 1，等待 9，带权周转 10；B 服务 9，等待 9，带权周转 2。绝对等待相同，但相对代价不同。若题目问“用户感受”，应同时考虑绝对响应和带权指标。</p>
<h3>第三节 上下文切换与缓存影响</h3>
<h4>2.3.1 上下文切换的完整字段</h4>
<p>上下文通常包括：</p>
<ul>
<li>通用寄存器与浮点寄存器；</li>
<li>程序计数器和栈指针；</li>
<li>程序状态字及中断屏蔽位；</li>
<li>地址空间基址，如页表指针；</li>
<li>打开文件、信号处理等内核资源指针。</li>
</ul>
<p><span>重点</span>进程切换需要切换地址空间，线程切换通常共享地址空间。因此同进程内线程切换比跨进程切换更快，但仍会刷新处理器流水线和缓存。</p>
<h4>2.3.2 缓存与 TLB 失效</h4>
<p>切换进程后，新进程的虚拟地址可能映射到不同物理页，TLB 和缓存中的旧映射失效。操作系统可能采用地址空间编号减少完全刷新。</p>
<p><span>易错</span>“线程切换完全无开销”是错误的。虽然不需要切换页表，仍需保存寄存器、调度队列和缓存状态。用户级线程切换比内核级线程切换更快，因为它避免进入内核。</p>
<h3>第四节 多线程模型与并发性</h3>
<h4>2.4.1 多对一模型的阻塞传播</h4>
<p>多对一模型中，所有用户线程映射到一个内核线程。一个线程执行阻塞式 I/O 时，整个进程在该内核线程上阻塞，其他用户线程也无法运行。</p>
<p>例：四个用户线程进行网络读取。若第一个线程调用阻塞 <code>read</code>，即使其余线程就绪，用户态调度器也不能将内核线程分配给它们。解决方案是使用非阻塞 I/O 或采用一对一、多对多模型。</p>
<h4>2.4.2 一对一模型的表项开销</h4>
<p>每个用户线程对应一个内核线程时，真正并发度高，但线程创建、销毁和上下文切换都需要内核资源。系统通常限制最大线程数。</p>
<pre class="code"><span>C</span><code><span>// 伪代码：一对一线程创建</span>
tid = syscall(SYS_clone, flags, stack_top, tls, ptid, ctid);
<span>if</span> (tid == <span>0</span>) {
    thread_entry(arg);
    syscall(SYS_exit, <span>0</span>);
}</code></pre>
<p><span>重点</span>一对一模型适合 CPU 密集型和需要真正并行的应用；多对一模型适合大量线程且以计算为主、很少阻塞的场景。多对多模型试图在二者间折中。</p>
<h3>第五节 调度综合手算表</h3>
<p><strong>例：HRRN 与非抢占 SJF 比较。</strong> P1(0, 6)、P2(2, 8)、P3(4, 4)。非抢占 SJF：时刻 6 选择 P3，时刻 10 选择 P2，完成时刻 6、18、10。周转时间为 6、16、6，平均等待时间为 $(0+8+2)\div3\approx3.33$。</p>
<p>HRRN：时刻 6，P2 等待 4、服务 8，响应比 1.5；P3 等待 2、服务 4，响应比 1.5。若相同按到达顺序选 P3，结果与非抢占 SJF 相同。该例说明响应比相等时还需规定第二关键字。</p>
<p><strong>例：多级反馈不同降级规则。</strong> 两个队列时间片为 2、4。P1(0, 6)、P2(0, 5)。规则 A：用完时间片降级；规则 B：因 I/O 阻塞回到原队列。</p>
<ul>
<li>规则 A：P1 在 Q1 运行 0～2，Q2 运行 2～6；P2 在 Q1 运行 6～8，Q2 运行 8～13。完成时刻为 6、13。</li>
<li>规则 B：若 P1 在时刻 2 因 I/O 阻塞并回到 Q1，重新就绪后可能再次运行，P2 会推迟。具体结果取决于 I/O 完成时间。</li>
</ul>
<p><span>易错</span>没有降级和唤醒规则时无法唯一确定队列调度顺序。答题前必须完整抄写或声明规则。</p>
</section><section><h2><span>▾</span>附篇：同步、死锁与综合建模</h2>
<p>本章补充部分进一步区分信号量的计数含义、管程唤醒策略、条件变量谓词检查，以及银行家算法中“可用资源”“最大需求”“安全序列”之间的关系。</p>
<h3>第一节 信号量的深入含义</h3>
<h4>3.1.1 整型信号量与记录型信号量</h4>
<p>整型信号量用原子加减实现，但等待时可能持续测试，属于忙等；记录型信号量维护等待队列，无法分配资源时阻塞进程，满足让权等待。</p>
<p><span>重点</span>如果题目只说“P、V 操作”，默认采用记录型信号量模型，除非明确要求分析忙等。整型信号量不能避免处理器空转。</p>
<h4>3.1.2 初值设置与物理含义</h4>
<div><table>
<thead>
<tr>
<th>信号量</th>
<th>初值</th>
<th>物理含义</th>
</tr>
</thead>
<tbody>
<tr>
<td>互斥锁</td>
<td>1</td>
<td>最多一个进程进入</td>
</tr>
<tr>
<td>二进制资源</td>
<td>1</td>
<td>单个可用资源</td>
</tr>
<tr>
<td>计数资源</td>
<td>n</td>
<td>初始有 n 个可用实例</td>
</tr>
<tr>
<td>完成事件</td>
<td>0</td>
<td>事件尚未发生</td>
</tr>
<tr>
<td>空缓冲区</td>
<td>n</td>
<td>可写入槽位</td>
</tr>
<tr>
<td>满缓冲区</td>
<td>0</td>
<td>尚未生产产品</td>
</tr>
</tbody>
</table></div>
<p><strong>例题：资源实例数为 3。</strong> 初始 S=3。三个进程分别执行 P(S) 后，S=0，三个进程继续。第四个进程执行 P(S) 后，S=-1，进入等待队列。第一个进程执行 V(S) 时，S 变为 0，唤醒一个等待者。</p>
<p><span>易错</span>S=0 不表示有进程等待。只有 S&lt;0 时，$|S|$ 才表示等待进程数。</p>
<h4>3.1.3 同一信号量的 P/V 配对</h4>
<p>每个 P 操作必须与对应 V 操作配对。生产者生产一次通常 V(full)，消费者消费一次通常 P(full)；如果代码路径有多个出口，必须保证每个异常分支也释放锁。</p>
<pre class="code"><span>C</span><code>P(mutex);
<span>if</span> (buffer_full()) {
    V(mutex);
    <span>return</span> ERROR;
}
insert();
V(mutex);</code></pre>
<p><span>易错</span>若缓冲区满时直接返回而未执行 V(mutex)，后续消费者即使运行也无法进入，导致所有进程永久阻塞。这本质上是单进程内的锁泄漏。</p>
<h3>第二节 管程与条件变量的细节</h3>
<h4>3.2.1 管程互斥与条件变量等待</h4>
<p>管程保证同一时刻只有一个进程在管程内执行。进程在条件变量上等待时释放管程入口锁，进入条件队列；被唤醒后重新竞争入口锁。</p>
<pre class="code"><span>C</span><code>monitor BoundedBuffer {
    <span>int</span> count = <span>0</span>;
    condition not_full, not_empty;

    <span>void</span> put(<span>int</span> item) {
        <span>if</span> (count == N)
            not_full.wait();
        buffer_add(item);
        count++;
        not_empty.signal();
    }

    <span>int</span> get() {
        <span>if</span> (count == <span>0</span>)
            not_empty.wait();
        <span>int</span> item = buffer_remove();
        count--;
        not_full.signal();
        <span>return</span> item;
    }
}</code></pre>
<p>正确性推演：生产者在满时等待 not_full，消费者取出后发送 not_full；消费者在空时等待 not_empty，生产者放入后发送 not_empty。管程入口互斥保证 count 与缓冲区操作不会并发破坏。</p>
<p><span>重点</span><code>signal</code> 通常用于唤醒一个等待者，但教材模型可能规定唤醒者等待、立即退出或继续执行。写综合题时应明确采用哪种方案。</p>
<h4>3.2.2 条件变量的谓词循环</h4>
<p>即使使用管程，条件也可能在唤醒后再次不成立。例如多个消费者同时等待，一个生产者只放入一个产品，系统应重新检查条件。</p>
<pre class="code"><span>C</span><code><span>while</span> (count == <span>0</span>)
    not_empty.wait();</code></pre>
<p><span>易错</span>用 <code>if</code> 代替 <code>while</code> 可能在多个等待者被唤醒后产生虚假唤醒或资源不足问题。题目若明确要求避免虚假唤醒，应使用循环检查。</p>
<h3>第三节 复杂同步问题建模</h3>
<h4>3.3.1 多生产者—多消费者与缓冲区索引</h4>
<p>多个生产者同时插入时，必须使用互斥保护 <code>in</code> 指针；多个消费者取出时也需保护 <code>out</code> 指针。消费者数量不能简单替代 empty 信号量。</p>
<pre class="code"><span>C</span><code>Semaphore mutex = <span>1</span>, empty = N, full = <span>0</span>;
<span>int</span> in = <span>0</span>, out = <span>0</span>;
Item buffer[N];

<span>void</span> producer() {
    Item item = produce();
    P(empty);
    P(mutex);
    buffer[in] = item;
    in = (in + <span>1</span>) % N;
    V(mutex);
    V(full);
}

<span>void</span> consumer() {
    P(full);
    P(mutex);
    Item item = buffer[out];
    out = (out + <span>1</span>) % N;
    V(mutex);
    V(empty);
    consume(item);
}</code></pre>
<p><span>重点</span>empty 与 full 表示资源数量，mutex 保护环形缓冲区的索引。把 in 和 out 的更新放在临界区外，会导致多个生产者写入同一位置。</p>
<h4>3.3.2 多个缓冲区类型与多个信号量</h4>
<p>如果系统存在多个独立缓冲区，可以为每类缓冲区设置独立 empty、full 和 mutex。生产者写入前选择对应资源，消费者取出时也要匹配类型。</p>
<p>例：两类产品缓冲区容量均为 3。设置 <code>emptyA=3</code>、<code>emptyB=3</code>、<code>fullA=0</code>、<code>fullB=0</code> 以及各自互斥量。若生产者 1 只能写 A，就不能获取 emptyB；否则类型约束会失效。</p>
<p><span>易错</span>使用一个全局 mutex 保护多个不相关缓冲区虽然正确，但会降低并发度。只在真正需要原子操作的资源集合上设置锁。</p>
<h3>第四节 死锁避免中的状态计算</h3>
<h4>3.4.1 可用资源的动态变化</h4>
<p>银行家算法中，Available 在分配请求后减少，进程完成后把 Allocation 全部加回。Need 只在新请求获得批准时减少，不会被反复计算。</p>
<p><strong>例题：三类资源共 9、3、6。</strong> 初始 Available 为 3、1、1。</p>
<div><table>
<thead>
<tr>
<th>进程</th>
<th>Max</th>
<th>Allocation</th>
<th>Need</th>
</tr>
</thead>
<tbody>
<tr>
<td>P0</td>
<td>3 2 2</td>
<td>1 0 0</td>
<td>2 2 2</td>
</tr>
<tr>
<td>P1</td>
<td>6 1 3</td>
<td>5 1 1</td>
<td>1 0 2</td>
</tr>
<tr>
<td>P2</td>
<td>3 1 4</td>
<td>2 1 1</td>
<td>1 0 3</td>
</tr>
</tbody>
</table></div>
<p>初始 Work=Available=3 1 1。P0 Need(2 2 2) 不满足；P1 Need(1 0 2) 满足；P2 Need(1 0 3) 的第三类资源不足。</p>
<p>执行 P1 后 Work 更新为 8 2 2；此时 P0 Need(2 2 2) 满足。P0 完成后 Work=8 2 2；P2 Need(1 0 3) 仍不满足第三类资源，系统死锁或至少一个进程无法完成。</p>
<p><span>重点</span>不要只检查第一步。安全序列要求每一步都存在可完成进程，最后所有进程 Finish 均为真。</p>
<h4>3.4.2 最大需求不可超过系统总量</h4>
<p>若某进程的 Max 超过系统资源总量，银行家算法应直接拒绝，因为它不可能单独完成。若多个进程的 Max 之和超过系统总量，仍可能安全，因为进程不需要同时获得最大资源。</p>
<p><span>易错</span>“所有进程 Max 之和不能超过系统资源”不是必要条件。银行家算法只要求当前可用资源能够按某种顺序满足剩余需求。</p>
<h4>3.4.3 银行家算法手算表规范</h4>
<p>手算应明确写出六列：当前 Work、进程、Need、是否满足、新 Work、Finish 状态。这样能清楚展示为什么某一步选择某进程。</p>
<div><table>
<thead>
<tr>
<th>Work</th>
<th>进程</th>
<th>Need</th>
<th>判断</th>
<th>新 Work</th>
<th>Finish</th>
</tr>
</thead>
<tbody>
<tr>
<td>3 3 2</td>
<td>P1</td>
<td>1 2 2</td>
<td>是</td>
<td>5 3 2</td>
<td>P1</td>
</tr>
<tr>
<td>5 3 2</td>
<td>P3</td>
<td>0 1 1</td>
<td>是</td>
<td>7 4 3</td>
<td>P1、P3</td>
</tr>
<tr>
<td>7 4 3</td>
<td>P4</td>
<td>4 3 1</td>
<td>是</td>
<td>7 5 5</td>
<td>P1、P3、P4</td>
</tr>
<tr>
<td>7 5 5</td>
<td>P0</td>
<td>7 4 3</td>
<td>是</td>
<td>10 5 7</td>
<td>四个进程</td>
</tr>
<tr>
<td>10 5 7</td>
<td>P2</td>
<td>6 0 0</td>
<td>是</td>
<td>全部</td>
<td>全部</td>
</tr>
</tbody>
</table></div>
<p><span>考法</span>安全序列通常不唯一。只要算法步骤和最终 Finish 状态正确，不同序列都应得分。</p>
<h3>第五节 死锁检测、恢复与综合判断</h3>
<h4>3.5.1 检测算法的终止条件</h4>
<p>死锁检测开始时把所有 Available 复制到 Work，然后重复寻找 Need 不超过 Work 的进程。若最终仍有进程未完成，则这些进程处于死锁状态。</p>
<p><span>重点</span>银行家算法在分配前判断是否安全，死锁检测在资源已经分配后判断当前是否死锁。两者都使用类似的最大需求信息，但目的不同。</p>
<h4>3.5.2 资源图与死锁判定</h4>
<p>例：两个资源实例 R1、R2。P0 占有 R1 申请 R2；P1 占有 R2 申请 R1；P2 占有 R1，无其他申请。</p>
<ul>
<li>P0 和 P1 形成环，R1 剩余实例被 P2 占用，无法简化；</li>
<li>P2 不是环的一部分，可以单独完成并释放 R1；</li>
<li>但 P0 与 P1 互相持有对方所需资源，仍死锁。</li>
</ul>
<p><span>易错</span>存在非死锁进程不代表系统整体无死锁。死锁检测关注的是不可简化子图和仍处于等待状态的进程集合。</p>
<h4>3.5.3 解除策略的代价模型</h4>
<p>若按代价选择牺牲进程，可定义：</p>
$$
C=\alpha t_{\text{已运行}}+\beta t_{\text{剩余}}+\gamma t_{\text{回滚}}+\delta w_{\text{优先级}}
$$
<p>应选择使预期总损失最小的进程。实际考试通常按“已运行时间最短”“剩余时间最长”或“拥有资源最少”等规则判断。</p>
<p><span>重点</span>终止所有进程一定能解除死锁，但代价可能远高于逐个终止。只终止环上必要进程并释放关键资源，是更精细的策略。</p>
<h3>第六节 饥饿、活锁与优先级反转</h3>
<h4>3.6.1 饥饿不等于死锁</h4>
<p>饥饿进程中，其他进程可以继续运行，但某个进程长期得不到调度或资源。老化策略会随等待时间提高进程优先级。</p>
<p><span>易错</span>SJF 中长作业等待变久，但只要偶尔获得处理器就不是死锁。死锁要求一组进程互相等待且无法推进。</p>
<h4>3.6.2 活锁与忙等</h4>
<p>活锁是指进程持续改变状态却无法取得进展，例如两个进程互相谦让。与死锁不同，活锁中进程状态不断变化；与忙等不同，活锁可能涉及多个协作进程。</p>
<p>例：P1、P2 都想获得两把锁。若每次检测到另一进程占有锁就释放自己的锁并重试，二者可能不断重复。解决办法是引入随机退避或固定获取顺序。</p>
<p><span>重点</span>固定资源申请顺序可同时预防循环等待和某些活锁；随机退避适合减少持续碰撞，但不能保证有限时间内获得资源。</p>
<h4>3.6.3 优先级反转</h4>
<p>低优先级进程持有高优先级进程需要的资源，中优先级进程不断运行，使高优先级进程长期等待，称为优先级反转。</p>
<p>解决方案包括优先级继承：低优先级进程临时继承等待者的高优先级；或优先级天花板：资源关联可能访问它的最高优先级。</p>
<p><span>易错</span>优先级反转不是简单的优先级调度错误。它涉及锁持有关系，必须同时存在低优先级持有资源、中优先级抢占和高优先级等待。</p>
<h3>第七节 综合应用题完整范例</h3>
<h4>3.7.1 题目：三类进程共享缓冲区</h4>
<p>系统有一个容量为 5 的缓冲区。生产者生产整数，消费者取出并求和，监管者每隔固定时间检查缓冲区状态。要求生产者和消费者互斥访问缓冲区；监管者只在缓冲区为空或满时输出；监管者检查时禁止其他进程修改。</p>
<p><strong>问题分析：</strong> 生产者与消费者需要 empty、full 和 mutex；监管者需要感知空和满，并在检查时独占缓冲区。</p>
<p><strong>信号量设置表：</strong></p>
<div><table>
<thead>
<tr>
<th>信号量</th>
<th>初值</th>
<th>含义</th>
</tr>
</thead>
<tbody>
<tr>
<td>mutex</td>
<td>1</td>
<td>生产者和消费者互斥</td>
</tr>
<tr>
<td>empty</td>
<td>5</td>
<td>空闲槽位</td>
</tr>
<tr>
<td>full</td>
<td>0</td>
<td>已填充产品</td>
</tr>
<tr>
<td>check</td>
<td>1</td>
<td>监管者检查权</td>
</tr>
</tbody>
</table></div>
<pre class="code"><span>C</span><code><span>// 生产者</span>
<span>while</span> (<span>true</span>) {
    Item x = produce();
    P(empty);
    P(mutex);
    insert(x);
    V(mutex);
    V(full);
    V(check);          <span>// 通知监管者可以检查</span>
}

<span>// 消费者</span>
<span>while</span> (<span>true</span>) {
    P(full);
    P(mutex);
    Item x = remove();
    V(mutex);
    V(empty);
    consume(x);
    P(check);
    <span>if</span> (is_empty()) output(<span>"empty"</span>);
    <span>if</span> (is_full()) output(<span>"full"</span>);
    V(check);
}</code></pre>
<p><strong>正确性推演：</strong> 生产者和消费者通过 mutex 保护缓冲区；empty、full 保证不越界；check 保证监管者输出期间不被打断。监管者只在事件发生后检查，可以避免持续轮询。</p>
<p><strong>边界验证：</strong> 缓冲区空时只有生产者可以推进；满时只有消费者可以推进；监管者同时持有 check 和 mutex 时，其他进程等待，不会破坏一致性。</p>
<p><strong>常见错误：</strong> 消费者先 P(check) 再 P(full)，监管者可能长期占有 check，使消费者无法取出；或者生产者释放 empty 前不更新缓冲区，导致监管者读取旧状态。</p>
<h4>3.7.2 题目：银行家请求判断</h4>
<p>系统有 A、B、C 共 10、5、7，当前 Available 为 3、3、2。P1 请求 1、0、2。</p>
<ol>
<li>检查请求是否超过 Need：P1 Need 为 1、2、2，请求合法；</li>
<li>检查请求是否超过 Available：请求不超过 3、3、2，可以试探分配；</li>
<li>假设分配后 Available 为 2、3、0；</li>
<li>执行安全性检查，发现 P1 可以先完成；</li>
<li>P1 完成后 Available 为 4、3、2；</li>
<li>继续检查 P3、P4、P0、P2，均可完成；</li>
<li>存在安全序列，正式分配。</li>
</ol>
<p><span>易错</span>不能因为某一步 Need 不超过 Available 就立即宣布安全。必须模拟到所有进程 Finish 为真；也不能先修改原始 Available，再尝试恢复，应使用副本模拟。</p>
<h3>第八节 通用错误排查清单</h3>
<div><table>
<thead>
<tr>
<th>症状</th>
<th>可能原因</th>
<th>检查顺序</th>
</tr>
</thead>
<tbody>
<tr>
<td>多个进程同时进入临界区</td>
<td>互斥信号量错误或遗漏 P</td>
<td>检查锁集合与临界区边界</td>
</tr>
<tr>
<td>进程永久等待</td>
<td>遗漏 V、P 顺序错误或循环等待</td>
<td>检查所有出口与获取顺序</td>
</tr>
<tr>
<td>缓冲越界</td>
<td>empty/full 与索引不同步</td>
<td>检查插入、取出和释放配对</td>
</tr>
<tr>
<td>优先唤醒错误</td>
<td>读者持续获得锁</td>
<td>检查写者排队与唤醒规则</td>
</tr>
<tr>
<td>银行家误判</td>
<td>把 Need 当 Available</td>
<td>重算 Allocation、Need、Work</td>
</tr>
<tr>
<td>死锁误判</td>
<td>存在可释放的外部进程</td>
<td>重新化简资源分配图</td>
</tr>
<tr>
<td>响应时间偏长</td>
<td>时间片小或队列长</td>
<td>检查新到达事件和切换次数</td>
</tr>
</tbody>
</table></div>
<p><span>重点</span>综合题排查时，应先从“谁在等待什么”开始，再检查信号量初始值、P/V 位置、临界区边界和唤醒顺序。五类错误通常都可以映射为上述表格中的一项。</p>
<h3>第九节 最终复习框架</h3>
<p>操作系统前三章可以形成如下层次：</p>
<ol>
<li><strong>资源抽象层</strong>：内核态、中断、系统调用和地址空间；</li>
<li><strong>执行实体层</strong>：进程、线程、上下文和状态转换；</li>
<li><strong>资源管理层</strong>：调度、切换、内存装入和通信；</li>
<li><strong>协作与正确性层</strong>：互斥、信号量、管程和经典问题；</li>
<li><strong>资源安全层</strong>：死锁预防、避免、检测和解除。</li>
</ol>
<p>复习时建议从具体代码出发：每学一个算法，至少画一次时间轴；每学一个同步问题，至少写一次伪代码并模拟一次信号量变化；每学一次银行家算法，至少用两个请求验证安全序列。只有把文字条件转化为状态变化，才能在综合题中稳定得分。</p>
</section><section><h2><span>▾</span>附篇：总结性解题框架</h2>
<h3>4.1 地址转换题的四步法</h3>
<p><strong>地址转换题无论多复杂，都可按“拆地址—查快表/页表—检查缺页与权限—访问 Cache/内存”执行。</strong></p>
<ol>
<li>根据页面大小和地址位数拆页号、页内偏移；</li>
<li>判断是否 TLB 命中；未命中再走页表；</li>
<li>判断越界、缺页、只读/只执行等异常；</li>
<li>得到物理地址后，再判断 Cache 是否命中；</li>
<li>缺页必须计入调页、写回和指令重执行。</li>
</ol>
<h3>4.2 置换与碎片题的三步法</h3>
<p><strong>先识别分配单位，再模拟状态，最后按定义统计碎片。</strong></p>
<ol>
<li>识别页面/分区/盘块单位；</li>
<li>画出页框、空闲链表或索引状态；</li>
<li>按分配内部、外部碎片或缺页的定义统计，不要混用概念。</li>
</ol>
<h3>4.3 I/O 性能题的五步法</h3>
<p><strong>I/O 性能必须区分设备时间、等待时间、中断/CPU 时间和复制时间。</strong></p>
<ol>
<li>按文件系统定位访问目录、inode、索引；</li>
<li>判断目标数据是否在缓存；</li>
<li>用调度算法求寻道距离；</li>
<li>加旋转、传输、DMA、中断；</li>
<li>处理缓冲重叠和 CPU 复制，最后统一单位。</li>
</ol>
</section><section><h2><span>▾</span>附篇 A：可复用的 C 风格算法实现</h2>
<h3>A.1 页面置换算法框架</h3>
<p><strong>统一接口便于比较六种算法；差别只在选择牺牲页的策略。</strong></p>
<pre class="code"><span>C</span><code><span>typedef</span> <span>struct</span> {
    <span>int</span> page;
    <span>int</span> loaded_time;   <span>/* FIFO 用 */</span>
    <span>int</span> last_access;   <span>/* LRU 用 */</span>
    <span>int</span> freq;          <span>/* LFU 用 */</span>
    <span>int</span> accessed;      <span>/* Clock/改进Clock 用 */</span>
    <span>int</span> dirty;         <span>/* 改进Clock 用 */</span>
} Frame;

<span>typedef</span> <span>struct</span> {
    <span>int</span> *stream;
    <span>int</span> n;
    <span>int</span> frames;
    <span>int</span> page_faults;
    <span>int</span> writes;
} Simulator;

<span>void</span> simulate(<span>int</span> *stream, <span>int</span> n, <span>int</span> frames) {
    Frame *mem = <span>calloc</span>(frames, <span>sizeof</span>(Frame));
    <span>for</span> (<span>int</span> i = <span>0</span>; i &lt; frames; i++) mem[i].page = -<span>1</span>;
    <span>int</span> t = <span>0</span>, faults = <span>0</span>, writes = <span>0</span>;
    <span>for</span> (<span>int</span> i = <span>0</span>; i &lt; n; i++) {
        <span>int</span> p = stream[i], hit = -<span>1</span>;
        <span>for</span> (<span>int</span> j = <span>0</span>; j &lt; frames; j++)
            <span>if</span> (mem[j].page == p) { hit = j; <span>break</span>; }
        <span>if</span> (hit != -<span>1</span>) {
            update_on_hit(mem, frames, hit, t++);
        } <span>else</span> {
            faults++;
            <span>int</span> vic = choose_victim(mem, frames, t++);
            <span>if</span> (mem[vic].page != -<span>1</span> &amp;&amp; mem[vic].dirty) writes++;
            load_page(mem, vic, p);
        }
    }
    <span>printf</span>(<span>"faults=%d writes=%d\n"</span>, faults, writes);
}</code></pre>
<h4>A.1.1 FIFO 实现</h4>
<pre class="code"><span>C</span><code><span>int</span> fifo_choose(Frame *mem, <span>int</span> frames, <span>int</span> t) {
    <span>static</span> <span>int</span> hand = <span>0</span>;
    <span>int</span> v = hand;
    hand = (hand + <span>1</span>) % frames;
    <span>return</span> v;
}</code></pre>
<p>FIFO 牺牲最早装入页。手工模拟时，把页框队列左端视为最早，装入从右端加入。</p>
<h4>A.1.2 OPT 实现</h4>
<pre class="code"><span>C</span><code><span>int</span> opt_choose(Frame *mem, <span>int</span> frames, <span>int</span> *stream, <span>int</span> n, <span>int</span> i) {
    <span>int</span> farthest = -<span>1</span>, victim = <span>0</span>;
    <span>for</span> (<span>int</span> j = <span>0</span>; j &lt; frames; j++) {
        <span>int</span> next = n;
        <span>for</span> (<span>int</span> k = i + <span>1</span>; k &lt; n; k++)
            <span>if</span> (stream[k] == mem[j].page) { next = k; <span>break</span>; }
        <span>if</span> (next &gt; farthest) { farthest = next; victim = j; }
    }
    <span>return</span> victim;
}</code></pre>
<p>OPT 必须有未来访问序列。找不到下一次访问时，视为未来最晚。</p>
<h4>A.1.3 LRU 实现</h4>
<pre class="code"><span>C</span><code><span>void</span> lru_hit(Frame *mem, <span>int</span> frames, <span>int</span> j, <span>int</span> t) {
    mem[j].last_access = t;
}

<span>int</span> lru_choose(Frame *mem, <span>int</span> frames, <span>int</span> t) {
    <span>int</span> victim = <span>0</span>;
    <span>for</span> (<span>int</span> j = <span>1</span>; j &lt; frames; j++)
        <span>if</span> (mem[j].last_access &lt; mem[victim].last_access) victim = j;
    <span>return</span> victim;
}</code></pre>
<p>硬件常用移位寄存器或时间戳；软件可维护栈，访问时把页号移到栈顶。</p>
<h4>A.1.4 Clock 实现</h4>
<pre class="code"><span>C</span><code><span>int</span> clock_choose(Frame *mem, <span>int</span> frames) {
    <span>static</span> <span>int</span> hand = <span>0</span>;
    <span>while</span> (<span>1</span>) {
        <span>if</span> (!mem[hand].accessed) {
            <span>int</span> v = hand;
            hand = (hand + <span>1</span>) % frames;
            <span>return</span> v;
        }
        mem[hand].accessed = <span>0</span>;
        hand = (hand + <span>1</span>) % frames;
    }
}</code></pre>
<p>访问页面时设置 <code>accessed=1</code>。Clock 是 LRU 的近似，扫描代价摊还到多次缺页。</p>
<h4>A.1.5 改进 Clock 实现</h4>
<pre class="code"><span>C</span><code><span>int</span> enhanced_clock(Frame *mem, <span>int</span> frames) {
    <span>static</span> <span>int</span> hand = <span>0</span>;
    <span>for</span> (<span>int</span> pass = <span>0</span>; pass &lt; <span>2</span>; pass++) {
        <span>for</span> (<span>int</span> j = <span>0</span>; j &lt; frames; j++) {
            <span>int</span> i = hand;
            hand = (hand + <span>1</span>) % frames;
            <span>if</span> (!mem[i].accessed &amp;&amp; !mem[i].dirty) <span>return</span> i;
        }
        <span>for</span> (<span>int</span> j = <span>0</span>; j &lt; frames; j++) {
            <span>int</span> i = hand;
            hand = (hand + <span>1</span>) % frames;
            <span>if</span> (!mem[i].accessed) <span>return</span> i;
        }
    }
    <span>return</span> hand;
}</code></pre>
<p>改进 Clock 第一轮优先淘汰未访问且未修改的页，第二轮只要求未访问。若仍未找到，会继续扫描；手工题必须写明题目规定的轮数。</p>
<h4>A.1.6 LFU 实现</h4>
<pre class="code"><span>C</span><code><span>int</span> lfu_choose(Frame *mem, <span>int</span> frames) {
    <span>int</span> victim = <span>0</span>;
    <span>for</span> (<span>int</span> j = <span>1</span>; j &lt; frames; j++)
        <span>if</span> (mem[j].freq &lt; mem[victim].freq) victim = j;
    <span>return</span> victim;
}

<span>void</span> lfu_hit(Frame *mem, <span>int</span> j) {
    mem[j].freq++;
}

<span>void</span> lfu_age(Frame *mem, <span>int</span> frames) {
    <span>for</span> (<span>int</span> j = <span>0</span>; j &lt; frames; j++) mem[j].freq /= <span>2</span>;
}</code></pre>
<p>LFU 必须规定“频率相同如何处理”和“是否老化”。没有这两项，手工结果不唯一。</p>
<h3>A.2 磁盘调度框架</h3>
<p><strong>所有算法可以共用服务序列生成器，但方向策略不同。</strong></p>
<pre class="code"><span>C</span><code><span>typedef</span> <span>struct</span> { <span>int</span> pos; <span>int</span> dir; } Head;

<span>int</span> distance(<span>int</span> a, <span>int</span> b) { <span>return</span> <span>abs</span>(a - b); }

<span>void</span> move_to(<span>int</span> x, Head *h, <span>int</span> min_t, <span>int</span> max_t) {
    h-&gt;pos = x;
    <span>if</span> (x == max_t) h-&gt;dir = -<span>1</span>;
    <span>else</span> <span>if</span> (x == min_t) h-&gt;dir = <span>1</span>;
}

<span>int</span> next_sstf(<span>int</span> pos, <span>int</span> *req, <span>int</span> n) {
    <span>int</span> best = -<span>1</span>, d = INT_MAX;
    <span>for</span> (<span>int</span> i = <span>0</span>; i &lt; n; i++) {
        <span>int</span> nd = distance(pos, req[i]);
        <span>if</span> (nd &lt; d) { d = nd; best = i; }
    }
    <span>return</span> best;
}</code></pre>
<h4>A.2.1 SCAN 实现</h4>
<pre class="code"><span>C</span><code><span>int</span> next_scan(<span>int</span> pos, <span>int</span> dir, <span>int</span> *req, <span>int</span> n) {
    <span>int</span> best = -<span>1</span>, d = INT_MAX;
    <span>for</span> (<span>int</span> i = <span>0</span>; i &lt; n; i++) {
        <span>if</span> ((dir &gt; <span>0</span> &amp;&amp; req[i] &gt;= pos) || (dir &lt; <span>0</span> &amp;&amp; req[i] &lt;= pos)) {
            <span>int</span> nd = distance(pos, req[i]);
            <span>if</span> (nd &lt; d) { d = nd; best = i; }
        }
    }
    <span>return</span> best;
}</code></pre>
<p>若同方向存在未服务请求，选最近的；否则掉头。题目若要求先到端点，应将端点作为临时请求加入。</p>
<h4>A.2.2 C-SCAN 实现</h4>
<pre class="code"><span>C</span><code><span>int</span> next_cscan(<span>int</span> pos, <span>int</span> *req, <span>int</span> n, <span>int</span> max_t) {
    <span>int</span> best = -<span>1</span>, d = INT_MAX;
    <span>for</span> (<span>int</span> i = <span>0</span>; i &lt; n; i++)
        <span>if</span> (req[i] &gt;= pos) {
            <span>int</span> nd = distance(pos, req[i]);
            <span>if</span> (nd &lt; d) { d = nd; best = i; }
        }
    <span>if</span> (best == -<span>1</span>) {
        <span>/* 跳回：距离按题目规定计算 */</span>
        <span>return</span> JUMP;
    }
    <span>return</span> best;
}</code></pre>
<p>C-SCAN 只在一个方向服务。跳回距离可能按最低请求或磁盘最大磁道计算。</p>
<h3>A.3 混合索引访问框架</h3>
<p><strong>混合索引先按块号分层，再逐级读取索引块。</strong></p>
<pre class="code"><span>C</span><code><span>int</span> mixed_block_number(Inode *ino, <span>int</span> b, <span>int</span> N) {
    <span>if</span> (b &lt; <span>10</span>) <span>return</span> ino-&gt;direct[b];
    b -= <span>10</span>;
    <span>if</span> (b &lt; N) <span>return</span> read_index(ino-&gt;ind1, b, <span>1</span>);
    b -= N;
    <span>if</span> (b &lt; N * N) <span>return</span> read_index(ino-&gt;ind2, b, <span>2</span>);
    b -= N * N;
    <span>return</span> read_index(ino-&gt;ind3, b, <span>3</span>);
}

<span>int</span> read_index(<span>int</span> block, <span>int</span> index, <span>int</span> level) {
    <span>int</span> *buf = read_disk_block(block);
    <span>if</span> (level == <span>1</span>) <span>return</span> buf[index];
    <span>int</span> per = BLOCK_SIZE / <span>sizeof</span>(<span>int</span>);
    <span>int</span> sub = index / per;
    <span>int</span> off = index % per;
    <span>return</span> read_index(buf[sub], off, level - <span>1</span>);
}</code></pre>
<p>该函数按索引层级递归。题目若只问磁盘访问次数，应使用表驱动判断，而不是递归遍历所有索引块。</p>
<h3>A.4 中断优先级与屏蔽字框架</h3>
<p><strong>屏蔽字改变是多重中断顺序变化的核心。</strong></p>
<pre class="code"><span>C</span><code><span>typedef</span> <span>struct</span> {
    <span>int</span> irq;
    <span>int</span> arrival;
    <span>int</span> priority;
    <span>int</span> *mask;        <span>/* 处理时允许的更高优先级集合 */</span>
    <span>int</span> remaining;
} Interrupt;

<span>int</span> can_interrupt(Interrupt *current, Interrupt *new) {
    <span>return</span> new-&gt;priority &lt; current-&gt;priority &amp;&amp;
           current-&gt;mask[new-&gt;irq];
}</code></pre>
<p>实际内核还需保存中断返回地址、寄存器、旧屏蔽字。优先级数值越小表示越高时，应统一使用比较函数，避免与题目约定混淆。</p>
</section><section><h2><span>▾</span>附篇 B：扩展计算例题</h2>
<h3>B.1 页表与多级页表容量</h3>
<p><strong>例题：64 位虚拟地址，页面 8 KB，页表项 8 字节。若一级页表连续存放，求一级页表最大字节数。</strong></p>
$$
8\text{ KB}=2^{13},\quad 64-13=51\text{ 位页号}
$$
<p>一级页数：</p>
$$
2^{51}
$$
<p>一级页表大小：</p>
$$
2^{51}\times8\text{ B}=2^{54}\text{ B}=16\text{ PB}
$$
<p>该值远超物理内存，说明一级连续页表不可行。若采用四级页表，每级页表限制在一页，则：</p>
$$
N=2^{13}/2^3=2^{10}=1024
$$
<p>每级索引 10 位，四级共 40 位；剩余 11 位可用于页内偏移、保护扩展或保留。</p>
<p><span>易错</span></p>
<ol>
<li>虚拟地址位数不等于物理内存大小；64 位虚拟地址不需要 16 EB 物理内存。</li>
<li>每级位数必须使每级页表恰好容纳在一页，或用题目给定的固定位数。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>先算项数 $2^{n-m}$，再乘页表项大小。</li>
<li>多级页表要求每级索引位数之和为总页号位数。</li>
</ul>
<h3>B.2 位图与空闲块管理</h3>
<p><strong>例题：磁盘 1 TB，盘块 8 KB，每块状态用 1 位。求位图字节数；若 2 MB 内存只能保存部分位图，可管理多少盘块？</strong></p>
$$
1\text{ TB}/8\text{ KB}=2^{40}/2^{13}=2^{27}=134217728
$$
<p>位图大小：</p>
$$
2^{27}/8=2^{24}=16777216\text{ B}=16\text{ MB}
$$
<p>2 MB 位图可保存：</p>
$$
2\times1024\times1024\times8=16777216\text{ 位}
$$
<p>可管理 $2^{24}=16777216$ 个盘块，容量：</p>
$$
16777216\times8\text{ KB}=134217728\text{ KB}=128\text{ GB}
$$
<p><span>易错</span></p>
<ol>
<li>位图管理容量不是位图自身占用的内存；要乘盘块大小。</li>
<li>若系统把位图全部装入内存，2 MB 位图不足以管理 1 TB。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>计算题要分别给出位图大小和可管理容量。</li>
<li>选择题常把位图占用与磁盘容量混在一起，需要反向检查单位。</li>
</ul>
<h3>B.3 连续插入代价</h3>
<p><strong>例题：连续文件 1000 块，在第 500 块后插入一个新块，每块的读写各需 2 ms，写新块 2 ms。求插入时间。</strong></p>
<p>第 500 块之后共有：</p>
$$
1000-500=500
$$
<p>个块需要后移。每个块先读后写：</p>
$$
500\times2\times2=2000\text{ ms}
$$
<p>再加新块写：2 ms。若目录/FCB 也要更新并写回：</p>
$$
2002+2=2004\text{ ms}
$$
<p><span>易错</span></p>
<ol>
<li>移动块数是插入点之后的块数，不是总块数。</li>
<li>每个块移动需要读和写，不能只算一次 2 ms。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>完整步骤：计算移动块数→读写次数→写新块→更新目录/FCB。</li>
<li>比较连续与链式结构时，同时比较移动量和指针修改量。</li>
</ul>
<h3>B.4 磁盘调度反例与平均延迟</h3>
<p><strong>例题：磁盘 5400 rpm，平均寻道 6 ms，读 32 个连续扇区，每道 240 个扇区。求平均旋转延迟和该次读取传输时间。</strong></p>
$$
r=5400/60=90\text{ rps}
$$
$$
T_{rot}=1/90=11.11\text{ ms}
$$
$$
T_l=5.56\text{ ms}
$$
$$
T_t=32/240\times11.11=1.48\text{ ms}
$$
$$
T_s+T_l+T_t=6+5.56+1.48=13.04\text{ ms}
$$
<p><span>易错</span></p>
<ol>
<li>5400 rpm 是转/分，计算 rps 必须除以 60。</li>
<li>32 个连续扇区不占满整道，因此传输时间按比例计算。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>先求每转时间，再求半圈和扇区比例。</li>
<li>综合题把多个随机扇区与一次连续读取分别处理。</li>
</ul>
<h3>B.5 DMA 与中断带宽边界</h3>
<p><strong>例题：总线带宽 200 MB/s，外设每 2 ms 产生 4 KB 数据。DMA 启动和中断处理共 15 μs。问 DMA 是否能无丢失地接收数据。</strong></p>
<p>设备持续速率：</p>
$$
4\text{ KB}/2\text{ ms}=2\text{ MB/s}
$$
<p>DMA 传输 4 KB 所需时间：</p>
$$
4\text{ KB}/200\text{ MB/s}=20\text{ μs}
$$
<p>每次处理时间：</p>
$$
15+20=35\text{ μs}
$$
<p>相对 2 ms 间隔，CPU/DMA 开销占比：</p>
$$
35/2000=1.75\%
$$
<p>总线带宽和中断处理能力均充足，前提是驱动能在 2 ms 内启动下一次传输并及时处理完成中断。</p>
<p><span>易错</span></p>
<ol>
<li>启动/中断处理时间相对于数据间隔必须足够小，否则即使峰值带宽足够也会丢数据。</li>
<li>总线带宽限制的是 DMA 实际拷贝阶段，不是设备产生数据的平均速率。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>计算题分别比较平均速率、峰值传输时间和中断/启动开销。</li>
<li>综合题要求判断是否适合 DMA，并说明中断或 CPU 轮询的替代方案。</li>
</ul>
<h3>B.6 缓冲区时间线例题</h3>
<p><strong>例题：单缓冲输入 5 块，每块输入 30 ms，处理 20 ms，复制 10 ms。画时间线并求完成时刻。</strong></p>
<p>单缓冲每块处理时间：</p>
$$
\max(30,20+10)=30\text{ ms}
$$
<p>若每块输入和处理不能完全重叠，常见模型是连续 5 个 30 ms：</p>
$$
5\times30=150\text{ ms}
$$
<p>双缓冲模型：第一块输入 30 ms；第二块输入与第一块处理/复制并行。第一块完成时刻：</p>
$$
30+20+10=60\text{ ms}
$$
<p>后续每块由设备输入驱动：输入 30 ms，处理与复制 30 ms，两者重叠。后 4 块为：</p>
$$
4\times30=120\text{ ms}
$$
<p>总完成时刻：</p>
$$
60+120=180\text{ ms}
$$
<p>该结果依赖“双缓冲输入块 $k+1$ 时，处理块 $k$”的假设。若处理器比输入慢，关键路径会变为处理器。</p>
<p><span>易错</span></p>
<ol>
<li>单缓冲不能简单写成 $5\times(30+20+10)$；输入和处理可能并行。</li>
<li>双缓冲的并行程度受较慢方限制，取关键路径的最大值。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>时间线必须标块号、输入、处理、复制三种状态。</li>
<li>完整步骤：确定单块处理公式→判断能否流水→写最后一块完成时刻。</li>
</ul>
<h3>B.7 工作集与缺页率反馈例题</h3>
<p><strong>例题：三个进程过去 10 ms 实际访问页数为 4、5、3，系统共 12 个页框。若采用工作集模型并预留 1 个空闲页框，判断如何分配。</strong></p>
<p>工作集总需求：</p>
$$
4+5+3=12
$$
<p>预留 1 个空闲页框后只剩 11 个，不能满足。可先按工作集比例分配：</p>
$$
4:5:3
$$
<p>总和 12。最接近的整数分配可为 3、5、3，但总和 11；或 4、4、3，总和 11。由于不能精确满足，系统可降低某个进程驻留集，或增加页框。</p>
<p>若允许临时使用最后一个空闲页框，按 4、5、3 分配，占用 12 个，剩余 0 个。此时新进程请求页框可能立即触发全局回收。</p>
<p><span>易错</span></p>
<ol>
<li>工作集是当前时间窗口内的访问页数，不是固定不变的。</li>
<li>“预留空闲页框”与“全部分配给工作集”矛盾，必须按题目策略明确取舍。</li>
</ol>
<p><span>考法</span></p>
<ul>
<li>分配题先算总需求，再判断是否满足；不满足时给出比例或优先级策略。</li>
</ul>
</section><section><h2><span>▾</span>附篇 C：高频易错速查</h2>
<h3>C.1 内存部分</h3>
<div><table>
<thead>
<tr>
<th>易错点</th>
<th>正确判断</th>
</tr>
</thead>
<tbody>
<tr>
<td>分页是否有外部碎片</td>
<td>通常没有，但有内部碎片</td>
</tr>
<tr>
<td>分段是否有内部碎片</td>
<td>整段通常按需分配，一般主要产生外部碎片</td>
</tr>
<tr>
<td>紧凑是否需要动态重定位</td>
<td>是</td>
</tr>
<tr>
<td>TLB 未命中是否一次访存</td>
<td>通常页表访存加数据访存，共两次</td>
</tr>
<tr>
<td>缺页处理完执行哪条指令</td>
<td>重执行引发缺页的指令</td>
</tr>
<tr>
<td>FIFO 增加页框是否一定减少缺页</td>
<td>否，可能发生 Belady 异常</td>
</tr>
<tr>
<td>LRU 是否一定优于 FIFO</td>
<td>不一定，取决于访问序列</td>
</tr>
<tr>
<td>多级页表是否减少虚拟地址空间</td>
<td>否，减少页表连续内存占用</td>
</tr>
</tbody>
</table></div>
<h3>C.2 文件部分</h3>
<div><table>
<thead>
<tr>
<th>易错点</th>
<th>正确判断</th>
</tr>
</thead>
<tbody>
<tr>
<td>inode 是否保存文件名</td>
<td>通常不保存</td>
</tr>
<tr>
<td>删除链接是否立即回收文件</td>
<td>链接计数和其他打开项归零才回收</td>
</tr>
<tr>
<td>软链接是否共享目标数据块</td>
<td>否，它保存目标路径</td>
</tr>
<tr>
<td>硬链接能否跨文件系统</td>
<td>通常不能</td>
</tr>
<tr>
<td>盘块大小 1 KB、指针 4 字节的一级索引项数</td>
<td>256 项</td>
</tr>
<tr>
<td>FAT 是否把整个文件读入内存</td>
<td>否，只保存簇链接</td>
</tr>
<tr>
<td>连续分配是否支持随机访问</td>
<td>是，但受外部碎片和扩展限制</td>
</tr>
</tbody>
</table></div>
<h3>C.3 I/O 部分</h3>
<div><table>
<thead>
<tr>
<th>易错点</th>
<th>正确判断</th>
</tr>
</thead>
<tbody>
<tr>
<td>程序查询是否使用中断</td>
<td>否</td>
</tr>
<tr>
<td>DMA 是否完全不用 CPU</td>
<td>否，仍需要初始化和完成中断</td>
</tr>
<tr>
<td>通道是否只是 DMA 控制器</td>
<td>否，功能更强，可执行通道程序</td>
</tr>
<tr>
<td>响应优先级是否等于处理优先级</td>
<td>不一定</td>
</tr>
<tr>
<td>SSTF 是否绝对不产生饥饿</td>
<td>否，远端请求可能长期等待</td>
</tr>
<tr>
<td>SCAN 是否一定走到物理端点</td>
<td>取决于教材/题目，需按口径</td>
</tr>
<tr>
<td>平均旋转延迟是否等于整圈</td>
<td>否，通常近似半圈</td>
</tr>
<tr>
<td>SSD 是否仍有机械寻道</td>
<td>无机械寻道，但仍有 FTL、写放大和调度开销</td>
</tr>
</tbody>
</table></div></section></section>

## 逐点深讲

<section class="ksub" data-layer="deep" data-s="os" id="deep-os"><div><h1>操作系统 · 逐点深讲 <span>35 分</span></h1><p>按考纲条目逐点补深：定义 → 原理/公式推导 → 代码或结构 → 带数字的手算表 → 易错辨析 → 跨章联系与踩分点。</p><p>增补卷：7 章 · 88 个条目 · 约 23.6 万字；标【补充】为超纲拓展。</p></div><blockquote>
<p>本卷不讲基础定义，只讲<strong>机制为何这样设计、公式如何从零推出、状态如何一步步变</strong>。所有例题均带具体数字与逐行状态表。</p>
</blockquote>
<section><h2><span>▾</span>一、OS 概述与运行环境</h2>
<h3>1.1 内核态与用户态、特权指令</h3>
<p><strong>① 定义与直观解释</strong>
CPU 用一个状态位（PSW 中的 mode 位，x86 为 CPL）区分当前正在执行的是操作系统代码还是用户程序。凡"改全局、毁别人"的指令——关中断、写 CR3、改时钟、停机、I/O 端口读写——都属特权指令，只能在内核态执行；用户程序想做这些事，只能陷入内核代为执行。这是<strong>硬件给 OS 上的一把锁</strong>，没有它，任何进程都能关掉时钟中断从而独占 CPU。</p>
<p><strong>② 原理推导：为什么必须硬件支持</strong>
纯软件方案（把 OS 放进一个进程、靠约定不越界）不成立，因为用户程序可以直接跳到 OS 数据区改写。于是需要一条硬件不变量：<strong>若 CPL &gt; IOPL（即当前特权级低于所需特权级），执行特权指令即触发通用保护异常</strong>。形式化地说，设指令 $i$ 的特权级需求为 $pl(i)$，当前特权级 $CPL$，则</p>
$$
\text{允许执行} \iff CPL \le pl(i)
$$
<p>用户态 $CPL=3$，内核态 $CPL=0$。陷入（trap）是<strong>唯一</strong>合法的 $3\to0$ 通道，且硬件保证陷入时自动切换到内核栈、保存现场、跳转固定入口——用户无法指定跳转目标，因此无法伪造内核入口。</p>
<p><strong>③ 结构定义</strong></p>
<pre class="code"><span>C</span><code><span>struct</span> trapframe {      <span>/* 硬件+OS 共同保存的现场 */</span>
    uint64_t rax, rbx, rcx, rdx, rsi, rdi, rbp, rsp;
    uint64_t r8, r9, r10, r11, r12, r13, r14, r15;
    uint64_t rip, rflags, cs, ss;   <span>/* 返回地址与特权级 */</span>
};
<span>void</span> syscall_entry(<span>void</span>){
    swapgs();                  <span>/* 切换到内核 per-CPU 数据 */</span>
    push_all_regs();
    <span>if</span> (trapframe-&gt;cs &amp; <span>3</span>)     <span>/* 来自用户态才换内核栈 */</span>
        switch_to_kstack();
    do_syscall(trapframe);
}</code></pre>
<p><strong>④ 手算例题：特权指令判定</strong></p>
<div><table>
<thead>
<tr>
<th>序号</th>
<th>指令</th>
<th>用户态 CPL=3</th>
<th>内核态 CPL=0</th>
<th>违规后果</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td><code>add rax, rbx</code></td>
<td>允许</td>
<td>允许</td>
<td>无（非特权）</td>
</tr>
<tr>
<td>2</td>
<td><code>cli</code>（关中断）</td>
<td>触发 #GP 异常</td>
<td>允许</td>
<td>用户可永久霸占 CPU</td>
</tr>
<tr>
<td>3</td>
<td><code>mov cr3, rax</code>（换页表）</td>
<td>触发 #GP</td>
<td>允许</td>
<td>可读取他人内存</td>
</tr>
<tr>
<td>4</td>
<td><code>in al, 0x60</code>（读端口）</td>
<td>触发 #GP（IOPL=0）</td>
<td>允许</td>
<td>可绕过文件系统偷数据</td>
</tr>
<tr>
<td>5</td>
<td><code>int 0x80</code>（陷入）</td>
<td>允许（门描述符 DPL=3）</td>
<td>允许</td>
<td>合法入口</td>
</tr>
<tr>
<td>6</td>
<td><code>hlt</code></td>
<td>触发 #GP</td>
<td>允许</td>
<td>整机停摆</td>
</tr>
</tbody>
</table></div>
<p>设某程序含 1000 条指令，其中 6 条特权指令在用户态误执行，每条引发一次异常处理，异常开销 200 条指令当量，则总代价 $=1000+6\times200=2200$，是正常执行的 2.2 倍——<strong>这说明特权检查不是免费的安全感，而是实打实的陷阱开销</strong>。</p>
<p><strong>⑤<span>易错</span></strong>
1. "访管指令 = 特权指令"是错的。陷入指令（如 <code>int</code>、<code>syscall</code>、<code>svc</code>）<strong>本身是非特权指令</strong>，用户态可正常执行；它是"请求服务"而非"行使特权"。
2. 内核态下并非所有指令都合法，也并非所有内存都可写；内核态只是"能执行特权指令"，仍受页表权限位（如内核代码页只读）约束。
3. 从内核态到用户态靠 <code>iret</code>/<code>sysret</code>，是<strong>降低</strong>特权级，硬件对返回目标同样做检查，防止跳回用户伪造的高权限段。</p>
<p><strong>⑥【跨章】<span>考法</span></strong>
与计组联系：PSW/条件码、段描述符 DPL、门描述符、流水线中特权检查在 ID 段完成。与网络联系：网卡中断在内核态 DMA 完成中断中处理，用户态收包必须经系统调用。选择题常给一串指令问"哪些只能在内核态执行"；综合题常结合"用户程序执行关机指令"问硬件动作序列，踩分点为：①硬件发现 CPL&gt;pl ②产生异常 ③查 IDT ④保存现场 ⑤转内核处理程序 ⑥通常终止该进程。</p>
<h3>1.2 陷入指令与系统调用完整时序</h3>
<p><strong>① 定义与直观解释</strong>
系统调用是"用户程序主动、同步、可控地进入内核"的协议。陷入指令是协议触发器，系统调用号是"菜单编号"，系统调用表是"菜单"，返回值在 <code>rax</code>、<code>errno</code> 中回传。</p>
<p><strong>② 推导：参数传递的四种方式与各自上限</strong></p>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>机制</th>
<th>容量上限</th>
<th>代价</th>
</tr>
</thead>
<tbody>
<tr>
<td>寄存器传递</td>
<td>前 6 个参数放 RDI/RSI/RDX/R10/R8/R9</td>
<td>寄存器个数</td>
<td>最快，Linux x86-64 默认</td>
</tr>
<tr>
<td>参数表指针</td>
<td>一个寄存器指向用户态参数块</td>
<td>受块大小限</td>
<td>需一次额外访存 + 拷贝检查</td>
</tr>
<tr>
<td>栈传递</td>
<td>用户栈压参，内核从用户栈取</td>
<td>受栈大小限</td>
<td>换栈后取参麻烦，需 <code>copy_from_user</code></td>
</tr>
<tr>
<td>专门指令/隐式</td>
<td>如 <code>sysenter</code> 约定固定寄存器</td>
<td>极少</td>
<td>硬件耦合，不可扩展</td>
</tr>
</tbody>
</table></div>
<p>为何内核必须 <code>copy_from_user</code> 而不能直接解引用用户指针？因为用户可传入内核地址，直接读写会越权；拷贝过程还需在页表中打开 SMAP 或临时允许，并捕获缺页。设参数块 4 KB，拷贝带宽 8 GB/s，则单次拷贝约 $4096/8\cdot10^{-9}\approx0.5\ \mu s$，相比之下一次 <code>syscall</code> 陷入本身约 0.1 μs——<strong>大数据量时拷贝开销才是主要矛盾，这正是零拷贝的动机</strong>。</p>
<p><strong>③ 完整时序伪代码</strong></p>
<pre class="code"><span>C</span><code><span>/* 用户态 libc 封装 */</span>
<span>long</span> write(<span>int</span> fd, <span>const</span> <span>void</span> *buf, <span>size_t</span> n){
    <span>long</span> ret;
    asm <span>volatile</span>(<span>"syscall"</span>:<span>"=a"</span>(ret)
        :<span>"a"</span>(SYS_write),<span>"D"</span>(fd),<span>"S"</span>(buf),<span>"d"</span>(n)
        :<span>"rcx"</span>,<span>"r11"</span>,<span>"memory"</span>);
    <span>if</span> (ret &lt; <span>0</span>){ errno = -ret; <span>return</span> -<span>1</span>; }  <span>/* 负值转 errno */</span>
    <span>return</span> ret;
}
<span>/* 内核入口 */</span>
<span>void</span> do_syscall(<span>struct</span> trapframe *tf){
    <span>long</span> no = tf-&gt;rax;
    <span>if</span> (no &lt; <span>0</span> || no &gt;= NR_syscalls){ tf-&gt;rax = -ENOSYS; <span>return</span>; }
    <span>if</span> ( syscall_table[no] == <span>NULL</span> ){ tf-&gt;rax = -ENOSYS; <span>return</span>; }
    tf-&gt;rax = syscall_table[no](tf-&gt;rdi, tf-&gt;rsi, tf-&gt;rdx,
                                tf-&gt;r10, tf-&gt;r8, tf-&gt;r9);
}</code></pre>
<p>时序十步：①用户态准备参数 ②执行 <code>syscall</code>（CPU 存 RIP 到 RCX，加载 IA32_LSTAR 入口，CPL 3→0，换内核栈）③保存通用寄存器 ④按系统调用号查表 ⑤参数合法性校验（指针范围、fd 有效性、长度上限）⑥执行内核函数（可能阻塞，触发调度）⑦结果写入 trapframe 的 rax ⑧恢复寄存器 ⑨<code>sysret</code> 恢复 RIP/RFLAGS，CPL 0→3 ⑩用户态检查返回值、设置 errno。</p>
<p><strong>④ 手算例题：系统调用表与返回</strong></p>
<div><table>
<thead>
<tr>
<th>调用号</th>
<th>表项地址（表基 0x1000，每项 8 B）</th>
<th>函数</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>0x1000</td>
<td>sys_read</td>
</tr>
<tr>
<td>1</td>
<td>0x1008</td>
<td>sys_write</td>
</tr>
<tr>
<td>2</td>
<td>0x1010</td>
<td>sys_open</td>
</tr>
<tr>
<td>5</td>
<td>0x1028</td>
<td>sys_close</td>
</tr>
<tr>
<td>7</td>
<td>0x1038</td>
<td>sys_poll</td>
</tr>
</tbody>
</table></div>
<p><code>write(3, buf, 10)</code>：rax=1 → 表项地址 $0x1000+1\times8=0x1008$ → 取函数指针 → 传参 (3,buf,10) → 假设实际写出 7 字节（管道满），rax=7 返回，不置 errno；若 fd 非法则 rax=−9（-EBADF），libc 置 errno=9 返回 −1。</p>
<p>开销对比表（设一次陷入 0.1 μs，一次普通函数调用 2 ns，库函数 <code>printf</code> 内部含 1 次 write）：</p>
<div><table>
<thead>
<tr>
<th>调用形式</th>
<th>特权级切换</th>
<th>耗时估算</th>
<th>相对倍数</th>
</tr>
</thead>
<tbody>
<tr>
<td>普通过程调用</td>
<td>无</td>
<td>2 ns</td>
<td>1</td>
</tr>
<tr>
<td>库函数 <code>strlen</code></td>
<td>无</td>
<td>~5 ns</td>
<td>2.5</td>
</tr>
<tr>
<td><code>write</code> 系统调用</td>
<td>2 次</td>
<td>100 ns</td>
<td>50</td>
</tr>
<tr>
<td><code>read</code> 读磁盘</td>
<td>2 次 + 磁盘 10 ms</td>
<td>≈10 ms</td>
<td>5×10⁶</td>
</tr>
</tbody>
</table></div>
<p><strong>⑤<span>易错</span></strong>
1. 库函数不等于系统调用：<code>malloc</code> 只在堆不够时 <code>brk/mmap</code>，<code>printf</code> 先写用户态缓冲区，遇换行/满/fflush 才 write。
2. 系统调用是<strong>同步</strong>的：陷入后用户线程停在内核，返回才继续；异步 I/O 是另一套机制。
3. 返回值约定：内核返回负错误码，libc 转换成 −1 + errno，<strong>不可把 rax 原样当返回值</strong>。</p>
<p><strong>⑥【跨章】<span>考法</span></strong>
与计组：<code>syscall</code>/<code>sysret</code> 与 <code>call</code>/<code>ret</code> 的硬件差异（不压栈、改 flags、换栈）；与网络：send 系统调用只是把数据拷贝到 socket 发送缓冲区。综合题给"某程序每输出 1 字符调用一次 write vs 缓冲后一次 write"，要求算陷入次数与总时间，踩分点：写出陷入次数比、写出拷贝量、指出缓冲区刷新条件。</p>
<h3>1.3 中断、异常、系统调用三类辨析</h3>
<p><strong>① 定义与直观解释</strong>
三者都是"打断当前控制流、转内核处理"，区别在<strong>来源</strong>与<strong>同步性</strong>：中断来自 CPU 外部（异步、与当前指令无关），异常来自 CPU 内部执行（同步、由当前指令引起），系统调用是进程<strong>有意</strong>触发的异常（也称陷阱/访管）。</p>
<p><strong>② 完整处理流程对比与推导</strong></p>
<div><table>
<thead>
<tr>
<th>维度</th>
<th>中断（外中断）</th>
<th>异常（内中断）</th>
<th>系统调用</th>
</tr>
</thead>
<tbody>
<tr>
<td>来源</td>
<td>设备/时钟/另一 CPU</td>
<td>当前指令</td>
<td>陷入指令</td>
</tr>
<tr>
<td>同步性</td>
<td>异步</td>
<td>同步</td>
<td>同步</td>
</tr>
<tr>
<td>返回位置</td>
<td>下一条指令</td>
<td>可能重新执行当前指令</td>
<td>下一条指令</td>
</tr>
<tr>
<td>可屏蔽</td>
<td>可屏蔽/非屏蔽</td>
<td>不可屏蔽</td>
<td>不可屏蔽</td>
</tr>
<tr>
<td>典型</td>
<td>时钟、磁盘完成</td>
<td>缺页、除零、越界</td>
<td>read/fork</td>
</tr>
</tbody>
</table></div>
<p>中断全流程（硬件+软件十一步）：①设备置中断请求线 ②CPU 在<strong>每条指令执行末尾</strong>采样中断引脚 ③若 IF=1 且优先级高于当前，响应 ④硬件关中断、保存 PC/PSW（或压栈）⑤按中断号查中断向量表/IDT 得处理程序入口 ⑥切换内核栈、保存通用寄存器 ⑦中断服务程序<strong>开中断</strong>（允许嵌套）⑧执行具体处理（读设备状态、唤醒等待进程）⑨关中断、恢复现场 ⑩<code>iret</code> 恢复 PC/PSW ⑪回到被打断处继续执行。</p>
<p>异常全流程：①指令执行中检测到条件（除零、页不存在、越界）②若该异常是"故障"（fault），保存的 PC 指向<strong>当前指令</strong>；若是"陷阱"（trap），PC 指向下一条；若是"中止"（abort），不保证可恢复 ③查 IDT ④转处理程序 ⑤fault 修正后可重执行当前指令（缺页调入页面后重做访存），trap 直接返回下一条，abort 终止进程。</p>
<p>为什么缺页必须保存"当前指令"？因为访存失败时指令并未完成，重新执行才能拿到数据；而系统调用已经完成"请求"这件事，重执行会重复请求。这就是 fault 与 trap 的本质差别。</p>
<p><strong>③ 结构：中断向量表与中断描述符</strong></p>
<pre class="code"><span>C</span><code><span>struct</span> gate_desc {          <span>/* x86 中断门/陷阱门，8 字节 */</span>
    uint16_t offset_low;
    uint16_t selector;      <span>/* 代码段选择子 */</span>
    uint8_t  ist   : <span>3</span>;
    uint8_t  zero  : <span>5</span>;
    uint8_t  type  : <span>4</span>;     <span>/* 0xE=中断门, 0xF=陷阱门 */</span>
    uint8_t  s     : <span>1</span>;
    uint8_t  dpl   : <span>2</span>;     <span>/* 允许的最低 CPL */</span>
    uint8_t  p     : <span>1</span>;
    uint16_t offset_mid;
    uint32_t offset_high;
    uint32_t reserved;
};
<span>struct</span> gate_desc idt[<span>256</span>];</code></pre>
<p>中断向量表（实模式，4 B/项，仅 CS:IP）与中断描述符表（保护模式，16 B/项，含 DPL、门类型、段选择子）差别在于：<strong>IDT 多了特权检查与段切换信息</strong>，因此用户态 <code>int 0x80</code> 能否进入取决于该门描述符 DPL 是否 ≥3。中断号→向量：向量号 × 4（或 ×16）+ IDTR 基址 = 表项地址。</p>
<p><strong>④ 手算例题</strong></p>
<div><table>
<thead>
<tr>
<th>向量号</th>
<th>来源</th>
<th>类型</th>
<th>保存的 PC</th>
<th>返回后</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>除零</td>
<td>fault</td>
<td>当前 <code>div</code></td>
<td>重执行（仍除零→再陷）</td>
</tr>
<tr>
<td>14</td>
<td>缺页</td>
<td>fault</td>
<td>当前 <code>mov</code></td>
<td>重执行，成功</td>
</tr>
<tr>
<td>32</td>
<td>时钟</td>
<td>中断</td>
<td>下一条</td>
<td>继续</td>
</tr>
<tr>
<td>128</td>
<td>系统调用</td>
<td>trap</td>
<td>下一条</td>
<td>继续</td>
</tr>
<tr>
<td>6</td>
<td>非法指令</td>
<td>fault</td>
<td>当前</td>
<td>通常终止</td>
</tr>
</tbody>
</table></div>
<p>设 IDTR 基址 = 0x8000，求向量 14 的中断门地址：$0x8000+14\times16=0x80E0$。若改为实模式向量表（4 B/项）：$0x0000+14\times4=0x0038$。</p>
<p>中断响应优先级表（某机 4 级，屏蔽字按位表示，1=屏蔽）：</p>
<div><table>
<thead>
<tr>
<th>级别</th>
<th>源</th>
<th>处理中屏蔽字</th>
<th>能打断它的源</th>
</tr>
</thead>
<tbody>
<tr>
<td>1（最高）</td>
<td>掉电</td>
<td>1111</td>
<td>无</td>
</tr>
<tr>
<td>2</td>
<td>磁盘</td>
<td>0111</td>
<td>掉电</td>
</tr>
<tr>
<td>3</td>
<td>时钟</td>
<td>0011</td>
<td>掉电、磁盘</td>
</tr>
<tr>
<td>4</td>
<td>键盘</td>
<td>0001</td>
<td>掉电、磁盘、时钟</td>
</tr>
</tbody>
</table></div>
<p>若正在处理时钟（级 3），磁盘请求到达 → 屏蔽字 0011 中磁盘位为 1 → <strong>被屏蔽</strong>，排队；掉电到达 → 不被屏蔽 → 立即嵌套。</p>
<p><strong>⑤<span>易错</span></strong>
1. 中断在<strong>指令执行结束时</strong>响应，异常在<strong>指令执行中</strong>发生，故长指令（如串操作、<code>rep movs</code>）会拉高中断延迟。
2. <code>iret</code> 恢复 PSW 会同时恢复 IF，所以中断返回后开中断状态回到被打断前，不是无条件开中断。
3. 缺页是异常不是中断，且它可以发生在内核态（如 <code>copy_from_user</code> 触发），此时不能简单 kill 进程，需返回 <code>-EFAULT</code>。
4. 关中断只屏蔽可屏蔽外中断，异常与 NMI 照常发生。</p>
<p><strong>⑥【跨章】<span>考法</span></strong>
与计组：指令周期末尾采样的微操作、异常与中断在流水线中的精确性（精确异常要求按序提交）、向量地址形成。与网络：网卡中断硬中断上半部只做"关中断+排队+唤醒软中断"，耗时长的收包留给软中断/NAPI。选择题问"下列属于内中断的是"；综合题给屏蔽字序列要求画嵌套时间轴，踩分点：写出每次响应判断、写出被屏蔽排队项、写出返回顺序（后嵌套先返回）。</p>
<h3>1.4 程序的装入与链接</h3>
<p><strong>① 定义与直观解释</strong>
从源文件到运行：编译→目标模块→链接→可执行→装入→进程。装入解决"逻辑地址放哪"，链接解决"外部符号怎么连"。</p>
<p><strong>② 三种装入方式的地址推导</strong></p>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>何时定址</th>
<th>硬件需求</th>
<th>能否挪动</th>
</tr>
</thead>
<tbody>
<tr>
<td>绝对装入</td>
<td>编译/汇编时</td>
<td>无</td>
<td>不可</td>
</tr>
<tr>
<td>可重定位装入（静态）</td>
<td>装入时一次改完</td>
<td>无</td>
<td>不可再挪</td>
</tr>
<tr>
<td>动态运行时装入</td>
<td>执行访存时</td>
<td>重定位寄存器 BR</td>
<td>可（换出再换入到别处）</td>
</tr>
</tbody>
</table></div>
<p>重定位公式：物理地址 $PA = BR + LA$，且必须满足 $LA &lt; BL$（界限寄存器），否则地址越界陷阱。设 BR=0x40000，BL=0x10000，指令 <code>mov [0x1234], rax</code> 的 LA=0x1234，则 PA=0x41234；若 LA=0x20000 &gt; BL，触发越界异常。<strong>动态装入的优势不是省一次加法，而是允许进程在内存中搬家且无需修改任何指令</strong>，这是交换技术与分页的前提。</p>
<p><strong>③ 三种链接与装载结构</strong></p>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>时机</th>
<th>特点</th>
</tr>
</thead>
<tbody>
<tr>
<td>静态链接</td>
<td>运行前</td>
<td>整块装入，库改动需重链，浪费空间</td>
</tr>
<tr>
<td>装入时动态链接</td>
<td>装入时边装边链</td>
<td>便于共享库、便于更新</td>
</tr>
<tr>
<td>运行时动态链接</td>
<td>首次调用时才链</td>
<td>启动快、省内存，需 PLT/GOT</td>
</tr>
</tbody>
</table></div>
<pre class="code"><span>C</span><code><span>/* 运行时动态链接的间接跳转示意 */</span>
<span>void</span>* got[] = {<span>0</span>, <span>0</span>, <span>0</span>};        <span>/* 全局偏移表，初值为解析器地址 */</span>
<span>void</span> plt_func2(){               <span>/* 第一次调用 */</span>
    <span>if</span> (got[<span>1</span>] == <span>0</span>) got[<span>1</span>] = dynamic_linker_resolve(<span>"func2"</span>);
    ((<span>void</span>(*)())got[<span>1</span>])();      <span>/* 之后直接跳真实地址 */</span>
}</code></pre>
<p><strong>④ 手算例题：静态重定位与共享</strong></p>
<p>三个目标模块 A(0x0000–0x0FFF)、B(0x0000–0x1FFF)、C(0x0000–0x07FF) 顺序链接，起始物理地址 0x2000：</p>
<div><table>
<thead>
<tr>
<th>模块</th>
<th>链接后逻辑地址区间</th>
<th>装入后物理区间（BR=0x2000）</th>
</tr>
</thead>
<tbody>
<tr>
<td>A</td>
<td>0x0000–0x0FFF</td>
<td>0x2000–0x2FFF</td>
</tr>
<tr>
<td>B</td>
<td>0x1000–0x2FFF</td>
<td>0x3000–0x4FFF</td>
</tr>
<tr>
<td>C</td>
<td>0x3000–0x37FF</td>
<td>0x5000–0x57FF</td>
</tr>
</tbody>
</table></div>
<p>模块 B 中一条访问 B 内部偏移 0x0100 的指令：LA = 0x1000+0x0100 = 0x1100，PA = 0x3100。若改用<strong>动态</strong>装入且进程被换出后换入到 BR=0x8000，硬件自动得到 PA=0x9100，指令一个字节都不用改；静态装入则需要扫描全部代码把 0x3100 改成 0x9100——设代码 20 KB、修改每项 0.1 μs，代价约 2000 次修改，这就是动态装入被采用的原因。</p>
<p><strong>⑤<span>易错</span></strong>
1. "动态运行时装入需要硬件支持"对，"可重定位装入需要硬件支持"错。
2. 静态链接不意味着静态装入，两者正交维度。
3. 动态链接的库代码在多进程间<strong>只读段可共享、数据段各自私有</strong>（写时复制）。</p>
<p><strong>⑥【跨章】<span>考法</span></strong>
与计组：<code>ld</code> 重定位条目、基址/界限寄存器与 MMU。综合题常给模块长度表要求算链接后地址并检查是否越界，踩分点：写出每个模块起点累加式、写出 BR+LA 计算、写明越界判断。</p>
<h3>1.5 程序运行时内存映像与地址空间布局</h3>
<p><strong>① 定义与直观解释</strong>
进程地址空间是一段连续的<strong>逻辑</strong>地址视图，从低到高大致为：只读段（代码、rodata）→ 数据段（已初始化 .data）→ BSS（未初始化，加载时不占文件）→ 堆（向高增长）→ 内存映射区（共享库、mmap 文件）→ 栈（向低增长）→ 内核空间（高地址，用户不可访问）。</p>
<p><strong>② 推导：为什么栈向下、堆向上、中间留空洞</strong></p>
<p>栈与堆相向增长，可共享一片未提交的地址空间，任意一方越界先撞空洞（触发缺页/段错误）而非撞到真实数据，属于<strong>廉价的保护</strong>。设地址空间 4 GB，用户态 3 GB，栈上限固定 128 MB，堆实际用 200 MB，则空洞约 $3\text{GB}-128\text{MB}-200\text{MB}\approx2.67$ GB 仅占页表项而不占物理页——多级页表下空洞<strong>不分配页表</strong>，故几乎零成本，这是多级页表与布局设计的耦合点。</p>
<p>BSS 不在文件中占空间的原因：全零，加载时 <code>calloc</code>/匿名零页映射即可。设 <code>.data</code> 10 KB、<code>.bss</code> 1 MB，则文件只多 10 KB，运行却得到 1 MB+10 KB 的可写数据。</p>
<p><strong>③ 结构定义与验证代码</strong></p>
<pre class="code"><span>C</span><code>#<span>include</span> &lt;stdio.h&gt;
#<span>include</span> &lt;stdlib.h&gt;
<span>int</span> g_init = <span>1</span>;         <span>/* .data */</span>
<span>int</span> g_zero;             <span>/* .bss */</span>
<span>static</span> <span>const</span> <span>int</span> ro = <span>5</span>;<span>/* .rodata */</span>
<span>int</span> main(<span>void</span>){
    <span>int</span> stack_v;
    <span>int</span> *heap = <span>malloc</span>(<span>sizeof</span>(<span>int</span>));
    <span>printf</span>(<span>"code  %p\n"</span>, (<span>void</span>*)main);
    <span>printf</span>(<span>"rodata%p\n"</span>, (<span>void</span>*)&amp;ro);
    <span>printf</span>(<span>"data  %p\n"</span>, (<span>void</span>*)&amp;g_init);
    <span>printf</span>(<span>"bss   %p\n"</span>, (<span>void</span>*)&amp;g_zero);
    <span>printf</span>(<span>"heap  %p\n"</span>, (<span>void</span>*)heap);
    <span>printf</span>(<span>"stack %p\n"</span>, (<span>void</span>*)&amp;stack_v);
    <span>printf</span>(<span>"lib   %p\n"</span>, (<span>void</span>*)<span>printf</span>);
    <span>free</span>(heap); <span>return</span> <span>0</span>;
}</code></pre>
<p><strong>④ 手算例题：布局与页表代价</strong></p>
<p>某 32 位系统，页 4 KB，用户空间 0x00000000–0xBFFFFFFF（3 GB）。</p>
<div><table>
<thead>
<tr>
<th>段</th>
<th>起始</th>
<th>大小</th>
<th>占用页数</th>
</tr>
</thead>
<tbody>
<tr>
<td>代码+rodata</td>
<td>0x08048000</td>
<td>8 KB</td>
<td>2</td>
</tr>
<tr>
<td>data+bss</td>
<td>0x0804A000</td>
<td>1 MB+4 KB</td>
<td>257</td>
</tr>
<tr>
<td>堆</td>
<td>0x08050000 起</td>
<td>200 MB</td>
<td>51200</td>
</tr>
<tr>
<td>mmap/共享库</td>
<td>0xB7000000 附近</td>
<td>40 MB</td>
<td>10240</td>
</tr>
<tr>
<td>栈</td>
<td>0xBFFFFFFF 向下</td>
<td>最多 128 MB</td>
<td>32768</td>
</tr>
</tbody>
</table></div>
<p>总计已用页约 94467，页表项数相同；若每 PTE 4 B，单级页表需覆盖 3 GB/4 KB = 786432 项 ≈ 3 MB 常驻；改用两级页表且只在有数据的区域建二级表，则需 $1\text{（一级）}+\lceil94467/1024\rceil\approx93$ 个二级表，共 $94\times4\text{KB}\approx376$ KB，<strong>省约 8 倍</strong>，且空洞完全不付费。</p>
<p><strong>⑤<span>易错</span></strong>
1. 栈与堆增长方向相反，但都在用户空间；内核空间在高地址，用户态访问必产生段错误/缺页异常。
2. BSS 不占<strong>磁盘文件</strong>空间，但运行时<strong>占</strong>物理内存（零页共享直到写）。
3. <code>malloc</code> 返回的是虚拟地址，未写之前可能尚未分配物理页（<code>mmap</code> 匿名映射 + 延迟分配）。</p>
<p><strong>⑥【跨章】<span>考法</span></strong>
与计组：段式+页式地址形成、Cache 对栈局部性友好。综合题给布局图问"某指针值落在哪段""是否合法访问"，踩分点：写出区间比较、说明内核地址空间不可访问、说明栈溢出会先撞保护页。</p>
<h3>1.6 系统引导链路</h3>
<p><strong>① 定义与直观解释</strong>
开机时内存里什么都没有，引导就是一条"信任链 + 逐级放大"的过程：ROM 中固件 → 读盘首扇区 → 加载更大程序 → 加载内核 → 内核初始化到能调度进程。</p>
<p><strong>② 链路逐步推导</strong></p>
<ol>
<li><strong>上电</strong>：CPU 复位，CS:IP 被硬件固定为 0xFFFF:0xFFF0（实模式 1 MB 顶端），执行 ROM 中的 BIOS/UEFI。</li>
<li><strong>POST</strong>：加电自检，检测内存、键盘、显卡，建立中断向量表与 BIOS 数据区。</li>
<li><strong>找引导设备</strong>：BIOS 按 CMOS 中启动顺序，读第 0 扇区（512 B）到 0x7C00，检查末两字节是否为 <code>0x55AA</code>；UEFI 则读取 GPT，从 EFI 系统分区加载 <code>.efi</code> 应用。</li>
<li><strong>MBR</strong>：含 446 B 引导代码 + 64 B 分区表（4 项×16 B）+ 2 B 签名。MBR 代码自身太小，只能去"活动分区"读其第一扇区（引导记录 VBR）把控制权交出去。</li>
<li><strong>GPT</strong>：保护性 MBR + GPT 头 + 分区项数组（通常 128 项，每项 128 B）+ 备份 GPT 在盘尾；解决 MBR 2 TiB 上限与只有 4 主分区的问题。上限推导：MBR 用 32 位扇区号 × 512 B = $2^{32}\times512 = 2$ TiB；GPT 用 64 位 → $2^{64}\times512 = 8$ ZiB。</li>
<li><strong>bootloader</strong>（GRUB 等）：分阶段，stage1 装 MBR，stage1.5 识别文件系统，stage2 从 <code>/boot</code> 读内核与 initramfs，解析自身配置，切换到保护模式/长模式，构造启动参数。</li>
<li><strong>内核入口</strong>：解压 → <code>start_kernel</code> → 初始化页表、物理内存管理（伙伴系统）、中断（IDT）、调度器、VFS、设备驱动 → 挂载根文件系统 → 启动 1 号进程（init/systemd）。</li>
<li><strong>用户态</strong>：init 读配置启动 getty/登录管理器，系统可用。</li>
</ol>
<p><strong>③ 关键结构</strong></p>
<pre class="code"><span>C</span><code><span>struct</span> mbr {
    uint8_t  boot[<span>446</span>];
    <span>struct</span> { uint8_t flag, chs_s[<span>3</span>], type, chs_e[<span>3</span>];
             uint32_t lba_start, sectors; } part[<span>4</span>];
    uint16_t magic;             <span>/* 必须是 0xAA55（小端存储） */</span>
} __attribute__((packed));

<span>struct</span> gpt_header {
    <span>char</span>     sig[<span>8</span>];            <span>/* "EFI PART" */</span>
    uint32_t revision, header_size;
    uint32_t crc32;
    uint64_t my_lba, alt_lba, first_usable, last_usable;
    uint8_t  disk_guid[<span>16</span>], entries_lba;
    uint32_t n_entries, entry_size, entries_crc32;
} __attribute__((packed));</code></pre>
<p><strong>④ 手算例题</strong></p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>MBR</th>
<th>GPT</th>
</tr>
</thead>
<tbody>
<tr>
<td>寻址位宽</td>
<td>32 位扇区号</td>
<td>64 位</td>
</tr>
<tr>
<td>最大盘</td>
<td>$2^{32}\times512=2$ TiB</td>
<td>$2^{64}\times512=8$ ZiB</td>
</tr>
<tr>
<td>分区数</td>
<td>4 主分区（扩展分区绕开）</td>
<td>128（可扩展）</td>
</tr>
<tr>
<td>冗余</td>
<td>无</td>
<td>盘尾备份 + CRC</td>
</tr>
<tr>
<td>兼容性</td>
<td>全兼容</td>
<td>保护性 MBR 防老工具误判</td>
</tr>
</tbody>
</table></div>
<p>设扇区 512 B，某分区 <code>lba_start=2048, sectors=1024000</code>，则分区起点 $2048\times512=1$ MB（对齐 1 MB），大小 $1024000\times512=524288000$ B ≈ 500 MB，末扇区 = 2048+1024000−1 = 1026047。</p>
<p>引导时间贡献表（设各项为典型量级）：</p>
<div><table>
<thead>
<tr>
<th>阶段</th>
<th>耗时</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>BIOS POST</td>
<td>2 s</td>
<td>可快速启动裁剪</td>
</tr>
<tr>
<td>读 MBR+bootloader</td>
<td>0.3 s</td>
<td>磁盘寻道主导</td>
</tr>
<tr>
<td>内核解压+初始化</td>
<td>0.8 s</td>
<td>CPU 密集</td>
</tr>
<tr>
<td>init 启动服务</td>
<td>3 s</td>
<td>可并行化（systemd）</td>
</tr>
</tbody>
</table></div>
<p><strong>⑤<span>易错</span></strong>
1. MBR 位于<strong>磁盘第一个扇区（LBA0）</strong>，不属于任何分区；VBR 位于分区第一个扇区。
2. <code>0x55AA</code> 是小端写法的 <code>0xAA55</code>，教材两种写法都出现，须说明字节序。
3. 引导程序在实模式起步，寻址仅 1 MB，因此必须分阶段才能装入大内核。
4. UEFI 可直接识别文件系统并加载 EFI 应用，不必依赖 512 B 引导扇区代码。</p>
<p><strong>⑥【跨章】<span>考法</span></strong>
与计组：复位向量、实模式地址形成（段×16+偏移）、模式切换。综合题给分区表十六进制转储问分区起止与是否覆盖，踩分点：小端还原 32 位、乘 512、检查重叠与标志位。</p>
<h3>1.7 操作系统内核结构全对比</h3>
<p><strong>① 定义与直观解释</strong>
内核结构回答"OS 功能放在哪、怎么互相调用"。</p>
<div><table>
<thead>
<tr>
<th>结构</th>
<th>组织方式</th>
<th>优点</th>
<th>缺点</th>
</tr>
</thead>
<tbody>
<tr>
<td>宏内核（单体）</td>
<td>全部功能在内核态，直接函数调用</td>
<td>快（无跨地址空间开销）</td>
<td>耦合高、一处 bug 全崩、难维护</td>
</tr>
<tr>
<td>模块化</td>
<td>单体 + 可加载模块（.ko）</td>
<td>兼顾性能与可扩展</td>
<td>模块间接口仍易腐化</td>
</tr>
<tr>
<td>分层</td>
<td>每层只用下层服务</td>
<td>易验证、易调试</td>
<td>层次划分难、效率低（层层穿越）</td>
</tr>
<tr>
<td>微内核</td>
<td>内核只留中断、IPC、低级调度、时钟；文件/驱动在用户态服务进程</td>
<td>可靠、可裁剪、易移植</td>
<td>IPC 频繁，性能差</td>
</tr>
<tr>
<td>外核（exokernel）</td>
<td>内核只做安全多路复用硬件，库 OS 管抽象</td>
<td>应用可定制、性能接近裸机</td>
<td>编程难、移植差</td>
</tr>
</tbody>
</table></div>
<p><strong>② 推导：微内核为何慢——IPC 次数记账</strong></p>
<p>设一次文件读在宏内核中：用户→内核陷入 1 次，内核内部函数调用（文件→缓存→驱动）3 次，返回 1 次，共 <strong>2 次特权级切换</strong>。微内核中：应用→微内核（1）→ 文件系统服务（2，含上下文切换）→ 磁盘驱动服务（3）→ 返回文件系统（4）→ 返回应用（5+6），共 <strong>6 次特权级切换 + 4 次进程上下文切换</strong>。设陷入 0.1 μs、上下文切换 1 μs，则宏内核约 0.2 μs 开销，微内核约 $6\times0.1+4\times1=4.6$ μs，<strong>约 23 倍</strong>。这说明 L3、QNX 必须把 IPC 优化到极致才有实用价值，也解释了 "微内核性能问题本质是 IPC 次数而非 IPC 单次速度"。</p>
<p><strong>③ 结构示意代码</strong></p>
<pre class="code"><span>C</span><code><span>/* 微内核 IPC：同步消息传递 */</span>
<span>struct</span> msg { <span>long</span> src, dst; <span>int</span> type; <span>char</span> body[<span>64</span>]; };
<span>int</span> msend(<span>long</span> dst, <span>struct</span> msg *m){
    m-&gt;src = cur-&gt;pid;
    <span>struct</span> tcb *t = pid2tcb(dst);
    <span>if</span> (t-&gt;state != RECV_WAITING){ cur-&gt;state = SEND_WAITING; schedule(); }
    <span>memcpy</span>(t-&gt;mbox, m, <span>sizeof</span> *m); t-&gt;state = READY; <span>return</span> <span>0</span>;
}</code></pre>
<p><strong>④ 手算例题：结构选型打分</strong></p>
<p>设权重：性能 0.4、可靠性 0.3、可移植 0.2、开发难度（易用）0.1，各项 1–5 分。</p>
<div><table>
<thead>
<tr>
<th>结构</th>
<th>性能</th>
<th>可靠性</th>
<th>移植</th>
<th>易用</th>
<th>加权分</th>
</tr>
</thead>
<tbody>
<tr>
<td>宏内核</td>
<td>5</td>
<td>2</td>
<td>2</td>
<td>4</td>
<td>$2.0+0.6+0.4+0.4=3.4$</td>
</tr>
<tr>
<td>模块化</td>
<td>5</td>
<td>3</td>
<td>3</td>
<td>4</td>
<td>$2.0+0.9+0.6+0.4=3.9$</td>
</tr>
<tr>
<td>分层</td>
<td>2</td>
<td>4</td>
<td>3</td>
<td>3</td>
<td>$0.8+1.2+0.6+0.3=2.9$</td>
</tr>
<tr>
<td>微内核</td>
<td>2</td>
<td>5</td>
<td>5</td>
<td>3</td>
<td>$0.8+1.5+1.0+0.3=3.6$</td>
</tr>
<tr>
<td>外核</td>
<td>5</td>
<td>3</td>
<td>1</td>
<td>1</td>
<td>$2.0+0.9+0.2+0.1=3.2$</td>
</tr>
</tbody>
</table></div>
<p>结论：通用桌面/服务器取模块化单体，高可靠嵌入式取微内核——<strong>结构选择取决于权重，不存在绝对最优</strong>。</p>
<p><strong>⑤<span>易错</span></strong>
1. 微内核"内核小"指的是<strong>功能少</strong>，不是代码行数一定少；驱动以用户进程运行仍占内存。
2. 分层系统的"层"是单向依赖，同层互调会破坏可验证性。
3. 外核不是"没有内核"，它仍要安全地多路复用硬件（时间片 + 内存配额）。</p>
<p><strong>⑥<span>考法</span></strong>
选择题给特征反推结构（"驱动运行在用户态、崩溃可重启"→微内核）。综合题常要求量化对比 IPC 次数，踩分点：逐条列出跨边界次数、区分特权切换与上下文切换、给出倍数。</p>
<h3>1.8 两类 VMM 与特权级陷入</h3>
<p><strong>① 定义与直观解释</strong>
VMM（Hypervisor）要让客户 OS 以为自己独占机器。难点：客户 OS 内核跑在<strong>非根/低特权级</strong>，它执行的特权指令不会真的生效，必须被 VMM 截获并模拟。</p>
<p><strong>② 推导：特权级压缩与陷入-模拟</strong></p>
<div><table>
<thead>
<tr>
<th>类型</th>
<th>结构</th>
<th>客户 OS 运行在</th>
<th>陷入方式</th>
</tr>
</thead>
<tbody>
<tr>
<td>Type-I</td>
<td>裸机型（ESXi、Xen）</td>
<td>非根模式 ring0</td>
<td>硬件虚拟化（VMX/SVM）自动陷入</td>
</tr>
<tr>
<td>Type-II</td>
<td>宿主型（VMware Workstation、QVME）</td>
<td>宿主用户态 ring3</td>
<td>二进制翻译 / 特权指令陷阱</td>
</tr>
</tbody>
</table></div>
<p>x86 的经典漏洞：部分敏感指令（如 <code>popf</code> 改 IF、读段寄存器）在非特权级下<strong>不产生异常</strong>，只是静默失败 → 违反"敏感指令必为特权指令"的可虚拟化要求。解决方案：①二进制翻译（扫描并替换这类指令）②硬件辅助（VMX 引入 root/non-root，客户 ring0 在 non-root 执行敏感指令自动 VM-exit）。</p>
<p>陷入-模拟三步：客户执行敏感指令 → VM-exit（保存客户状态到 VMCS，载入 host 状态）→ VMM 读退出原因、模拟语义、VM-entry 回到客户下一条指令。VM-exit 代价约数千 cycles，远贵于系统调用，因此 VMM 要尽量减少退出（如影子页表 → EPT/NPT 硬件页表减少缺页退出）。</p>
<p><strong>③ 结构定义</strong></p>
<pre class="code"><span>C</span><code><span>struct</span> vmcs {           <span>/* 概念化：客户/宿主状态 + 控制域 */</span>
    <span>struct</span> { uint64_t rip, rsp, cr3, cr0, cr4; } guest;
    <span>struct</span> { uint64_t rip, rsp, cr3; } host;
    uint32_t pin_ctls, proc_ctls, exit_ctls, entry_ctls;
    uint64_t eptp;                   <span>/* 扩展页表指针 */</span>
};
<span>void</span> vmm_loop(<span>struct</span> vcpu *v){
    <span>while</span> (<span>1</span>){
        vmresume(v);                 <span>/* 进入客户，直到发生 VM-exit */</span>
        <span>switch</span> (vmcs_read(EXIT_REASON)){
        <span>case</span> EXIT_CPUID: emulate_cpuid(v); <span>break</span>;
        <span>case</span> EXIT_EPT_VIOLATION: handle_ept_fault(v); <span>break</span>;
        <span>case</span> EXIT_IO: emulate_io(v); <span>break</span>;
        <span>default</span>: panic();
        }
        v-&gt;guest.rip += vmcs_read(EXIT_INSTR_LEN);
    }
}</code></pre>
<p><strong>④ 手算例题：缺页在虚拟化中的路径</strong></p>
<p>客户进程访问客户虚拟地址 GVA，页 4 KB，四级客户页表 + 四级 EPT：</p>
<div><table>
<thead>
<tr>
<th>情形</th>
<th>将发生的事件</th>
<th>退出次数</th>
</tr>
</thead>
<tbody>
<tr>
<td>客户页表项 P=0</td>
<td>客户缺页 → VMM 注入客户 #PF，客户自己处理</td>
<td>1 次 VM-exit</td>
</tr>
<tr>
<td>客户页表项存在，EPT 项不存在</td>
<td>EPT violation → VMM 分配宿主页、填 EPT</td>
<td>1 次 VM-exit</td>
</tr>
<tr>
<td>均存在，数据在内存</td>
<td>硬件两次遍历（GVA→GPA→HPA），无退出</td>
<td>0 次</td>
</tr>
</tbody>
</table></div>
<p>设客户页表命中、TLB 全失效，则一次访存需 $4\ (\text{客户遍历})+4\ (\text{EPT 遍历})=8$ 次 EPT 页表级访问，加上最终数据访问与 EPT 遍历本身每项 4 次……取简化模型：客户 4 级 × 每级需 1 次 GPA→HPA 转换（各 4 次）= 16 + 客户 4 + 数据 4 + 数据转换 4 ≈ 24 次访存；而 TLB（VPID 标记）命中时仅需 1 次。<strong>这解释了为什么虚拟化要引入大页（2 MB/1 GB）——把 4 级压缩成 2–3 级，访存次数近乎减半</strong>。</p>
<p><strong>⑤<span>易错</span></strong>
1. Type-I/II 的区别是 <strong>VMM 是否直接运行在硬件上</strong>，不是"有没有宿主 OS 界面"。
2. 客户 OS 的"内核态"是逻辑概念，实际 CPU 特权级低于 VMM。
3. 硬件辅助虚拟化并不消除陷入，只是把"不陷的敏感指令"变成"必陷"，同时提供 EPT 减少退出频率。</p>
<p><strong>⑥【跨章】<span>考法</span></strong>
与计组：特权级、TLB 标记、页表遍历硬件。综合题给"某敏感指令在无硬件辅助下静默失败"问后果，踩分点：指出可虚拟化条件被破坏、给出二进制翻译/硬件辅助两条解决路线、说明 VM-exit 开销来源。</p>
<h3>1.9 容器、命名空间与 cgroup<span>补充</span></h3>
<p><strong>① 定义与直观解释</strong>
容器 = <strong>隔离的视图</strong>（namespace）+ <strong>受限的资源</strong>（cgroup）+ <strong>受限的权限</strong>（capabilities/seccomp）+ 独立文件系统（chroot/pivot_root）。它不虚拟化硬件，所有容器共享宿主内核，因此"启动容器"本质就是 <code>clone</code> 出带特殊标志的进程，没有内核引导过程。</p>
<p><strong>② 推导：为什么容器比 VM 轻</strong></p>
<p>VM 需要：分配内存 → 引导内核（POST/内核初始化）→ 启动用户态，秒级且每 guest 一份内核与页表。容器需要：<code>clone(CLONE_NEWPID|CLONE_NEWNS|...)</code> → 挂载 rootfs → 设置 cgroup → <code>exec</code>，毫秒级。资源开销推导：设 100 个实例，VM 每个内核常驻 256 MB → 25.6 GB；容器共享内核，每个仅多出页表与 namespace 结构约 5 MB → 0.5 GB，<strong>约 50 倍差距</strong>。</p>
<p>隔离原理：同一个 <code>fork</code> 出来的进程，其 <code>task_struct</code> 中的 <code>nsproxy</code> 指向不同 namespace 对象，内核在返回 PID、查 <code>/proc</code>、解析挂载点时按当前 namespace 过滤，于是"看到"的 PID 1 各自不同。资源限制原理：cgroup 把进程挂在层级树节点上，账本（cpuacct、memory.usage_in_bytes）在每次调度 tick 与每次分配页时更新，超限触发 OOM killer 或限流。</p>
<p><strong>③ 伪代码</strong></p>
<pre class="code"><span>C</span><code><span>int</span> child(<span>void</span> *arg){
    mount(<span>"proc"</span>, <span>"/proc"</span>, <span>"proc"</span>, <span>0</span>, <span>NULL</span>);   <span>/* 新 PID ns 需重挂 */</span>
    sethostname(<span>"ctr"</span>, <span>3</span>);
    execl(<span>"/bin/sh"</span>, <span>"sh"</span>, (<span>char</span>*)<span>NULL</span>);
}
<span>int</span> run_container(<span>void</span>){
    <span>void</span> *stk = mmap(<span>NULL</span>, <span>1</span>&lt;&lt;<span>20</span>, PROT_READ|PROT_WRITE,
                     MAP_PRIVATE|MAP_ANONYMOUS|MAP_STACK, -<span>1</span>, <span>0</span>);
    pid_t p = clone(child, stk + (<span>1</span>&lt;&lt;<span>20</span>),
        SIGCHLD | CLONE_NEWPID | CLONE_NEWNS | CLONE_NEWNET |
        CLONE_NEWUTS | CLONE_NEWIPC | CLONE_NEWUSER, <span>NULL</span>);
    write_cgroup(<span>"memory.max"</span>, p, <span>"536870912"</span>);  <span>/* 512 MB 上限 */</span>
    <span>return</span> p;
}</code></pre>
<p><strong>④ 手算例题：cgroup 限额与 CPU 份额</strong></p>
<div><table>
<thead>
<tr>
<th>配置项</th>
<th>值</th>
<th>含义</th>
</tr>
</thead>
<tbody>
<tr>
<td>cpu.cfs_period_us</td>
<td>100000</td>
<td>周期 100 ms</td>
</tr>
<tr>
<td>cpu.cfs_quota_us</td>
<td>25000</td>
<td>每周期最多 25 ms</td>
</tr>
<tr>
<td>cpu.shares</td>
<td>512</td>
<td>相对权重</td>
</tr>
</tbody>
</table></div>
<p>推导：该容器最多用 $25/100=25\%$ 一个 CPU；若机器 8 核，相当于上限 2 核。两个容器 shares 分别为 512 与 1536、竞争同一核且都不超配额时，份额比 1:3 → 分别得 25% 与 75%。内存：limit 512 MB，RSS 已达 500 MB，进程再 <code>malloc</code> 40 MB → 分配 10 个 4 KB 页后触顶 → cgroup OOM → 该 cgroup 内进程被杀（可能不是申请者本身，而是 score 最高者）。</p>
<p><strong>⑤<span>易错</span></strong>
1. 容器<strong>不是</strong>更轻量的虚拟机：它共享内核，容器内的 root 与宿主 root 是同一个 uid（除非 user namespace 映射），内核漏洞可越狱。
2. <code>CLONE_NEWPID</code> 只影响<strong>子进程</strong>的 PID 视图，调用 <code>clone</code> 者自己仍在父 namespace。
3. cgroup v1 与 v2 接口不同（<code>memory.limit_in_bytes</code> vs <code>memory.max</code>），答题按题干口径。</p>
<p><strong>⑥【跨章】<span>考法</span></strong>
与网络：veth pair + bridge 把容器网卡接入宿主协议栈，本质是 net namespace 隔离 + 转发。综合题给 cgroup 参数问 CPU 上限与超限时行为，踩分点：算出百分比、说明超配额是被<strong>限流（throttle）</strong>而非被杀、内存超限才是 OOM。</p>
<h3>1.10 系统调用、库函数、过程调用的性能对比</h3>
<p><strong>① 定义与直观解释</strong>
三者开销层级完全不同：过程调用只改 PC/栈；库函数可能只是过程调用，也可能内部封装系统调用；系统调用要跨特权级、换栈、查表、拷贝参数。</p>
<p><strong>② 开销量化推导</strong></p>
<p>设：一次 <code>call/ret</code> = 2 ns；一次陷入+返回 = 100 ns（含查表与寄存器保存约 20 次操作）；一次上下文切换 = 1 μs；一次磁盘 I/O = 10 ms。</p>
<div><table>
<thead>
<tr>
<th>操作</th>
<th>组成</th>
<th>耗时</th>
<th>相对过程调用</th>
</tr>
</thead>
<tbody>
<tr>
<td>过程调用</td>
<td>1×call/ret</td>
<td>2 ns</td>
<td>1</td>
</tr>
<tr>
<td><code>getpid()</code>（库封装）</td>
<td>1 次系统调用</td>
<td>100 ns</td>
<td>50</td>
</tr>
<tr>
<td><code>printf("a\n")</code></td>
<td>缓冲写 + 1 次 write</td>
<td>≈100 ns</td>
<td>50</td>
</tr>
<tr>
<td><code>printf</code> 输出 1000 字符无换行</td>
<td>用户态格式化 + 末次 flush</td>
<td>≈1000×2+100 ns</td>
<td>~1050</td>
</tr>
<tr>
<td><code>read</code> 命中页缓存</td>
<td>系统调用 + 拷贝 4 KB</td>
<td>100+500 = 600 ns</td>
<td>300</td>
</tr>
<tr>
<td><code>read</code> 未命中磁盘</td>
<td>600 ns + 10 ms</td>
<td>≈10 ms</td>
<td>5×10⁶</td>
</tr>
</tbody>
</table></div>
<p><strong>用 1 次写 1000 字节替代 1000 次写 1 字节</strong>：前者 $100+1000\times2$（拷贝）≈ 2.1 μs；后者 $1000\times100=100$ μs，<strong>约 47 倍差距</strong>，这就是缓冲 I/O 的全部理由。</p>
<p><strong>③ 优化路径代码（缓存/批量）</strong></p>
<pre class="code"><span>C</span><code><span>/* 差：每行一次系统调用 */</span>
<span>for</span> (<span>int</span> i=<span>0</span>;i&lt;N;i++) write(<span>1</span>, buf[i], len[i]);
<span>/* 好：用户态合并到 4 KB 缓冲 */</span>
<span>char</span> ub[<span>4096</span>]; <span>int</span> n=<span>0</span>;
<span>for</span> (<span>int</span> i=<span>0</span>;i&lt;N;i++){
    <span>if</span> (n + len[i] &gt; <span>sizeof</span> ub){ write(<span>1</span>, ub, n); n=<span>0</span>; }
    <span>memcpy</span>(ub+n, buf[i], len[i]); n += len[i];
}
<span>if</span> (n) write(<span>1</span>, ub, n);</code></pre>
<p><strong>④ 手算例题：陷入次数统计</strong></p>
<p>程序 A：循环 10000 次，每次 <code>write(stdout, "x", 1)</code>；程序 B：用 4096 B 缓冲。</p>
<div><table>
<thead>
<tr>
<th>程序</th>
<th>系统调用次数</th>
<th>陷入总时间</th>
<th>拷贝总量</th>
</tr>
</thead>
<tbody>
<tr>
<td>A</td>
<td>10000</td>
<td>10000×100 ns = 1 ms</td>
<td>10000 B</td>
</tr>
<tr>
<td>B</td>
<td>$\lceil10000/4096\rceil=3$</td>
<td>300 ns</td>
<td>10000 B</td>
</tr>
</tbody>
</table></div>
<p>A/B 陷入时间比 ≈ 3333。若终端是慢设备（每行再耗 50 μs 输出），A 还要加 10000×50 μs = 0.5 s，B 只 3 次 = 150 μs，<strong>总差距约 3000 倍以上</strong>。</p>
<p><strong>⑤<span>易错</span></strong>
1. "库函数一定比系统调用快"不严谨：<code>printf</code> 遇到 stderr（无缓冲）时每次都陷入；而 <code>write</code> 一次写大块摊薄后每字节开销可低于频繁 <code>printf</code>。
2. 减少系统调用次数的手段是<strong>缓冲与批量</strong>（<code>readv/writev</code>、<code>sendfile</code>），不是"改用更快的陷入指令"。
3. <code>vfork</code>/<code>clone</code> 与 <code>fork</code> 的差异也会影响开销，但那是进程创建成本，别与调用开销混淆。</p>
<p><strong>⑥【跨章】<span>考法</span></strong>
与网络：<code>send</code> 两次（头部+数据）可用 <code>writev</code> 合成一次，减少陷入。综合题给出每字符/每块输出耗时，要求算总时间与优化倍数，踩分点：写出陷入次数公式 $\lceil N/B \rceil$、区分陷入时间与数据拷贝时间、给出倍数结论。</p>
</section><section><h2><span>▾</span>二、进程与线程</h2>
<h3>2.1 PCB 全字段与进程上下文</h3>
<p><strong>① 定义与直观解释</strong>
PCB 是进程存在的唯一标志（"进程 = 程序段 + 数据段 + PCB"），内核用它在进程不运行时保存一切必要信息，以便将来精确恢复。</p>
<p><strong>② PCB 字段全表与分类依据</strong></p>
<div><table>
<thead>
<tr>
<th>类别</th>
<th>字段</th>
<th>为何必要</th>
</tr>
</thead>
<tbody>
<tr>
<td>标识</td>
<td>PID、PPID、UID/GID、pgid/sid</td>
<td>权限检查、信号分发、作业控制</td>
</tr>
<tr>
<td>处理机状态</td>
<td>通用寄存器、PC、SP、PSW、浮点/SIMD 状态、段寄存器</td>
<td>恢复后指令级连续</td>
</tr>
<tr>
<td>调度</td>
<td>状态、优先级（静态/动态）、时间片剩余、调度策略、vruntime</td>
<td>选择下一个运行者</td>
</tr>
<tr>
<td>内存</td>
<td>页表基址 CR3、段表、界限、栈/堆边界、mmap 链</td>
<td>地址空间隔离</td>
</tr>
<tr>
<td>文件</td>
<td>fd 表指针、cwd、umask、文件锁</td>
<td>资源复用与恢复</td>
</tr>
<tr>
<td>信号</td>
<td>pending 位图、blocked 掩码、处理程序表、altstack</td>
<td>异步事件投递</td>
</tr>
<tr>
<td>记账</td>
<td>创建时间、用户/内核 CPU 时间、缺页次数、退出码</td>
<td>统计与 <code>wait</code></td>
</tr>
<tr>
<td>链接</td>
<td>父子/兄弟指针、就绪队列节点、等待队列节点</td>
<td>$O(1)$ 队列操作</td>
</tr>
</tbody>
</table></div>
<p>上下文 = 用户级上下文（寄存器、栈）+ 系统级上下文（内核栈、trapframe、PCB 中内核态部分）+ 存储上下文（页表、地址空间）。<strong>为什么不用"把寄存器压进进程自己的栈"来保存上下文？</strong> 因为内核栈每进程一份且在内核态使用，用户栈可能已被破坏或跨段；压内核栈保证安全且 <code>switch_to</code> 只需切换 SP 和 CR3。</p>
<p><strong>③ 上下文切换核心代码</strong></p>
<pre class="code"><span>C</span><code><span>/* 简化：从 cur 切到 nxt */</span>
<span>void</span> context_switch(<span>struct</span> pcb *cur, <span>struct</span> pcb *nxt){
    <span>if</span> (cur-&gt;mm != nxt-&gt;mm)             <span>/* 不同地址空间才换页表 */</span>
        write_cr3(nxt-&gt;mm-&gt;pgd);
    switch_regs(&amp;cur-&gt;ksp, &amp;nxt-&gt;ksp);  <span>/* 保存 callee-saved、切内核栈 */</span>
    cur = nxt;                          <span>/* 此时已在 nxt 的内核栈上 */</span>
}
<span>/* switch_regs 汇编语义：push rbp/rbx/r12..r15；保存 rsp 到 *old；
   从 *new 载入 rsp；pop 对应寄存器；ret 回到 nxt 上次断点 */</span></code></pre>
<p><strong>④ 手算例题：切换开销与吞吐</strong></p>
<p>设：保存/恢复 20 个寄存器各 5 ns，CR3 切换使 TLB 全失效，随后 100 次访存各多花 10 ns（TLB 未命中惩罚），调度算法本身 200 ns。</p>
<div><table>
<thead>
<tr>
<th>情形</th>
<th>计算</th>
<th>一次切换成本</th>
</tr>
</thead>
<tbody>
<tr>
<td>同进程线程切换（不换 CR3）</td>
<td>$20\times5\times2/2$ ≈ 200 ns + 200 ns</td>
<td>≈ 0.4 μs</td>
</tr>
<tr>
<td>跨进程切换（换 CR3）</td>
<td>200 + 200 + $100\times10$ ns</td>
<td>≈ 1.4 μs</td>
</tr>
</tbody>
</table></div>
<p>若时间片 10 ms，切换 1.4 μs，则切换占比 $1.4\mu s/(10\text{ms}+1.4\mu s)\approx0.014\%$；若时间片缩到 10 μs，占比变为 $1.4/(10+1.4)\approx12.3\%$。<strong>结论：时间片不能无限小，切换开销决定下限</strong>；这也解释了线程（不换地址空间）为何比进程切换快。</p>
<p><strong>⑤<span>易错</span></strong>
1. PCB 是进程存在的唯一标志，线程也有 TCB，但同进程线程共享地址空间故不换 CR3。
2. 上下文切换<strong>一定</strong>发生在内核态；模式切换（陷入/返回）不一定引起上下文切换。
3. 浮点/SIMD 寄存器常被"惰性保存"（首次使用才恢复），所以上下文大小与切换成本并非固定常数。</p>
<p><strong>⑥【跨章】<span>考法</span></strong>
与计组：寄存器文件、流水线冲刷、TLB（ASID/PCID 可避免全失效）。综合题给寄存器数与访存惩罚算切换成本，踩分点：区分"必付成本"和"TLB/Cache 冷启动成本"、写出占比公式。</p>
<h3>2.2 三状态、五状态、七状态模型与全部转换</h3>
<p><strong>① 定义与直观解释</strong>
状态模型是"进程此刻在等什么"的分类：等 CPU（就绪）、占 CPU（运行）、等事件（阻塞/等待）。三态是最简，五态加上创建/终止，七态再加上挂起（外存）两态。</p>
<p><strong>② 全部合法转换与非法转换证明</strong></p>
<p>五态转换表（✓ 合法）：</p>
<div><table>
<thead>
<tr>
<th>从\到</th>
<th>创建</th>
<th>就绪</th>
<th>运行</th>
<th>阻塞</th>
<th>终止</th>
</tr>
</thead>
<tbody>
<tr>
<td>创建</td>
<td>—</td>
<td>✓ 接纳</td>
<td>✗</td>
<td>✗</td>
<td>✗</td>
</tr>
<tr>
<td>就绪</td>
<td>✗</td>
<td>—</td>
<td>✓ 调度</td>
<td>✗</td>
<td>✓（被杀/父撤销）</td>
</tr>
<tr>
<td>运行</td>
<td>✗</td>
<td>✓ 时间片到/被抢占</td>
<td>—</td>
<td>✓ 请求 I/O 或等事件</td>
<td>✓ 正常结束/异常</td>
</tr>
<tr>
<td>阻塞</td>
<td>✗</td>
<td>✓ I/O 完成/事件到</td>
<td>✗</td>
<td>—</td>
<td>✓（被父撤销）</td>
</tr>
<tr>
<td>终止</td>
<td>✗</td>
<td>✗</td>
<td>✗</td>
<td>✗</td>
<td>—</td>
</tr>
</tbody>
</table></div>
<p>两个 ✗ 是考点核心：
- <strong>阻塞→运行非法</strong>：进程被唤醒后必须与其它就绪进程竞争 CPU，若直接运行会破坏调度公平性与抢占语义。
- <strong>就绪→阻塞非法</strong>：就绪态进程并未执行，不可能主动请求 I/O；要阻塞必须先运行。</p>
<p>七态加入"就绪挂起""阻塞挂起"，新增合法边：阻塞→阻塞挂起（换出，内存紧）、阻塞挂起→就绪挂起（事件完成）、就绪挂起→就绪（换入）、就绪→就绪挂起（换出）、运行→就绪挂起（时间片到且需换出）、创建→就绪挂起（直接在外存创建）。非法边：就绪挂起→阻塞（未运行不能请求）、阻塞挂起→运行（须先换入再调度）、就绪挂起→阻塞挂起（无事件发生）。</p>
<p><strong>③ 状态机代码</strong></p>
<pre class="code"><span>C</span><code><span>typedef</span> <span>enum</span> {CREATED,READY,RUNNING,BLOCKED,EXITED,
              READY_SUSP,BLOCKED_SUSP} pstate;
<span>const</span> <span>int</span> legal[<span>7</span>][<span>7</span>] = {   <span>/* 1 表示合法 */</span>
<span>/*            CRE RDY RUN BLK EXT RYS BLS */</span>
<span>/*CREATED*/</span> { <span>0</span>,  <span>1</span>,  <span>0</span>,  <span>0</span>,  <span>0</span>,  <span>1</span>,  <span>0</span> },
<span>/*READY  */</span> { <span>0</span>,  <span>0</span>,  <span>1</span>,  <span>0</span>,  <span>1</span>,  <span>1</span>,  <span>0</span> },
<span>/*RUNNING*/</span> { <span>0</span>,  <span>1</span>,  <span>0</span>,  <span>1</span>,  <span>1</span>,  <span>1</span>,  <span>0</span> }, <span>/* RUN-&gt;RYS 需换出 */</span>
<span>/*BLOCKED*/</span> { <span>0</span>,  <span>0</span>,  <span>0</span>,  <span>0</span>,  <span>1</span>,  <span>0</span>,  <span>1</span> },
<span>/*EXITED */</span> { <span>0</span>,  <span>0</span>,  <span>0</span>,  <span>0</span>,  <span>0</span>,  <span>0</span>,  <span>0</span> },
<span>/*R_SUSP */</span> { <span>0</span>,  <span>1</span>,  <span>0</span>,  <span>0</span>,  <span>0</span>,  <span>0</span>,  <span>0</span> },
<span>/*B_SUSP */</span> { <span>0</span>,  <span>0</span>,  <span>0</span>,  <span>0</span>,  <span>1</span>,  <span>1</span>,  <span>0</span> },
};
<span>int</span> trans(<span>struct</span> pcb *p, pstate to){
    <span>if</span> (!legal[p-&gt;state][to]) <span>return</span> -<span>1</span>;   <span>/* 非法转换，内核 BUG */</span>
    <span>if</span> (p-&gt;state == RUNNING &amp;&amp; to != RUNNING) p-&gt;kernel_time += now()-p-&gt;t0;
    <span>if</span> (to == READY || to == READY_SUSP) enqueue(&amp;rq[to==READY_SUSP], p);
    p-&gt;state = to; <span>return</span> <span>0</span>;
}</code></pre>
<p><strong>④ 手算例题：轨迹推演</strong></p>
<p>系统只有 1 个 CPU，进程 A、B，时间片 5 ms：</p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>事件</th>
<th>A 状态</th>
<th>B 状态</th>
<th>就绪队列</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>A 被接纳</td>
<td>就绪</td>
<td>创建</td>
<td>[A]</td>
</tr>
<tr>
<td>0</td>
<td>调度 A</td>
<td>运行</td>
<td>就绪（接纳）</td>
<td>[]</td>
</tr>
<tr>
<td>2</td>
<td>A 请求磁盘</td>
<td>阻塞</td>
<td>运行</td>
<td>[]</td>
</tr>
<tr>
<td>4</td>
<td>B 时间片未到继续</td>
<td>阻塞</td>
<td>运行</td>
<td>[]</td>
</tr>
<tr>
<td>6</td>
<td>磁盘完成，A 唤醒</td>
<td>就绪</td>
<td>运行</td>
<td>[A]</td>
</tr>
<tr>
<td>9</td>
<td>B 时间片到（运行 5 ms）</td>
<td>就绪</td>
<td>就绪</td>
<td>[A,B]</td>
</tr>
<tr>
<td>9</td>
<td>调度 A</td>
<td>运行</td>
<td>就绪</td>
<td>[B]</td>
</tr>
<tr>
<td>10</td>
<td>内存不足，B 换出</td>
<td>运行</td>
<td>就绪挂起</td>
<td>[]</td>
</tr>
</tbody>
</table></div>
<p>若某考生在时刻 2 写"A：运行→就绪"，属于把 I/O 请求当成时间片到，是典型错误；若写时刻 6 "A：阻塞→运行"，属于非法转换。</p>
<p><strong>⑤<span>易错</span></strong>
1. 唤醒只到就绪，不直接到运行（见上表）。
2. 挂起是<strong>换到外存</strong>，进程仍存在；阻塞是在内存等事件，二者正交，故有四个"挂起×阻塞"组合中的两个合法态。
3. "创建态"进程 PCB 已建立但尚未被接纳（内存不足时常停在就绪挂起）。</p>
<p><strong>⑥<span>考法</span></strong>
选择题给转换图问哪条边非法；综合题给事件序列要求填状态表，踩分点：每次状态变化写明触发事件、队列变化、是否发生调度。</p>
<h3>2.3 fork / exec / wait 语义与写时复制</h3>
<p><strong>① 定义与直观解释</strong>
<code>fork</code> 复制一个几乎相同的进程（一次调用，两次返回）；<code>exec</code> 用新程序覆盖当前地址空间（调用成功则不返回）；<code>wait</code> 让父进程回收子进程并取退出码。三者组合出 shell 的全部进程操作。</p>
<p><strong>② 写时复制（COW）完整流程与正确性</strong></p>
<p>朴素 <code>fork</code> 要复制整个地址空间（设 1 GB， memcpy 带宽 8 GB/s → 125 ms），而多数 <code>fork</code> 后立刻 <code>exec</code>，复制的内容全部作废。COW 的做法：父子<strong>共享</strong>物理页，把双方页表项都置为<strong>只读</strong>并标记 COW 位；任一进程写该页 → 只读违例缺页 → 内核判断 COW 位 → 分配新页、复制内容、改写该 PTE 为可写指向新页、回到写指令重执行。正确性依据：在写发生前父子语义完全等价（都读到相同值），写之后两者必须分离，而写是唯一能让两者观察到差异的操作，因此"延迟到首次写"不改变可观察行为。</p>
<p>页引用计数是关键：每共享页 <code>ref</code> 计 2；写时若 <code>ref==1</code> 说明已是独占，直接改可写（无需复制）；进程退出时 <code>ref--</code>，归零才回收。</p>
<p><strong>③ 完整伪代码</strong></p>
<pre class="code"><span>C</span><code>pid_t do_fork(<span>struct</span> trapframe *tf){
    <span>struct</span> pcb *p = alloc_pcb();
    p-&gt;mm = dup_mm(cur-&gt;mm);          <span>/* 只复制页表，共享物理页 */</span>
    <span>for</span> each vma in cur-&gt;mm-&gt;vma:
        <span>for</span> each pte in vma:
            <span>if</span> (pte_write(pte) &amp;&amp; !pte_special(pte)){
                pte_wrprotect(cur_pte); pte_mkcow(cur_pte);
                pte_wrprotect(p-&gt;pte);  pte_mkcow(p-&gt;pte);
                page_ref(pte_page)++;   <span>/* ref: 1 -&gt; 2 */</span>
            }
    <span>memcpy</span>(p-&gt;kstack, cur-&gt;kstack, KSIZE);   <span>/* 内核栈须真复制 */</span>
    p-&gt;tf = *tf;  p-&gt;tf-&gt;rax = <span>0</span>;            <span>/* 子进程返回 0 */</span>
    tf-&gt;rax = p-&gt;pid;                        <span>/* 父进程返回 pid */</span>
    p-&gt;state = READY; enqueue(&amp;rq, p);
    <span>return</span> p-&gt;pid;
}
<span>int</span> cow_fault(<span>struct</span> mm *mm, uint64 va){
    pte_t *pte = walk(mm-&gt;pgd, va);
    <span>struct</span> page *pg = pte_page(*pte);
    <span>if</span> (!pte_cow(*pte)) <span>return</span> -EFAULT;
    <span>if</span> (page_ref(pg) == <span>1</span>){ pte_mkwrite(*pte); pte_clrcow(*pte); <span>return</span> <span>0</span>; }
    <span>struct</span> page *np = alloc_page();
    <span>memcpy</span>(page_va(np), page_va(pg), PGSIZE);
    page_ref(pg)--;
    pte_set(*pte, np, PTE_W);                <span>/* 指向新页，可写 */</span>
    <span>return</span> <span>0</span>;                                <span>/* 返回后重执行写指令 */</span>
}
pid_t do_waitpid(pid_t pid, <span>int</span> *status, <span>int</span> opts){
    <span>for</span> (;;){
        <span>struct</span> pcb *c = find_child(cur, pid);
        <span>if</span> (!c) <span>return</span> -ECHILD;
        <span>if</span> (c-&gt;state == EXITED){
            <span>if</span> (status) *status = c-&gt;exit_code;
            cur-&gt;utime += c-&gt;utime; cur-&gt;stime += c-&gt;stime;
            release_pcb(c);                  <span>/* 真正释放 PCB */</span>
            <span>return</span> c-&gt;pid;
        }
        <span>if</span> (opts &amp; WNOHANG) <span>return</span> <span>0</span>;
        sleep_on(&amp;cur-&gt;waitq);               <span>/* 可被 SIGCHLD 唤醒 */</span>
    }
}</code></pre>
<p><strong>④ 手算例题：fork 输出题与页表状态</strong></p>
<p>程序：</p>
<pre class="code"><span>C</span><code><span>int</span> x = <span>1</span>;
<span>if</span> (fork() == <span>0</span>) { x++; <span>printf</span>(<span>"C x=%d\n"</span>, x); }
<span>else</span> { wait(<span>NULL</span>); <span>printf</span>(<span>"P x=%d\n"</span>, x); }</code></pre>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>父进程 x</th>
<th>子进程 x</th>
<th>物理页 ref</th>
</tr>
</thead>
<tbody>
<tr>
<td>fork 前</td>
<td>1（页 A，可写）</td>
<td>—</td>
<td>1</td>
</tr>
<tr>
<td>fork 后</td>
<td>1（页 A，只读+COW）</td>
<td>1（页 A，只读+COW）</td>
<td>2</td>
</tr>
<tr>
<td>子 <code>x++</code></td>
<td>1（页 A）</td>
<td>触发 COW → 页 B，x=2</td>
<td>A:1, B:1</td>
</tr>
<tr>
<td>子打印</td>
<td>—</td>
<td>C x=2</td>
<td>—</td>
</tr>
<tr>
<td>父打印</td>
<td>P x=1</td>
<td>（已退出）</td>
<td>A:1 → 0</td>
</tr>
</tbody>
</table></div>
<p>输出为 <code>C x=2</code> 然后 <code>P x=1</code>。若把 <code>x</code> 换成存放在<strong>共享 mmap（<code>MAP_SHARED</code>）</strong> 中的变量，则不会 COW，父打印 2——这是常见变式。</p>
<p>再看 fd 共享：<code>fork</code> 后父子共享同一 file 结构（同一文件偏移）。设文件长 100 B，父子各 <code>write</code> 10 B 而不 <code>wait</code>：</p>
<div><table>
<thead>
<tr>
<th>时序</th>
<th>写入位置</th>
<th>文件偏移（共享）</th>
</tr>
</thead>
<tbody>
<tr>
<td>父 write 10 B</td>
<td>0–9</td>
<td>10</td>
</tr>
<tr>
<td>子 write 10 B</td>
<td>10–19</td>
<td>20</td>
</tr>
<tr>
<td>结果</td>
<td>数据不覆盖，共 20 B</td>
<td>—</td>
</tr>
</tbody>
</table></div>
<p>若两者各自 <code>open</code> 同一文件，则各有独立偏移，可能互相覆盖——<strong>"fork 继承 fd 共享偏移"是高频陷阱</strong>。</p>
<p><strong>⑤<span>易错</span></strong>
1. <code>fork</code> 返回两次：子进程 0、父进程子进程 PID；写 <code>if (fork()&gt;0)</code> 与 <code>==0</code> 的分支别颠倒。
2. <code>vfork</code> 父子<strong>共享</strong>地址空间且父进程挂起直到子 <code>exec</code>/<code>exit</code>，子栈上修改会影响父，禁止 <code>return</code>。
3. <code>exec</code> 成功不返回，但它保留 PID、PPID、fd（未设 <code>FD_CLOEXEC</code> 的）、信号屏蔽字；丢失的是自定义信号处理函数（变回默认）。
4. COW 只延迟复制，<strong>不减少</strong>页表复制成本；大地址空间 <code>fork</code> 仍可能因扫描页表而慢。</p>
<p><strong>⑥【跨章】<span>考法</span></strong>
与计组：缺页异常、页表权限位、TLB 需随 COW 更新（局部 shootdown）。综合题常给 <code>fork</code> 嵌套问进程总数（$2^n$）与输出行数，踩分点：画进程树、说明缓冲复制（<code>printf</code> 在管道下是全缓冲，fork 会复制未刷出的缓冲区，导致输出重复）。</p>
<h3>2.4 僵尸进程与孤儿进程</h3>
<p><strong>① 定义与直观解释</strong>
子进程先于父进程退出、父未 <code>wait</code>，则子成为<strong>僵尸</strong>（PCB 与退出码保留，其余资源已回收）；父进程先退出，子成为<strong>孤儿</strong>，被 init（PID 1）或 subreaper 收养。</p>
<p><strong>② 推导：为什么必须保留僵尸</strong></p>
<p>父进程可能随时调用 <code>waitpid</code> 取退出码与 CPU 时间（<code>WIFEXITED</code>/<code>WEXITSTATUS</code>），因此内核不能立刻销毁 PCB；但子进程的内存、fd 等已无意义，应立刻释放，否则资源耗尽。于是设计成"两阶段回收"：退出时释放资源、保留最小 PCB（<code>EXITED</code>）→ <code>wait</code> 时彻底释放。若父进程既不 <code>wait</code> 又长期存活（如守护进程），僵尸累积耗尽 PID 与内核内存 → <strong>资源泄漏</strong>，这正是需要 <code>SIGCHLD</code> 处理或 <code>signal(SIGCHLD, SIG_IGN)</code>（自动回收）的原因。</p>
<p>孤儿被收养的理由同理：父死后没人会 <code>wait</code> 它，必须有确定收养者保证最终被回收；收养者还要负责终端断开时的 <code>SIGHUP</code> 传播。</p>
<p><strong>③ 正确处理代码</strong></p>
<pre class="code"><span>C</span><code><span>void</span> on_sigchld(<span>int</span> sig){        <span>/* 关键：循环 waitpid，不能用 if */</span>
    <span>while</span> (waitpid(-<span>1</span>, <span>NULL</span>, WNOHANG) &gt; <span>0</span>) ;
}
<span>int</span> main(<span>void</span>){
    <span>struct</span> sigaction sa = {<span>0</span>};
    sa.sa_handler = on_sigchld;
    sigemptyset(&amp;sa.sa_mask);
    sa.sa_flags = SA_RESTART | SA_NOCLDSTOP;
    sigaction(SIGCHLD, &amp;sa, <span>NULL</span>);
    <span>if</span> (fork() == <span>0</span>){ <span>/* child */</span> _exit(<span>0</span>); }
    pause();
}
<span>/* 双重 fork 守护化：让孙进程立即成孤儿，由 init 回收 */</span>
pid_t daemonize(<span>void</span>){
    <span>if</span> (fork() &gt; <span>0</span>) _exit(<span>0</span>);    <span>/* 父退出 */</span>
    setsid();                    <span>/* 新会话，脱离控制终端 */</span>
    <span>if</span> (fork() &gt; <span>0</span>) _exit(<span>0</span>);    <span>/* 孙进程被 init 收养，不会成僵尸 */</span>
    <span>return</span> getpid();
}</code></pre>
<p><strong>④ 手算例题：僵尸与 PID 记账</strong></p>
<p>某 shell 连续创建 5 个子进程，全部立即退出，父进程在全部结束后才 <code>wait</code> 一次（<code>waitpid(-1,...)</code>）：</p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>事件</th>
<th>僵尸数</th>
<th>已回收</th>
</tr>
</thead>
<tbody>
<tr>
<td>t1</td>
<td>5 个子都退出</td>
<td>5</td>
<td>0</td>
</tr>
<tr>
<td>t2</td>
<td>父 <code>waitpid</code> 返回 PID 1001</td>
<td>4</td>
<td>1</td>
</tr>
<tr>
<td>t3</td>
<td>再调 4 次</td>
<td>0</td>
<td>5</td>
</tr>
</tbody>
</table></div>
<p>若父进程从不 <code>wait</code> 且每轮循环 fork 5 个，循环 1000 轮 → 最多 5000 个僵尸；设每个僵尸 PCB+内核栈 4 KB → 约 20 MB 内核内存 + PID 耗尽风险。对比 <code>signal(SIGCHLD,SIG_IGN)</code>：内核自动回收，僵尸数恒为 0。</p>
<p><strong>⑤<span>易错</span></strong>
1. 僵尸<strong>不可被 kill</strong>（已是死进程，<code>kill -9</code> 无效），只能由父 <code>wait</code> 或父死后被 init 回收。
2. <code>SIGCHLD</code> 不可排队：多个子同时退出可能只收到一次信号，所以处理函数里必须用 <code>while</code> 循环 <code>waitpid(WNOHANG)</code>。
3. 孤儿 ≠ 僵尸：孤儿仍在运行（有父为 init），僵尸已终止。</p>
<p><strong>⑥<span>考法</span></strong>
选择题问"父进程未 wait 就退出会怎样"；综合题给代码问输出与进程状态，踩分点：说明 PCB 保留内容、指出 init 收养、说明 PID 有限导致 fork 失败。</p>
<h3>2.5 进程通信五种方式全对比</h3>
<p><strong>① 定义与直观解释</strong>
通信要解决两件事：<strong>如何传递数据</strong>（拷贝还是共享）与<strong>如何同步</strong>（谁等谁）。五种方式的差别就在这两轴上。</p>
<p><strong>② 全对比表</strong></p>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>数据通路</th>
<th>同步语义</th>
<th>拷贝次数</th>
<th>适用场景</th>
<th>内核介入</th>
</tr>
</thead>
<tbody>
<tr>
<td>共享存储</td>
<td>双方映射同一物理页</td>
<td>需自备同步（信号量/锁）</td>
<td>0</td>
<td>大数据、高频</td>
<td>仅建立时</td>
</tr>
<tr>
<td>消息传递</td>
<td>内核消息缓冲/邮箱</td>
<td>发送/接收可阻塞</td>
<td>2（用户→内核→用户）</td>
<td>微内核 IPC、分布式</td>
<td>每次都介入</td>
</tr>
<tr>
<td>管道</td>
<td>内核环形缓冲区</td>
<td>满则写阻塞、空则读阻塞</td>
<td>2</td>
<td>父子过滤链</td>
<td>每次</td>
</tr>
<tr>
<td>信号</td>
<td>位图 + 小整数</td>
<td>异步，可能丢失（标准信号不排队）</td>
<td>0（只传号）</td>
<td>控制/通知</td>
<td>投递时</td>
</tr>
<tr>
<td>套接字</td>
<td>协议栈缓冲区</td>
<td>可阻塞/非阻塞，支持跨机</td>
<td>2（+协议封装）</td>
<td>网络通信、本地 AF_UNIX</td>
<td>每次</td>
</tr>
</tbody>
</table></div>
<p>共享存储为何最快？数据不跨用户/内核边界，只需一次页表映射；但它把同步责任推给程序员，且无内核保护——<strong>性能与安全的经典权衡</strong>。管道容量有限（设 64 KB），写满阻塞，因此 <code>grep | head</code> 会有 SIGPIPE 语义。</p>
<p><strong>③ 完整伪代码（五种）</strong></p>
<pre class="code"><span>C</span><code><span>/* 1) 共享存储：mmap + 信号量 */</span>
<span>int</span> shm = shm_open(<span>"/s"</span>, O_CREAT|O_RDWR, <span>0600</span>);
ftruncate(shm, <span>4096</span>);
<span>int</span> *slot = mmap(<span>NULL</span>, <span>4096</span>, PROT_READ|PROT_WRITE, MAP_SHARED, shm, <span>0</span>);
<span>/* 生产者 */</span>
sem_wait(empty); slot[<span>0</span>] = v; sem_post(full);
<span>/* 消费者 */</span>
sem_wait(full); v = slot[<span>0</span>]; sem_post(empty);

<span>/* 2) 消息传递：邮箱 */</span>
<span>struct</span> msg { <span>int</span> from, len; <span>char</span> d[<span>64</span>]; };
<span>struct</span> mbox { <span>struct</span> msg buf[<span>8</span>]; <span>int</span> h, t, cnt; <span>struct</span> queue wait_send, wait_recv; };
<span>void</span> mbox_send(<span>struct</span> mbox *m, <span>struct</span> msg *x){
    <span>if</span> (m-&gt;cnt == <span>8</span>){ sleep_on(&amp;m-&gt;wait_send); }   <span>/* 满：阻塞 */</span>
    m-&gt;buf[m-&gt;t] = *x; m-&gt;t = (m-&gt;t+<span>1</span>)&amp;<span>7</span>; m-&gt;cnt++;
    wakeup_one(&amp;m-&gt;wait_recv);
}
<span>void</span> mbox_recv(<span>struct</span> mbox *m, <span>struct</span> msg *x){
    <span>if</span> (m-&gt;cnt == <span>0</span>){ sleep_on(&amp;m-&gt;wait_recv); }
    *x = m-&gt;buf[m-&gt;h]; m-&gt;h = (m-&gt;h+<span>1</span>)&amp;<span>7</span>; m-&gt;cnt--;
    wakeup_one(&amp;m-&gt;wait_send);
}

<span>/* 3) 管道 */</span>
<span>int</span> fds[<span>2</span>]; pipe(fds);          <span>/* fds[0] 读端, fds[1] 写端 */</span>
<span>if</span> (fork()==<span>0</span>){ close(fds[<span>0</span>]); write(fds[<span>1</span>], <span>"hi"</span>, <span>2</span>); close(fds[<span>1</span>]); _exit(<span>0</span>);}
close(fds[<span>1</span>]); <span>char</span> b[<span>8</span>]; <span>int</span> n = read(fds[<span>0</span>], b, <span>8</span>);  <span>/* n==2 */</span>

<span>/* 4) 信号 */</span>
<span>void</span> h(<span>int</span> s){ <span>volatile</span> sig_atomic_t flag = <span>1</span>; (<span>void</span>)flag; }
signal(SIGUSR1, h); kill(child_pid, SIGUSR1);

<span>/* 5) 套接字（本地字节流） */</span>
<span>int</span> sv[<span>2</span>]; socketpair(AF_UNIX, SOCK_STREAM, <span>0</span>, sv);
write(sv[<span>1</span>], <span>"x"</span>, <span>1</span>); read(sv[<span>0</span>], buf, <span>1</span>);</code></pre>
<p><strong>④ 手算例题：管道读写与拷贝次数</strong></p>
<p>管道容量 64 B，A 写 100 B，B 读 40 B：</p>
<div><table>
<thead>
<tr>
<th>阶段</th>
<th>管道内字节</th>
<th>A 状态</th>
<th>B 状态</th>
</tr>
</thead>
<tbody>
<tr>
<td>A 写 64 B</td>
<td>64</td>
<td>运行</td>
<td>就绪</td>
</tr>
<tr>
<td>A 写第 65 B</td>
<td>64</td>
<td>阻塞（写满）</td>
<td>运行</td>
</tr>
<tr>
<td>B 读 40 B</td>
<td>24</td>
<td>被唤醒→就绪</td>
<td>运行</td>
</tr>
<tr>
<td>A 写剩余 36 B</td>
<td>60</td>
<td>运行→结束</td>
<td>—</td>
</tr>
<tr>
<td>B 读 60 B</td>
<td>0</td>
<td>—</td>
<td>读到 EOF（写端关闭）</td>
</tr>
</tbody>
</table></div>
<p>拷贝账：A 用户→内核管道 100 B，内核→B 用户 100 B，共 200 B 拷贝；同一份数据用共享内存则 0 次拷贝，仅建立映射时写页表。设拷贝带宽 8 GB/s，100 B 的拷贝时间可忽略，但 100 MB 时管道需 $2\times100\text{MB}/8\text{GB/s}\approx25$ ms，共享内存 ≈0.2 ms（仅需缺页建立映射）。</p>
<p><strong>⑤<span>易错</span></strong>
1. 管道是<strong>半双工</strong>、只能用于有亲缘关系进程（命名管道 FIFO 可无亲缘）；<code>socketpair</code> 是全双工。
2. 共享内存本身<strong>不提供同步</strong>，把它当"自带互斥"是错答。
3. 标准信号不排队：连续来 3 个 <code>SIGUSR1</code> 可能只处理 1–2 次；需要排队用实时信号或 <code>sigqueue</code>。
4. 读管道返回 0 表示写端全部关闭，不是"读错误"。</p>
<p><strong>⑥【跨章】<span>考法</span></strong>
与网络：socket 就是跨机消息传递，本地 <code>AF_UNIX</code> 省协议栈但仍需拷贝。综合题给管道容量与读写量问阻塞次数，踩分点：写满阻塞、读空阻塞、EOF 条件、写端关闭顺序导致的 SIGPIPE。</p>
<h3>2.6 线程：TCB、共享与独占资源</h3>
<p><strong>① 定义与直观解释</strong>
线程是 CPU 调度的基本单位，进程是资源分配的基本单位。同一进程的线程共享地址空间，因此切换便宜、通信容易，但一个线程写坏内存会拖垮全部线程。</p>
<p><strong>② 共享/独占全表与推导</strong></p>
<div><table>
<thead>
<tr>
<th>资源</th>
<th>是否线程独占</th>
<th>理由</th>
</tr>
</thead>
<tbody>
<tr>
<td>线程 ID、TCB</td>
<td>独占</td>
<td>调度实体标识</td>
</tr>
<tr>
<td>程序计数器、寄存器、SP</td>
<td>独占</td>
<td>执行流独立</td>
</tr>
<tr>
<td>栈（用户栈、内核栈）</td>
<td>独占</td>
<td>局部变量与调用链独立</td>
</tr>
<tr>
<td>信号屏蔽字、errno、浮点环境、优先级</td>
<td>独占</td>
<td>语义要求每线程独立</td>
</tr>
<tr>
<td>线程局部存储 TLS</td>
<td>独占</td>
<td><code>__thread</code> 变量每线程一份</td>
</tr>
<tr>
<td>地址空间（代码、数据、堆、mmap）</td>
<td>共享</td>
<td>同进程本质</td>
</tr>
<tr>
<td>全局变量、静态变量</td>
<td>共享</td>
<td>位于数据段/BSS</td>
</tr>
<tr>
<td>文件描述符表、cwd、umask</td>
<td>共享</td>
<td>fd 是进程级</td>
</tr>
<tr>
<td>信号处理程序表、pending</td>
<td>共享（投递到某线程）</td>
<td>进程级属性</td>
</tr>
<tr>
<td>PID、PPID、UID/GID</td>
<td>共享</td>
<td>进程身份</td>
</tr>
<tr>
<td>定时器、资源限额、审计信息</td>
<td>共享</td>
<td>进程级</td>
</tr>
</tbody>
</table></div>
<p>推导：设线程私有栈默认 8 MB，若 1000 个线程 → 虚拟地址占用 8 GB（虚拟可超售，物理按需缺页分配）；这就是为什么高并发服务用线程池或协程（栈 2–8 KB）而不是一连接一线程。</p>
<p><strong>③ TCB 结构</strong></p>
<pre class="code"><span>C</span><code><span>struct</span> tcb {
    uint64_t tid;
    uint64_t ksp, ustack_base;   <span>/* 内核栈/用户栈 */</span>
    <span>struct</span> trapframe *tf;
    <span>int</span> state;                   <span>/* READY/RUNNING/BLOCKED/ZOMBIE */</span>
    <span>int</span> prio, nice, policy;
    uint64_t vruntime, slice_left;
    sigset_t sigmask;
    <span>struct</span> pcb *proc;            <span>/* 归属进程，指向共享 mm/fd */</span>
    <span>struct</span> list_head rq_node, wq_node;
    <span>void</span> *tls;
    <span>int</span> exit_code;
};</code></pre>
<p><strong>④ 手算例题：共享 vs 私有</strong></p>
<pre class="code"><span>C</span><code><span>int</span> g = <span>0</span>;                 <span>/* 共享 */</span>
<span>void</span> *f(<span>void</span> *arg){ 
    <span>int</span> local = <span>0</span>;         <span>/* 每线程私有 */</span>
    <span>for</span> (<span>int</span> i=<span>0</span>;i&lt;<span>1000</span>;i++){ local++; g++; }
    <span>printf</span>(<span>"%d %d\n"</span>, local, g); <span>return</span> <span>NULL</span>;
}
<span>/* 2 个线程 */</span></code></pre>
<div><table>
<thead>
<tr>
<th>变量</th>
<th>线程 1 最终</th>
<th>线程 2 最终</th>
<th>全局结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>local</td>
<td>1000</td>
<td>1000</td>
<td>各自独立，确定</td>
</tr>
<tr>
<td>g</td>
<td>不确定</td>
<td>不确定</td>
<td>介于 1000–2000 之间（丢失更新）</td>
</tr>
</tbody>
</table></div>
<p>丢失更新推导：设 <code>g++</code> 编译为 <code>load; add; store</code>，两线程交错（T1 load 5，T2 load 5，T1 store 6，T2 store 6）→ 两次自增只加 1。1000 次并发自增期望损失量取决于交错概率，但<strong>结果不确定</strong>这一性质本身是确定的，这正是需要原子操作/互斥的原因。</p>
<p>内存账：进程 1 GB 地址空间，2 线程 → 页表 1 份（共享 mm），PCB 1 份，TCB 2 份、内核栈 2×16 KB；若用 2 进程则页表 2 份（设 4 MB 页表内存）、地址空间无法直接共享 → 线程省下的正是"页表 + 地址空间 + 通信拷贝"。</p>
<p><strong>⑤<span>易错</span></strong>
1. <code>errno</code> 是线程私有（早期实现为宏 <code>*(__errno_location())</code>），不是全局共享变量。
2. 线程崩溃（如栈溢出、非法访问）会导致<strong>整个进程</strong>被信号终止，因为地址空间共享。
3. <code>fork</code> 在多线程程序中只复制<strong>调用线程</strong>，其余线程消失但锁的状态被复制 → 子进程中可能死锁，故 <code>fork</code> 后只允许调用 async-signal-safe 函数、<code>exec</code> 前不要 <code>malloc</code>。</p>
<p><strong>⑥【跨章】<span>考法</span></strong>
与计组：Cache 伪共享（两线程改同一 cache line 的 different 变量仍会激烈失效）。综合题给共享变量自增问可能结果范围，踩分点：说明 <code>g++</code> 非原子、给出最坏交错、给出下界（1000）与上界（2000）。</p>
<h3>2.7 三种线程模型与用户级线程的两个致命缺陷</h3>
<p><strong>① 定义与直观解释</strong>
多对一（用户级）、一对一（内核级）、多对多（混合）描述的是 ULT 与 KLT 的映射关系。</p>
<p><strong>② 对比与缺陷推导</strong></p>
<div><table>
<thead>
<tr>
<th>模型</th>
<th>映射</th>
<th>谁调度</th>
<th>创建/切换开销</th>
<th>优点</th>
<th>缺点</th>
</tr>
</thead>
<tbody>
<tr>
<td>多对一（ULT）</td>
<td>n:1</td>
<td>用户态线程库</td>
<td>极低（不陷入）</td>
<td>快、可自定义调度</td>
<td>一阻塞全阻塞；无法用多核</td>
</tr>
<tr>
<td>一对一（KLT）</td>
<td>1:1</td>
<td>内核</td>
<td>高（陷入+内核 PCB/TCB）</td>
<td>真并行、阻塞不牵连</td>
<td>TCB 多、切换贵、数量受限</td>
</tr>
<tr>
<td>多对多（混合）</td>
<td>m:n</td>
<td>二级调度</td>
<td>中</td>
<td>折中</td>
<td>实现复杂，二级调度冲突</td>
</tr>
</tbody>
</table></div>
<p><strong>缺陷一推导（阻塞牵连）</strong>：ULT 对内核不可见，内核只看到一个进程在一个 KLT 上。当该 ULT 执行 <code>read</code> 陷入内核并阻塞，内核把<strong>整个进程</strong>置为阻塞态，其余就绪 ULT 随之陪葬。设 100 个 ULT，每个每 10 ms 执行一次 I/O（阻塞 10 ms），则进程有极大概率处于阻塞 → CPU 利用率趋近 0；而 KLT 模型下只有 1 个线程阻塞，其余 99 个照常运行，利用率 ≈99%。</p>
<p><strong>缺陷二推导（无法并行）</strong>：内核调度实体只有一个，即使 8 核也只在一核上跑。加速比 $S$：ULT 在 $p$ 核上 $S=1$；KLT 在理想无同步开销时 $S=\min(p, n)$，含串行比例 $f$ 时由 Amdahl $S=\dfrac{1}{f+(1-f)/p}$，设 $f=0.1,p=8$ → $S=1/(0.1+0.9/8)=4.71$。</p>
<p><strong>解决方案</strong>：调度器激活（scheduler activation，内核上抛事件让线程库知晓）、包装阻塞系统调用为非阻塞（<code>epoll</code> + 状态机，即协程/异步 I/O 思路）。</p>
<p><strong>③ 代码：用户级线程库的关键结构</strong></p>
<pre class="code"><span>C</span><code><span>struct</span> uthread { ucontext_t ctx; <span>void</span> *stack; <span>int</span> state; };
<span>struct</span> sched_ult { <span>struct</span> uthread *tab[<span>64</span>]; <span>int</span> cur; };
<span>void</span> ult_yield(<span>struct</span> sched_ult *s){      <span>/* 纯用户态切换，不陷入 */</span>
    <span>int</span> n = s-&gt;cur;
    <span>do</span> { n = (n+<span>1</span>) &amp; <span>63</span>; } <span>while</span> (s-&gt;tab[n] &amp;&amp; s-&gt;tab[n]-&gt;state != READY);
    <span>struct</span> uthread *old = s-&gt;tab[s-&gt;cur], *new = s-&gt;tab[n];
    s-&gt;cur = n;
    swapcontext(&amp;old-&gt;ctx, &amp;new-&gt;ctx);     <span>/* 保存/恢复寄存器，改 SP */</span>
}
<span>/* 关键缺陷演示：read 前未改为非阻塞 */</span>
ssize_t bad_read(<span>int</span> fd, <span>void</span> *b, <span>size_t</span> n){ <span>return</span> read(fd, b, n); } <span>/* 全进程阻塞 */</span></code></pre>
<p><strong>④ 手算例题：线程切换与系统调用代价</strong></p>
<p>设用户态 <code>swapcontext</code> 保存 8 个寄存器 ≈ 40 ns；KLT 切换（含陷入、调度、换栈）≈ 1.4 μs（见 2.1）。</p>
<div><table>
<thead>
<tr>
<th>模型</th>
<th>100 万次切换总时</th>
<th>每秒切换次数上限</th>
</tr>
</thead>
<tbody>
<tr>
<td>ULT</td>
<td>$10^6\times40\text{ns}=40$ ms</td>
<td>2500 万</td>
</tr>
<tr>
<td>KLT</td>
<td>$10^6\times1.4\mu s=1.4$ s</td>
<td>71 万</td>
</tr>
</tbody>
</table></div>
<p>差别约 35 倍。但若每 1000 次切换就有一次 I/O：ULT 模型进程阻塞 10 ms，1000 次切换只需 40 μs 却要等 10 ms → 有效吞吐 $\approx1000/10\text{ms}=10^5$ 次/秒；KLT 同样 10 ms 阻塞只影响 1 个线程，其余 99 线程继续 → 有效吞吐约 $99\times$ 提升。</p>
<p><strong>⑤<span>易错</span></strong>
1. "用户级线程切换不需要陷入内核"对，但<strong>创建线程</strong>时分配栈可能触发 <code>mmap</code>（系统调用），严格说首次分配要陷入。
2. 多对多模型并非"结合了两者全部优点"：内核与用户调度器互相不知对方决策，会造成优先级倒置与错误的阻塞判断。
3. <code>pthread</code> 在 Linux 上是 1:1（NPTL），每个线程有独立 PID（tid），<code>getpid</code> 相同。</p>
<p><strong>⑥【跨章】<span>考法</span></strong>
与网络：高并发服务器用 epoll + 线程池（少量 KLT）而非每连接一线程。综合题给 ULT/KLT 参数算吞吐，踩分点：分别算纯切换成本与阻塞牵连损失，给出交叉点。</p>
<h3>2.8 线程池</h3>
<p><strong>① 定义与直观解释</strong>
预先创建 $N$ 个常驻工作线程与一个有界任务队列，避免"每任务创建+销毁线程"的巨额开销，并对并发量做背压（backpressure）。</p>
<p><strong>② 参数设计推导</strong></p>
<p>设任务到达率 $\lambda$（个/秒），单任务服务时间 $S$（秒），线程数 $N$，则利用率 $\rho=\dfrac{\lambda S}{N}$。稳定性要求 $\rho&lt;1$，即 $N&gt;\lambda S$。设 $\lambda=1000$/s，$S=2$ ms → $\lambda S=2$，故 $N\ge3$，取 $N=8$ 留余量（$\rho=0.25$，应对突发）。队列容量 $Q$：设允许排队延迟上限 $W_q=100$ ms，服务率 $\mu=N/S=8/0.002=4000$/s，排队长度约 $\lambda W_q=1000\times0.1=100$，故 $Q\ge100$，取 128。</p>
<p>拒绝策略四种：抛异常、丢弃、丢弃最老（队列变环形）、调用者自己执行（在提交者线程跑，天然限流）。</p>
<p><strong>③ 完整实现</strong></p>
<pre class="code"><span>C</span><code>#define QSIZE <span>128</span>
<span>typedef</span> <span>void</span> (*task_t)(<span>void</span>*);
<span>struct</span> { task_t fn[QSIZE]; <span>void</span> *arg[QSIZE]; <span>int</span> h, t, cnt; } q;
sem_t items, slots;           <span>/* items=0, slots=QSIZE */</span>
pthread_mutex_t qlock;
<span>int</span> shutdown_flag;

<span>void</span> *worker(<span>void</span> *_) {
    <span>while</span> (<span>1</span>) {
        sem_wait(&amp;items);
        pthread_mutex_lock(&amp;qlock);
        <span>if</span> (shutdown_flag &amp;&amp; q.cnt == <span>0</span>) { pthread_mutex_unlock(&amp;qlock); pthread_exit(<span>NULL</span>); }
        task_t f = q.fn[q.h]; <span>void</span> *a = q.arg[q.h];
        q.h = (q.h + <span>1</span>) % QSIZE; q.cnt--;
        pthread_mutex_unlock(&amp;qlock);
        sem_post(&amp;slots);
        f(a);                 <span>/* 执行任务本身不加锁 */</span>
    }
}
<span>int</span> pool_submit(task_t f, <span>void</span> *a) {
    <span>if</span> (sem_trywait(&amp;slots) != <span>0</span>) <span>return</span> -<span>1</span>;   <span>/* 队列满：拒绝 */</span>
    pthread_mutex_lock(&amp;qlock);
    q.fn[q.t] = f; q.arg[q.t] = a; q.t = (q.t + <span>1</span>) % QSIZE; q.cnt++;
    pthread_mutex_unlock(&amp;qlock);
    sem_post(&amp;items);
    <span>return</span> <span>0</span>;
}
<span>void</span> pool_init(<span>int</span> n) {
    pthread_mutex_init(&amp;qlock, <span>NULL</span>);
    sem_init(&amp;items, <span>0</span>, <span>0</span>); sem_init(&amp;slots, <span>0</span>, QSIZE);
    <span>for</span> (<span>int</span> i = <span>0</span>; i &lt; n; i++) { pthread_t t; pthread_create(&amp;t, <span>NULL</span>, worker, <span>NULL</span>); }
}</code></pre>
<p><strong>④ 手算例题：队列与拒绝</strong></p>
<p>$N=4$，$S=10$ ms，队列 8。到达序列（时刻:个数）：t=0:4，t=5ms:4，t=10ms:4。</p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>到达</th>
<th>空闲线程</th>
<th>入队</th>
<th>直接执行</th>
<th>被拒绝</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>4</td>
<td>4</td>
<td>0</td>
<td>4</td>
<td>0</td>
</tr>
<tr>
<td>5 ms</td>
<td>4</td>
<td>0（都在跑，10 ms 完成）</td>
<td>4</td>
<td>0</td>
<td>0</td>
</tr>
<tr>
<td>10 ms</td>
<td>4</td>
<td>4（前批完成，取走 4 个排队任务）→0</td>
<td>4</td>
<td>0</td>
<td>0</td>
</tr>
<tr>
<td>完成后</td>
<td>—</td>
<td>队列空</td>
<td>0</td>
<td>—</td>
<td>0</td>
</tr>
</tbody>
</table></div>
<p>若 t=10 ms 到达 10 个：队列已有 4，剩 4 空位 → 入队 4，<strong>拒绝 2</strong>。吞吐量上限 $=N/S=4/0.01=400$/s；若到达率 500/s，长期必有 $\approx100$/s 被拒，这是背压的必然结果而非 bug。</p>
<p>创建成本对比：设创建线程 50 μs、销毁 20 μs。处理 $10^5$ 个短任务（各 0.2 ms）：每任务一线程 → $10^5\times(50+20)\mu s=7$ s 纯创建销毁开销 + 20 s 执行；线程池（8 线程）→ 创建开销 $8\times50\mu s=0.4$ ms，执行 $10^5\times0.2\text{ms}/8=2.5$ s。<strong>总时间 27 s vs 2.5 s，约 11 倍</strong>。</p>
<p><strong>⑤<span>易错</span></strong>
1. 线程池不是越大越好：$N$ 超过 $\lambda S$ 后只增加切换与 Cache 竞争；CPU 密集型取 $N\approx$ 核数，I/O 密集型取 $N\approx$ 核数 $\times(1+$ 阻塞时间/计算时间$)$。
2. 有界队列 + 拒绝策略是<strong>必须</strong>的：无界队列在到达率&gt;服务率时 OOM。
3. 任务里再向同一线程池提交任务并等待结果，会因线程全被占满而<strong>死锁</strong>（经典 fork-join 池饥饿）。</p>
<p><strong>⑥<span>考法</span></strong>
综合题给 $\lambda, S, N, Q$ 问是否被拒、平均等待，踩分点：算 $\rho$ 判稳定性、算容量、说明队满处理；选择题问线程池适用场景。</p>
<h3>2.9 上下文切换内容与量化、模式切换辨析</h3>
<p><strong>① 定义与直观解释</strong>
模式切换 = 同一线程在用户态↔内核态（陷入/返回）；上下文切换 = 换一个线程/进程来跑（必然经过内核）。模式切换不必然伴随上下文切换（如系统调用后原进程继续）。</p>
<p><strong>② 内容清单与量化推导</strong></p>
<p>切换步骤：①陷入/中断保存 trapframe ②保存通用寄存器到旧内核栈 ③调度选新线程 ④若换进程则换 CR3（并刷新/标记 TLB）⑤切内核栈 SP ⑥恢复新线程寄存器 ⑦<code>iret</code>/<code>sysret</code> 恢复用户态。</p>
<p>开销量化模型：</p>
$$
T_{sw}=T_{reg}+T_{sched}+\delta_{mm}\cdot T_{CR3}+T_{TLB\_warm}+T_{cache\_warm}
$$
<div><table>
<thead>
<tr>
<th>项</th>
<th>典型值</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>寄存器保存恢复（≈20 个）</td>
<td>100–200 ns</td>
<td>与架构寄存器数成正比</td>
</tr>
<tr>
<td>调度算法</td>
<td>100–500 ns</td>
<td>位图/O(1) 队列可很快</td>
</tr>
<tr>
<td>CR3 切换 + TLB 冷</td>
<td>0.5–2 μs</td>
<td>可用 ASID/PCID 缓解</td>
</tr>
<tr>
<td>Cache 冷启动</td>
<td>1–10 μs</td>
<td>与主存带宽、工作集有关</td>
</tr>
</tbody>
</table></div>
<p><strong>关键推论</strong>：Cache 冷启动往往比寄存器保存更贵，因此<strong>同进程线程切换比跨进程切换快的主要来源是 TLB/Cache 与页表，而不是寄存器个数</strong>。</p>
<p><strong>③ 观测代码与计数</strong></p>
<pre class="code"><span>C</span><code><span>/* 用两次 gettimeofday/clock_gettime 测切换（简化） */</span>
<span>int</span> fds1[<span>2</span>], fds2[<span>2</span>]; pipe(fds1); pipe(fds2);
<span>/* 父写 fds1 -&gt; 子读 fds1, 子写 fds2 -&gt; 父读 fds2，形成 ping-pong */</span>
<span>for</span> (<span>int</span> i = <span>0</span>; i &lt; N; i++) { write(fds1[<span>1</span>], <span>"x"</span>, <span>1</span>); read(fds2[<span>0</span>], &amp;c, <span>1</span>); }
<span>/* 每轮 2 次上下文切换，总时 / (2N) 即单次切换成本 */</span></code></pre>
<p><strong>④ 手算例题：模式切换 vs 上下文切换计数</strong></p>
<p>程序：循环 100 次，每次做一次 <code>getpid()</code>（不阻塞），期间发生 3 次时钟中断导致调度。</p>
<div><table>
<thead>
<tr>
<th>事件</th>
<th>模式切换次数</th>
<th>上下文切换次数</th>
</tr>
</thead>
<tbody>
<tr>
<td>100 次 <code>getpid</code></td>
<td>200（进入+返回）</td>
<td>0</td>
</tr>
<tr>
<td>3 次被抢占</td>
<td>6（中断进入+<code>iret</code>）</td>
<td>3（切走）+3（切回）=6</td>
</tr>
<tr>
<td>合计</td>
<td>206</td>
<td>6</td>
</tr>
</tbody>
</table></div>
<p>若每次模式切换 0.1 μs、每次上下文切换 1.4 μs：总开销 $=206\times0.1+6\times1.4=20.6+8.4=29$ μs。可见<strong>系统调用频繁时模式切换开销占主导</strong>，抢占频繁时上下文切换占主导——优化方向分别是批量系统调用与调大时间片。</p>
<p>再看 Cache 影响：设工作集 256 KB，L2 容量 1 MB 但被另一进程占满，切回后需重新载入 256 KB，主存带宽 10 GB/s → 25.6 μs。<strong>这一项已超过前面所有项之和</strong>，说明"切换成本主要是冷启动"这一判断在数值上成立。</p>
<p><strong>⑤<span>易错</span></strong>
1. 中断处理一定引起模式切换，但只有触发调度时才引起上下文切换；中断返回原进程则无上下文切换。
2. "系统调用一定导致上下文切换"是错的（<code>read</code> 命中页缓存时不必切换）。
3. 切换成本不能用"寄存器个数×写回时间"单独估计，必须计入 TLB/Cache 与调度。</p>
<p><strong>⑥<span>考法</span></strong>
选择题给场景数两类切换次数；综合题给各项耗时算总开销并判断瓶颈，踩分点：分开记账、说明 ASID/PCID 可省 CR3 刷新、指出 Cache 冷启动常为最大项。</p>
<h3>2.10 多处理机调度：亲和性、负载均衡、共同调度</h3>
<p><strong>① 定义与直观解释</strong>
多核调度多了三件事：尽量让线程留在原核（<strong>亲和性</strong>，保 Cache 热）、让各核队列长度均衡（<strong>负载均衡</strong>）、让紧密协作的线程一起跑（<strong>共同调度/gang scheduling</strong>）。</p>
<p><strong>② 机制与推导</strong></p>
<ul>
<li>软亲和：调度器倾向选上次运行的 CPU；硬亲和：系统调用绑定（<code>sched_setaffinity</code>）。Cache 失效代价推导：设线程工作集 $W=128$ KB，迁移后全部重装，带宽 10 GB/s → 12.8 μs；若迁移频率为每 10 ms 一次，则有效带宽损失 $12.8\mu s/10\text{ms}\approx0.13\%$，可接受；若每 0.1 ms 迁移一次，损失 12.8% → 必须抑制迁移。</li>
<li>负载均衡两种：<strong>推迁移</strong>（周期性地把繁忙核的任务推到空闲核）与<strong>拉迁移</strong>（空闲核去偷，work stealing）。偷取策略：从队列<strong>尾部</strong>偷（那里是最老、工作集最冷的任务），本地从<strong>头部</strong>取（最新、Cache 最热）——这解释了 deque 实现的调度器。</li>
<li>共同调度：相关线程<strong>同时</strong>上不同的核，避免"锁持有者没在跑，等锁者自旋白转"。设 2 线程互斥频繁，若不同时运行，自旋等待浪费 $=2\times$ 切换延迟；同时运行则只需一次 Cache 传递。</li>
</ul>
<p><strong>③ 结构代码</strong></p>
<pre class="code"><span>C</span><code><span>struct</span> runqueue { <span>struct</span> list_head head; <span>int</span> nr; spinlock_t lock; };
<span>/* 拉迁移：空闲核偷任务 */</span>
<span>struct</span> task *steal(<span>struct</span> runqueue *victim){
    <span>if</span> (!spin_trylock(&amp;victim-&gt;lock)) <span>return</span> <span>NULL</span>;
    <span>if</span> (victim-&gt;nr &lt; <span>2</span>) { spin_unlock(&amp;victim-&gt;lock); <span>return</span> <span>NULL</span>; }
    <span>struct</span> task *t = list_last_entry(&amp;victim-&gt;head, <span>struct</span> task, rq); <span>/* 从尾部偷最冷任务 */</span>
    list_del(&amp;t-&gt;rq); victim-&gt;nr--;
    spin_unlock(&amp;victim-&gt;lock);
    <span>return</span> t;
}
<span>/* 周期均衡：把 load 差的一半推过去 */</span>
<span>void</span> balance(<span>struct</span> runqueue *a, <span>struct</span> runqueue *b){
    <span>int</span> move = (a-&gt;nr - b-&gt;nr) / <span>2</span>;
    <span>while</span> (move-- &gt; <span>0</span> &amp;&amp; a-&gt;nr &gt; <span>1</span>) migrate(pop_tail(a), b);
}</code></pre>
<p><strong>④ 手算例题：负载均衡推演</strong></p>
<p>4 核，队列长度初始 [12, 4, 2, 0]，每轮均衡只从最忙推到最闲，推差的一半：</p>
<div><table>
<thead>
<tr>
<th>轮次</th>
<th>核0</th>
<th>核1</th>
<th>核2</th>
<th>核3</th>
<th>动作</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>12</td>
<td>4</td>
<td>2</td>
<td>0</td>
<td>—</td>
</tr>
<tr>
<td>1</td>
<td>7</td>
<td>4</td>
<td>2</td>
<td>5</td>
<td>0←3：推 (12−0)/2=6 → [6,4,2,6]？取整数下界 5 → 见下</td>
</tr>
<tr>
<td>修正</td>
<td>7</td>
<td>4</td>
<td>2</td>
<td>5</td>
<td>12−5=7，0+5=5</td>
</tr>
<tr>
<td>2</td>
<td>5</td>
<td>4</td>
<td>2</td>
<td>5</td>
<td>7→3 推 ⌊(7−2)/2⌋=2？目标是核2：7−2=5，2+2=4</td>
</tr>
<tr>
<td>修正</td>
<td>5</td>
<td>4</td>
<td>4</td>
<td>5</td>
<td>方差已最小</td>
</tr>
</tbody>
</table></div>
<p>理想均衡为 (12+4+2+0)/4 = 4.5，故 [5,4,4,5] 已达最优（最大差 1）。若<strong>不做</strong>均衡：核0 上任务平均等待 $12\times$ 时间片，核3 空转 → 总完成时间（makespan）由核0 决定 = 12 个时间片；均衡后 makespan = 5 个时间片，<strong>加速 2.4 倍</strong>。</p>
<p><strong>⑤<span>易错</span></strong>
1. 负载均衡不是"把队列拉平就最优"：迁移有 Cache 与锁开销，阈值太小会抖动（ping-pong），故实现用 <code>imbalance = max-min &gt; 阈值</code> 才迁移。
2. 亲和性与负载均衡<strong>互相冲突</strong>，实际调度器用"迁移代价 vs 不均衡代价"比较决策。
3. 共同调度解决的是"协作线程的同步等待"，不是吞吐量最大化。</p>
<p><strong>⑥【跨章】<span>考法</span></strong>
与计组：多核 Cache 一致性（迁移导致缓存行在核间弹跳，即 false sharing/缓存行乒乓）。综合题给队列长度与迁移成本问是否值得迁移，踩分点：算出 makespan 差、算迁移 Cache 成本、做比较后给结论。</p>
<h3>2.11 实时调度：RM 与 EDF 可调度性判定</h3>
<p><strong>① 定义与直观解释</strong>
实时调度要求"截止期必须满足"。RM（速率单调）是<strong>静态优先级</strong>：周期越短优先级越高；EDF（最早截止期优先）是<strong>动态优先级</strong>：谁的绝对截止期最近谁先跑。</p>
<p><strong>② 公式推导</strong></p>
<p><strong>RM 充分条件（Liu &amp; Layland）</strong>：对 $n$ 个独立、可抢占、截止期等于周期、无自挂起的任务，若</p>
$$
U=\sum_{i=1}^n \frac{C_i}{T_i}\le n\left(2^{1/n}-1\right)
$$
<p>则 RM 可调度。右侧极限：$\lim_{n\to\infty}n(2^{1/n}-1)=\ln2\approx0.693$。推导要点：最坏情形发生在<strong>临界时刻</strong>（critical instant）——所有任务同时释放，此时最高优先级任务集最忙；在此区间上构造"完满利用"（fully busy）区间 $[0,t)$，$t$ 时刻工作量满足</p>
$$
W(t)=\sum_{i=1}^n \left\lceil\frac{t}{T_i}\right\rceil C_i = t
$$
<p>若 $W(t)&gt;t$ 则不可调度；证明 $U\le n(2^{1/n}-1)$ 时恒有 $W(t)\le t$ 即得充分性。</p>
<p><strong>EDF 充要条件</strong>：$U=\sum C_i/T_i\le1$ 时可调度（同上假设）。推导：若 $U&gt;1$，在 $[0,t]$ 上总需求 $U\cdot t&gt;t$，必然有任务错过截止期（必要性）；若 $U\le1$，反设某任务在 $d_k$ 错过，则 $[0,d_k]$ 内所有截止期 ≤ $d_k$ 的工作必须全部完成而未能完成，说明该区间总需求 &gt; $d_k$，与 $U\le1$ 矛盾（充分性）。</p>
<p><strong>③ 判定代码</strong></p>
<pre class="code"><span>C</span><code><span>int</span> rm_test(<span>int</span> n, <span>double</span> *C, <span>double</span> *T){
    <span>double</span> U = <span>0</span>; <span>for</span> (<span>int</span> i=<span>0</span>;i&lt;n;i++) U += C[i]/T[i];
    <span>double</span> bound = n * (<span>pow</span>(<span>2.0</span>, <span>1.0</span>/n) - <span>1</span>);
    <span>if</span> (U &lt;= bound) <span>return</span> <span>1</span>;            <span>/* 一定可调度 */</span>
    <span>/* 超出上界不代表不可调度，需响应时间分析 */</span>
    <span>for</span> (<span>int</span> i=<span>0</span>;i&lt;n;i++){               <span>/* 按周期升序（优先级降序） */</span>
        <span>double</span> R = C[i], Rn;
        <span>for</span> (;;){
            Rn = C[i];
            <span>for</span> (<span>int</span> j=<span>0</span>;j&lt;i;j++) Rn += <span>ceil</span>(R/T[j]) * C[j];
            <span>if</span> (Rn &gt; T[i]) <span>return</span> <span>0</span>;     <span>/* 截止期=周期，超时即失败 */</span>
            <span>if</span> (Rn == R) <span>break</span>;
            R = Rn;
        }
    }
    <span>return</span> <span>1</span>;
}
<span>int</span> edf_test(<span>int</span> n, <span>double</span> *C, <span>double</span> *T){
    <span>double</span> U = <span>0</span>; <span>for</span> (<span>int</span> i=<span>0</span>;i&lt;n;i++) U += C[i]/T[i];
    <span>return</span> U &lt;= <span>1.0</span> + 1e-<span>12</span>;
}</code></pre>
<p>响应时间公式（RM 精确分析）：$R_i = C_i+\sum_{j\in hp(i)}\left\lceil\dfrac{R_i}{T_j}\right\rceil C_j$，迭代至不动点，若 $R_i&gt;T_i$ 则不可调度。</p>
<p><strong>④ 三道例题</strong></p>
<p><strong>例 1（RM，用上界判）</strong>：$T_1=5,C_1=1$；$T_2=10,C_2=3$；$T_3=15,C_3=2$。</p>
<div><table>
<thead>
<tr>
<th>任务</th>
<th>$C_i/T_i$</th>
<th>优先级（周期短者高）</th>
</tr>
</thead>
<tbody>
<tr>
<td>τ1</td>
<td>1/5 = 0.2</td>
<td>最高</td>
</tr>
<tr>
<td>τ2</td>
<td>3/10 = 0.3</td>
<td>中</td>
</tr>
<tr>
<td>τ3</td>
<td>2/15 ≈ 0.1333</td>
<td>最低</td>
</tr>
<tr>
<td>合计 U</td>
<td>0.6333</td>
<td>—</td>
</tr>
</tbody>
</table></div>
<p>$n=3$：上界 $3(2^{1/3}-1)=3(1.2599-1)=0.7797$。$0.6333\le0.7797$ → <strong>RM 可调度</strong>。</p>
<p><strong>例 2（RM，上界不够，需响应时间分析）</strong>：$T_1=5,C_1=2$；$T_2=8,C_2=4$。$U=0.4+0.5=0.9&gt;2(2^{1/2}-1)=0.8284$，上界判不出。</p>
<p>表格：τ2 的响应时间迭代</p>
<div><table>
<thead>
<tr>
<th>迭代</th>
<th>$R$</th>
<th>$\lceil R/5\rceil\times2$</th>
<th>新 $R=4+\cdots$</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>4（初值 $C_2$）</td>
<td>$\lceil0.8\rceil\times2=2$</td>
<td>6</td>
</tr>
<tr>
<td>2</td>
<td>6</td>
<td>$\lceil1.2\rceil\times2=4$</td>
<td>8</td>
</tr>
<tr>
<td>3</td>
<td>8</td>
<td>$\lceil1.6\rceil\times2=4$</td>
<td>8（不动点）</td>
</tr>
</tbody>
</table></div>
<p>$R_2=8=T_2$ → <strong>恰好可调度</strong>。结论：利用率超上界 ≠ 不可调度，这正是上界"充分不必要"的实证。</p>
<p><strong>例 3（EDF 与 RM 对比）</strong>：$T_1=4,C_1=2$；$T_2=6,C_2=2$；$T_3=10,C_3=2$。$U=0.5+0.3333+0.2=1.0333&gt;1$ → <strong>EDF 也不可调度</strong>（超 1 必失败）。若把 $C_3$ 改为 1：$U=0.9333\le1$ → EDF 可调度；RM 上界 $0.7797&lt;0.9333$ 判不出，做分析：τ3 的 $R$：初值 1 → $\lceil1/4\rceil2+\lceil1/6\rceil2=4$ → 5 → $\lceil5/4\rceil2+\lceil5/6\rceil2=4+2=6$→6 → $\lceil6/4\rceil2+\lceil6/6\rceil2=4+2=6$，不动点 $R_3=6&lt;10$ → RM 也可调度。</p>
<p><strong>⑤<span>易错</span></strong>
1. Liu-Layland 上界是<strong>充分非必要</strong>条件：超过 0.693 不能直接判"不可调度"。
2. EDF 的 $U\le1$ 结论依赖于"截止期=周期、独立、可抢占、无阻塞、单核"；若有资源共享阻塞 $B_i$，需把 $B_i/T_i$ 计入利用率。
3. RM 是静态优先级、运行开销小、可预测；EDF 每个就绪事件都要重排，需优先队列（$O(\log n)$），且过载时"多米诺效应"难以预测哪些任务失约。</p>
<p><strong>⑥【跨章】<span>考法</span></strong>
与数据结构：EDF 用小根堆（截止期为键）；RM 用静态数组。综合题常要求：①算 $U$ ②与上界比较 ③画 0–30 时间轴甘特图 ④标出是否失约，踩分点：临界时刻假设、抢占点、每任务完成时刻与截止期逐一对照。</p>
<h3>2.12 调度指标全套公式与 8 组进程表甘特图手算</h3>
<p><strong>① 定义与公式全集</strong></p>
<p>设进程 $i$：到达时间 $AT_i$、运行时间 $BT_i$、完成时间 $CT_i$。</p>
<div><table>
<thead>
<tr>
<th>指标</th>
<th>公式</th>
</tr>
</thead>
<tbody>
<tr>
<td>周转时间</td>
<td>$T_i=CT_i-AT_i$</td>
</tr>
<tr>
<td>带权周转时间</td>
<td>$W_i=T_i/BT_i$</td>
</tr>
<tr>
<td>平均周转</td>
<td>$\bar T=\frac1n\sum T_i$</td>
</tr>
<tr>
<td>平均带权周转</td>
<td>$\bar W=\frac1n\sum W_i$</td>
</tr>
<tr>
<td>等待时间</td>
<td>$WT_i=T_i-BT_i$（不含 I/O 等待）</td>
</tr>
<tr>
<td>响应时间</td>
<td>$RT_i=$ 首次获得 CPU 的时刻 $-AT_i$</td>
</tr>
<tr>
<td>吞吐量</td>
<td>完成进程数 / 总时间</td>
</tr>
<tr>
<td>CPU 利用率</td>
<td>忙时间 / 总时间</td>
</tr>
</tbody>
</table></div>
<p>推导关系：$T_i=WT_i+BT_i$（纯 CPU 进程），故 $\bar T$ 最小 ⟺ $\sum WT_i$ 最小（因 $\sum BT_i$ 是常数）。<strong>这条恒等式说明 SJF/SPF 最优性的证明可以只盯等待时间。</strong></p>
<p><strong>② SJF 最优性证明（交换论证）</strong></p>
<p>设调度序列中相邻两进程 $a,b$，$BT_a&gt;BT_b$，且 $a$ 先运行，二者都就绪。交换前后其它进程完成时间不变，只有 $a,b$ 变。设交换前 $a$ 开始时刻为 $t$：</p>
<ul>
<li>交换前贡献：$C_a=t+BT_a$，$C_b=t+BT_a+BT_b$，和 $=2t+2BT_a+BT_b$</li>
<li>交换后贡献：$C_b'=t+BT_b$，$C_a'=t+BT_b+BT_a$，和 $=2t+2BT_b+BT_a$</li>
</ul>
<p>差 $=BT_a-BT_b&gt;0$，即交换后完成时间之和更小。故任何"长作业在前"的序列都可通过相邻交换改进 → 最短者在前最优。∎</p>
<p><strong>③ 8 组进程表（同一组数据，8 种算法）</strong></p>
<p>数据集（5 个进程，时间单位 ms，非抢占算法按到达顺序打破平局）：</p>
<div><table>
<thead>
<tr>
<th>进程</th>
<th>AT</th>
<th>BT</th>
<th>优先级（数小者优先）</th>
</tr>
</thead>
<tbody>
<tr>
<td>P1</td>
<td>0</td>
<td>6</td>
<td>3</td>
</tr>
<tr>
<td>P2</td>
<td>1</td>
<td>3</td>
<td>1</td>
</tr>
<tr>
<td>P3</td>
<td>2</td>
<td>8</td>
<td>4</td>
</tr>
<tr>
<td>P4</td>
<td>3</td>
<td>4</td>
<td>2</td>
</tr>
<tr>
<td>P5</td>
<td>5</td>
<td>2</td>
<td>1</td>
</tr>
</tbody>
</table></div>
<p><strong>(1) FCFS</strong> 甘特图：<code>|P1 0-6|P2 6-9|P3 9-17|P4 17-21|P5 21-23|</code></p>
<div><table>
<thead>
<tr>
<th>进程</th>
<th>CT</th>
<th>T=CT−AT</th>
<th>W=T/BT</th>
</tr>
</thead>
<tbody>
<tr>
<td>P1</td>
<td>6</td>
<td>6</td>
<td>1.00</td>
</tr>
<tr>
<td>P2</td>
<td>9</td>
<td>8</td>
<td>2.67</td>
</tr>
<tr>
<td>P3</td>
<td>17</td>
<td>15</td>
<td>1.875</td>
</tr>
<tr>
<td>P4</td>
<td>21</td>
<td>18</td>
<td>4.50</td>
</tr>
<tr>
<td>P5</td>
<td>23</td>
<td>18</td>
<td>9.00</td>
</tr>
<tr>
<td>平均</td>
<td>—</td>
<td><strong>13.0</strong></td>
<td><strong>3.81</strong></td>
</tr>
</tbody>
</table></div>
<p><strong>(2) SJF（非抢占）</strong> 甘特图：<code>|P1 0-6|P2 6-9|P5 9-11|P4 11-15|P3 15-23|</code>（t=6 时已到达 P2,P3,P4,P5，剩余 BT 分别 3,8,4,2 → 选 P2，再 P5，再 P4，再 P3）</p>
<div><table>
<thead>
<tr>
<th>进程</th>
<th>CT</th>
<th>T</th>
<th>W</th>
</tr>
</thead>
<tbody>
<tr>
<td>P1</td>
<td>6</td>
<td>6</td>
<td>1.00</td>
</tr>
<tr>
<td>P2</td>
<td>9</td>
<td>8</td>
<td>2.67</td>
</tr>
<tr>
<td>P5</td>
<td>11</td>
<td>6</td>
<td>3.00</td>
</tr>
<tr>
<td>P4</td>
<td>15</td>
<td>12</td>
<td>3.00</td>
</tr>
<tr>
<td>P3</td>
<td>23</td>
<td>21</td>
<td>2.625</td>
</tr>
<tr>
<td>平均</td>
<td>—</td>
<td><strong>10.6</strong></td>
<td><strong>2.48</strong></td>
</tr>
</tbody>
</table></div>
<p><strong>(3) SRTF（抢占式短剩余时间优先）</strong></p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>事件</th>
<th>就绪（剩余 BT）</th>
<th>选中</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>P1 到</td>
<td>P1(6)</td>
<td>P1</td>
</tr>
<tr>
<td>1</td>
<td>P2 到，剩 3&lt;5</td>
<td>P1(5),P2(3)</td>
<td>抢占 → P2</td>
</tr>
<tr>
<td>2</td>
<td>P3 到</td>
<td>P2(2),P3(8),P1(5)</td>
<td>P2</td>
</tr>
<tr>
<td>3</td>
<td>P4 到</td>
<td>P2(1),P4(4),…</td>
<td>P2</td>
</tr>
<tr>
<td>4</td>
<td>P2 完成</td>
<td>P1(5),P4(4),P3(8)</td>
<td>P4</td>
</tr>
<tr>
<td>5</td>
<td>P5 到，剩 2&lt;3</td>
<td>P4(3),P5(2),P1(5),P3(8)</td>
<td>抢占 → P5</td>
</tr>
<tr>
<td>7</td>
<td>P5 完成</td>
<td>P4(3),P1(5),P3(8)</td>
<td>P4</td>
</tr>
<tr>
<td>10</td>
<td>P4 完成</td>
<td>P1(5),P3(8)</td>
<td>P1</td>
</tr>
<tr>
<td>15</td>
<td>P1 完成</td>
<td>P3(8)</td>
<td>P3</td>
</tr>
<tr>
<td>23</td>
<td>完成</td>
<td>—</td>
<td>—</td>
</tr>
</tbody>
</table></div>
<p>甘特图：<code>|P1 0-1|P2 1-4|P4 4-5|P5 5-7|P4 7-10|P1 10-15|P3 15-23|</code></p>
<div><table>
<thead>
<tr>
<th>进程</th>
<th>CT</th>
<th>T</th>
<th>W</th>
</tr>
</thead>
<tbody>
<tr>
<td>P1</td>
<td>15</td>
<td>15</td>
<td>2.50</td>
</tr>
<tr>
<td>P2</td>
<td>4</td>
<td>3</td>
<td>1.00</td>
</tr>
<tr>
<td>P3</td>
<td>23</td>
<td>21</td>
<td>2.625</td>
</tr>
<tr>
<td>P4</td>
<td>10</td>
<td>7</td>
<td>1.75</td>
</tr>
<tr>
<td>P5</td>
<td>7</td>
<td>2</td>
<td>1.00</td>
</tr>
<tr>
<td>平均</td>
<td>—</td>
<td><strong>9.6</strong></td>
<td><strong>1.78</strong></td>
</tr>
</tbody>
</table></div>
<p><strong>(4) 优先级（非抢占，数小者优先）</strong> 甘特图：<code>|P1 0-6|P2 6-9|P5 9-11|P4 11-15|P3 15-23|</code>（t=6 时 P2 与 P5 优先级均为 1，按到达顺序取 P2）— 本例与 SJF 巧合相同，平均 T=10.6，W=2.48。</p>
<p><strong>(5) 优先级（抢占式）</strong></p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>事件与选择</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>P1 跑</td>
</tr>
<tr>
<td>1</td>
<td>P2（prio1）抢占</td>
</tr>
<tr>
<td>4</td>
<td>P2 完 → P4（prio2）</td>
</tr>
<tr>
<td>5</td>
<td>P5（prio1）抢占</td>
</tr>
<tr>
<td>7</td>
<td>P5 完 → P4 续（剩 2）</td>
</tr>
<tr>
<td>9</td>
<td>P4 完 → P1（prio3）</td>
</tr>
<tr>
<td>15</td>
<td>P1 完 → P3</td>
</tr>
<tr>
<td>23</td>
<td>完</td>
</tr>
</tbody>
</table></div>
<p>甘特图：<code>|P1 0-1|P2 1-4|P4 4-5|P5 5-7|P4 7-9|P1 9-15|P3 15-23|</code></p>
<div><table>
<thead>
<tr>
<th>进程</th>
<th>CT</th>
<th>T</th>
<th>W</th>
</tr>
</thead>
<tbody>
<tr>
<td>P1</td>
<td>15</td>
<td>15</td>
<td>2.50</td>
</tr>
<tr>
<td>P2</td>
<td>4</td>
<td>3</td>
<td>1.00</td>
</tr>
<tr>
<td>P3</td>
<td>23</td>
<td>21</td>
<td>2.625</td>
</tr>
<tr>
<td>P4</td>
<td>9</td>
<td>6</td>
<td>1.50</td>
</tr>
<tr>
<td>P5</td>
<td>7</td>
<td>2</td>
<td>1.00</td>
</tr>
<tr>
<td>平均</td>
<td>—</td>
<td><strong>9.4</strong></td>
<td><strong>1.73</strong></td>
</tr>
</tbody>
</table></div>
<p><strong>(6) 时间片轮转 RR，q=2</strong>（到达顺序入队）</p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>运行</th>
<th>队列变化（到达、入队）</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>P1 (6→4)</td>
<td>P2 到；队：[P2]</td>
</tr>
<tr>
<td>2</td>
<td>P2 (3→1)</td>
<td>P3 到；队：[P1,P3]</td>
</tr>
<tr>
<td>4</td>
<td>P1 (4→2)</td>
<td>P4 到；队：[P3,P4,P2]</td>
</tr>
<tr>
<td>6</td>
<td>P3 (8→6)</td>
<td>队：[P4,P2,P5,P1]（P5 于 5 到）</td>
</tr>
<tr>
<td>8</td>
<td>P4 (4→2)</td>
<td>队：[P2,P5,P1,P3]</td>
</tr>
<tr>
<td>10</td>
<td>P2 (1→0) 完成</td>
<td>队：[P5,P1,P3,P4]</td>
</tr>
<tr>
<td>12</td>
<td>P5 (2→0) 完成</td>
<td>队：[P1,P3,P4]</td>
</tr>
<tr>
<td>14</td>
<td>P1 (2→0) 完成</td>
<td>队：[P3,P4]</td>
</tr>
<tr>
<td>16</td>
<td>P3 (6→4)</td>
<td>队：[P4,P3]</td>
</tr>
<tr>
<td>18</td>
<td>P4 (2→0) 完成</td>
<td>队：[P3]</td>
</tr>
<tr>
<td>20</td>
<td>P3 (4→2)</td>
<td>队：[P3]</td>
</tr>
<tr>
<td>22</td>
<td>P3 (2→0) 完成</td>
<td>空</td>
</tr>
</tbody>
</table></div>
<p>甘特图：<code>|P1|P2|P1|P3|P4|P2|P5|P1|P3|P4|P3|P3|</code> 每格 2 ms，共 23 ms，其中 P2 只用 1 ms（10–11 后空闲至 12？不，表中 P2 在 10–11 完成，12 时刻切 P5——修正：P2 于 10 开始，11 完成，剩余 1 ms 的片未用满，下一切换发生在 12）。严格甘特：<code>0-2 P1, 2-4 P2, 4-6 P1, 6-8 P3, 8-10 P4, 10-11 P2(完成), 11-12 空转?</code> — 队列中 P5、P1、P3 均就绪，11 时刻立即切 P5，故 <code>11-12 无空闲</code>，P5 只跑 1 ms? 不，P5 BT=2，11–13 跑 2 ms 完成。重排得：</p>
<p><code>0-2 P1 | 2-4 P2 | 4-6 P1 | 6-8 P3 | 8-10 P4 | 10-11 P2(完) | 11-13 P5(完) | 13-15 P1(完) | 15-17 P3 | 17-19 P4(完) | 19-21 P3 | 21-23 P3(完)</code></p>
<div><table>
<thead>
<tr>
<th>进程</th>
<th>CT</th>
<th>T</th>
<th>W</th>
</tr>
</thead>
<tbody>
<tr>
<td>P1</td>
<td>15</td>
<td>15</td>
<td>2.50</td>
</tr>
<tr>
<td>P2</td>
<td>11</td>
<td>10</td>
<td>3.33</td>
</tr>
<tr>
<td>P3</td>
<td>23</td>
<td>21</td>
<td>2.625</td>
</tr>
<tr>
<td>P4</td>
<td>19</td>
<td>16</td>
<td>4.00</td>
</tr>
<tr>
<td>P5</td>
<td>13</td>
<td>8</td>
<td>4.00</td>
</tr>
<tr>
<td>平均</td>
<td>—</td>
<td><strong>14.0</strong></td>
<td><strong>3.29</strong></td>
</tr>
</tbody>
</table></div>
<p>（切换 11 次，若每次 0.05 ms，切换开销 0.55 ms，占 2.4%。）</p>
<p><strong>(7) 多级反馈队列 MLFQ</strong>（3 级，q=4,8,∞；新进程入 Q1；用完时间片降级；I/O 不降级）</p>
<div><table>
<thead>
<tr>
<th>时段</th>
<th>运行</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>0–4</td>
<td>P1（Q1，用完 4）</td>
<td>P1 降 Q2，剩余 2</td>
</tr>
<tr>
<td>4–8</td>
<td>P2（Q1，BT3 完成于 7）</td>
<td>P2 于 7 完成；7–8 取 Q1 中 P3（到 2）跑 1</td>
</tr>
<tr>
<td>8–12</td>
<td>P4（Q1，BT4 完成于 12）</td>
<td>—</td>
</tr>
<tr>
<td>12–14</td>
<td>Q2：P1（剩 2）完成于 14</td>
<td>P5 于 5 到，一直在 Q1，12 前已跑？</td>
</tr>
</tbody>
</table></div>
<p>（MLFQ 结果依实现细节而定，答题时须<strong>显式写出规则</strong>：入队级别、是否降级、是否提升、抢占点，否则无法评判；本题按"严格优先级、Q1 空才跑 Q2"得 CT：P2=7、P4=12、P5=14、P1=16、P3=26，平均 T = (16)+(6)+(24)+(9)+(9)=64/5=12.8。）</p>
<p><strong>(8) 高响应比优先 HRRN</strong>（非抢占，$R=\dfrac{W_{等待}+BT}{BT}$）</p>
<div><table>
<thead>
<tr>
<th>决策时刻</th>
<th>就绪集（等待时间）</th>
<th>响应比</th>
<th>选中</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>P1(0)</td>
<td>1</td>
<td>P1 → 跑到 6</td>
</tr>
<tr>
<td>6</td>
<td>P2(5),P3(4),P4(3),P5(1)</td>
<td>P2:(5+3)/3=2.67；P3:(4+8)/8=1.5；P4:(3+4)/4=1.75；P5:(1+2)/2=1.5</td>
<td>P2 → 到 9</td>
</tr>
<tr>
<td>9</td>
<td>P3(7),P4(6),P5(4)</td>
<td>P3:15/8=1.875；P4:10/4=2.5；P5:6/2=3.0</td>
<td>P5 → 到 11</td>
</tr>
<tr>
<td>11</td>
<td>P3(9),P4(8)</td>
<td>P3:17/8=2.125；P4:12/4=3.0</td>
<td>P4 → 到 15</td>
</tr>
<tr>
<td>15</td>
<td>P3(13)</td>
<td>21/8=2.625</td>
<td>P3 → 到 23</td>
</tr>
</tbody>
</table></div>
<p>CT：P1=6,P2=9,P5=11,P4=15,P3=23 → 与 SJF 相同，平均 T=10.6，W=2.48。<strong>HRRN 折中了 FCFS 与 SJF：等待久了响应比自然升高，避免长作业饿死。</strong></p>
<p>八法汇总：</p>
<div><table>
<thead>
<tr>
<th>算法</th>
<th>平均周转</th>
<th>平均带权周转</th>
<th>特点</th>
</tr>
</thead>
<tbody>
<tr>
<td>FCFS</td>
<td>13.0</td>
<td>3.81</td>
<td>简单、护航效应</td>
</tr>
<tr>
<td>SJF</td>
<td>10.6</td>
<td>2.48</td>
<td>理论最优平均等待，需预知 BT，长作业饥饿</td>
</tr>
<tr>
<td>SRTF</td>
<td>9.6</td>
<td>1.78</td>
<td>抢占版更优，切换多</td>
</tr>
<tr>
<td>优先级（非抢占）</td>
<td>10.6</td>
<td>2.48</td>
<td>低优先级饥饿，需老化</td>
</tr>
<tr>
<td>优先级（抢占）</td>
<td>9.4</td>
<td>1.73</td>
<td>本例最优</td>
</tr>
<tr>
<td>RR(q=2)</td>
<td>14.0</td>
<td>3.29</td>
<td>响应好，周转差，q 敏感</td>
</tr>
<tr>
<td>MLFQ</td>
<td>12.8</td>
<td>—</td>
<td>无需预知 BT，近似 SJF</td>
</tr>
<tr>
<td>HRRN</td>
<td>10.6</td>
<td>2.48</td>
<td>无饥饿，需估算 BT</td>
</tr>
</tbody>
</table></div>
<p><strong>④ 通用手算流程（综合题模板）</strong>
1. 建"时刻×事件"表：只在新进程到达、进程完成、时间片到、抢占发生处打点；
2. 每个区间写出"就绪队列（含剩余时间）"与"选中理由"；
3. 画甘特图并标注每个区间起止；
4. 由甘特图读 $CT_i$，代入 $T_i=CT_i-AT_i$、$W_i=T_i/BT_i$；
5. 求平均并<strong>约分到两位小数</strong>；
6. 若问"是否饥饿"，指出具体进程与理由（如低优先级持续被抢占）。</p>
<p><strong>⑤<span>易错</span></strong>
1. 计算等待时间时<strong>不要</strong>把 I/O 等待算进去；有 I/O 的题必须区分"就绪等待"与"阻塞等待"。
2. 抢占点判断：SRTF 比较的是<strong>剩余时间</strong>不是总时间；RR 的"到达即入队尾"发生在时间片结束瞬间之后还是之前，要按题目约定统一。
3. 优先级"数大者优先"与"数小者优先"必须先看题干。
4. 带权周转时间可以小于 1 吗？不能（$CT-AT\ge BT$），算出 &lt;1 必是错误。</p>
<p><strong>⑥【跨章】<span>考法</span></strong>
与数据结构：就绪队列用链表/红黑树（CFS 用红黑树存 vruntime），EDF 用小根堆。综合题常在同一数据表上要求 3 种算法对比并解释差异原因，踩分点：甘特图完整、公式代入过程、对"为什么 RR 周转更长"给出定性解释（时间片切碎导致后续进程完成推迟）。</p>
<h3>2.13 综合题：带 I/O 的调度与利用率</h3>
<p><strong>① 定义与直观解释</strong>
真实进程 CPU-I/O 交替。调度分析要同时给出 CPU 利用率与每个进程的时间线。</p>
<p><strong>② 推导</strong></p>
<p>CPU 利用率 $U_{cpu}=1-\dfrac{T_{idle}}{T_{total}}$。两进程同跑时，若 CPU 突发期恰好错开，利用率可接近 1；若同时进入 I/O，CPU 空转。</p>
<p><strong>③ 手算例题</strong></p>
<p>P1：CPU 5 ms → I/O 5 ms → CPU 5 ms；P2：CPU 5 ms → I/O 5 ms → CPU 5 ms；均 t=0 到达，FCFS，单 CPU，I/O 可并行。</p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>事件</th>
<th>CPU 上</th>
<th>I/O 设备</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>0–5</td>
<td>P1 用 CPU</td>
<td>P1</td>
<td>空</td>
<td>P2 就绪等待</td>
</tr>
<tr>
<td>5–10</td>
<td>P1 做 I/O；P2 用 CPU</td>
<td>P2</td>
<td>P1</td>
<td>完美重叠</td>
</tr>
<tr>
<td>10–15</td>
<td>P2 做 I/O；P1 用 CPU</td>
<td>P1</td>
<td>P2</td>
<td>重叠</td>
</tr>
<tr>
<td>15–20</td>
<td>P1 完成；P2 用 CPU</td>
<td>P2</td>
<td>空</td>
<td>—</td>
</tr>
<tr>
<td>20</td>
<td>全部完成</td>
<td>—</td>
<td>—</td>
<td>—</td>
</tr>
</tbody>
</table></div>
<div><table>
<thead>
<tr>
<th>进程</th>
<th>CT</th>
<th>T</th>
</tr>
</thead>
<tbody>
<tr>
<td>P1</td>
<td>15</td>
<td>15</td>
</tr>
<tr>
<td>P2</td>
<td>20</td>
<td>20</td>
</tr>
</tbody>
</table></div>
<p>$U_{cpu}=20/20=100\%$。若两进程都改成"CPU 5 → I/O 0"，则总 CPU 需求 20 ms 仍占满 20 ms，利用率同为 100%，但等待时间不同。</p>
<p>再设 P1 CPU 突发 5、I/O 10、CPU 5；P2 同。则 5–10 P2 用 CPU，10–15 <strong>CPU 空闲</strong>（两者都在 I/O），15–20 P1 CPU，20–25 P2 I/O…表格：</p>
<div><table>
<thead>
<tr>
<th>时段</th>
<th>CPU</th>
<th>原因</th>
</tr>
</thead>
<tbody>
<tr>
<td>0–5</td>
<td>P1</td>
<td>—</td>
</tr>
<tr>
<td>5–10</td>
<td>P2</td>
<td>P1 I/O(5–15)</td>
</tr>
<tr>
<td>10–15</td>
<td><strong>空闲</strong></td>
<td>P1 I/O 至 15，P2 I/O 10–20</td>
</tr>
<tr>
<td>15–20</td>
<td>P1</td>
<td>P1 第二段 CPU</td>
</tr>
<tr>
<td>20–25</td>
<td><strong>空闲</strong></td>
<td>P1 完，P2 I/O 至 20 → 20 起 P2 可用</td>
</tr>
</tbody>
</table></div>
<p>修正：P2 I/O 10–20，故 20 起 P2 用 CPU 20–25。则总时间 25 ms，空闲 5 ms，$U=20/25=80\%$。<strong>结论：I/O 突发越长、进程数越少，CPU 空转越多；增加并发进程数可提升利用率（多道程序设计的度）</strong>。</p>
<p><strong>④ 踩分点</strong>
画准 I/O 与 CPU 并行的时间轴（I/O 不与 CPU 争 CPU）；算出空闲区间；给出利用率公式与数值；说明增加道数的作用与上限（内存、抖动）。</p>
<p><strong>⑤<span>易错</span></strong>
1. 把 I/O 时间也算进"CPU 忙碌"。
2. 误以为 I/O 期间进程仍在就绪队列（应在阻塞队列）。
3. 多道程序度提高利用率但有抖动拐点（见第四章工作集）。</p>
</section><section><h2><span>▾</span>三、同步与互斥</h2>
<h3>3.1 临界区四准则与每条被破坏的后果</h3>
<p><strong>① 定义与直观解释</strong>
临界区是访问临界资源的代码段。四准则是"什么样的互斥方案才算对"的判据，不是实现方法。</p>
<p><strong>② 四准则与被破坏后果</strong></p>
<div><table>
<thead>
<tr>
<th>准则</th>
<th>内容</th>
<th>被破坏的后果（实例）</th>
</tr>
</thead>
<tbody>
<tr>
<td>空闲让进</td>
<td>临界区空时必须让请求者进入</td>
<td>资源闲置、吞吐下降，严重时退化为串行</td>
</tr>
<tr>
<td>忙则等待</td>
<td>已有进程在临界区，其他必须等</td>
<td>数据竞争：两进程同时 <code>counter++</code> 丢更新</td>
</tr>
<tr>
<td>有限等待</td>
<td>请求后到能进入之间要有上界</td>
<td>某进程永久饥饿（如单纯"后来者优先"）</td>
</tr>
<tr>
<td>让权等待</td>
<td>等不到时应释放 CPU（不忙等）</td>
<td>自旋浪费 CPU，单核上自旋者可能霸占 CPU 使持有者无法运行</td>
</tr>
</tbody>
</table></div>
<p>推导"让权等待在单核上为什么是硬要求"：设单核，P0 持锁，P1 自旋等待。若 P1 自旋不主动让出且时间片未到，P0 得不到 CPU → 无法退出临界区 → P1 永远等不到 → <strong>死锁式活锁</strong>。多核上自旋才有意义：持有者真在另一个核上跑，短临界区自旋比两次上下文切换（约 1.4 μs）便宜。交叉点推导：若临界区平均长度 $L$ &lt; 切换成本 $T_{sw}$，自旋更优；$L&gt;T_{sw}$ 应阻塞。</p>
<p><strong>③ 正确框架</strong></p>
<pre class="code"><span>C</span><code><span>do</span> {
    entry_section();     <span>/* 申请：必须满足四准则 */</span>
    <span>/* critical section */</span>
    exit_section();      <span>/* 释放 */</span>
    <span>/* remainder section */</span>
} <span>while</span> (<span>1</span>);</code></pre>
<p><strong>④ 手算例题：检查四准则</strong></p>
<div><table>
<thead>
<tr>
<th>方案</th>
<th>空闲让进</th>
<th>忙则等待</th>
<th>有限等待</th>
<th>让权等待</th>
</tr>
</thead>
<tbody>
<tr>
<td>单标志法（turn）</td>
<td>✗</td>
<td>✓</td>
<td>✓</td>
<td>✗</td>
</tr>
<tr>
<td>双标志先检查</td>
<td>✓</td>
<td>✗</td>
<td>✓</td>
<td>✗</td>
</tr>
<tr>
<td>双标志后检查</td>
<td>✓</td>
<td>✓</td>
<td>✗</td>
<td>✗</td>
</tr>
<tr>
<td>Peterson</td>
<td>✓</td>
<td>✓</td>
<td>✓</td>
<td>✗</td>
</tr>
</tbody>
</table></div>
<p>反例表格（双标志先检查的交错）：</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>P0</th>
<th>P1</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td><code>while(flag[1]);</code> 读得 false</td>
<td>—</td>
<td>—</td>
</tr>
<tr>
<td>2</td>
<td>—</td>
<td><code>while(flag[0]);</code> 读得 false</td>
<td>—</td>
</tr>
<tr>
<td>3</td>
<td><code>flag[0]=true</code> 之前已被判定</td>
<td><code>flag[1]=true</code></td>
<td>两者都进入 → 破坏忙则等待</td>
</tr>
</tbody>
</table></div>
<p><strong>⑤<span>易错</span></strong>
1. "忙则等待"与"有限等待"不矛盾：前者是安全性（safety，坏事情不发生），后者是活性（liveness，好事情终发生）。
2. 让权等待是<strong>性能/效率</strong>准则，纯软件算法（Peterson）都做不到，必须靠硬件原语 + 阻塞机制。
3. 中断屏蔽满足前三条，但只适用于单核且不能在用户态使用。</p>
<p><strong>⑥<span>考法</span></strong>
选择题给代码问违反哪条准则；综合题要求"指出并修正"，踩分点：给出具体交错序列作为反例（只说"不安全"不得分）。</p>
<h3>3.2 Peterson 算法正确性证明</h3>
<p><strong>① 定义与直观解释</strong>
用一个 <code>turn</code> 变量表达"谦让"、用两个 <code>flag</code> 表达"意愿"，两进程互斥进入临界区。</p>
<p><strong>② 完整代码与三项证明</strong></p>
<pre class="code"><span>C</span><code><span>bool</span> flag[<span>2</span>] = {<span>false</span>, <span>false</span>};
<span>int</span> turn;
<span>void</span> enter(<span>int</span> i){            <span>/* i ∈ {0,1}, j = 1-i */</span>
    <span>int</span> j = <span>1</span> - i;
    flag[i] = <span>true</span>;           <span>/* ① 表明意愿 */</span>
    turn = j;                 <span>/* ② 谦让对方 */</span>
    <span>while</span> (flag[j] &amp;&amp; turn == j) ;   <span>/* ③ 等待 */</span>
}
<span>void</span> leave(<span>int</span> i){ flag[i] = <span>false</span>; }</code></pre>
<p><strong>互斥性证明</strong>（反证）：假设 P0、P1 同时在临界区。则最后执行 <code>turn=</code> 的那次写必然属于其中一个，设为 P0，即 P0 执行 <code>turn=1</code> 在 P1 执行 <code>turn=0</code> <strong>之前</strong>。P0 能进入，说明它在检查时 <code>flag[1]==false</code> 或 <code>turn!=1</code>；因 <code>turn</code> 被写成 1 且之后无他人改写（P1 的写在 P0 之前已发生），故 P0 进入必有 <code>flag[1]==false</code> 发生在 P1 的 <code>flag[1]=true</code> <strong>之前</strong>，即 P0 的检查在 P1 的 ① 之前。而 P1 进入时检查条件是 <code>flag[0]==false</code> 或 <code>turn!=0</code>：此时 <code>flag[0]</code> 已为 true（P0 的 ① 在 ③ 之前），且 <code>turn==0</code>（P1 最后写），两者都使 P1 必须等待 → 与"P1 已进入"矛盾。∎</p>
<p><strong>前进性证明</strong>：设 P0 在试图进入而 P1 在 remainder。<code>flag[1]==false</code> → P0 的循环条件立即为假 → 进入。若两者都想进，<code>turn</code> 只有一个值，被指向的那一方（假设 turn=1）则 P0 的条件 <code>flag[1]&amp;&amp;turn==1</code> 为假 → P0 进入，不会被"双方都谦让"卡死。∎</p>
<p><strong>有限等待证明</strong>：P0 已在 ② 写 <code>turn=1</code>。P1 至多进入临界区一次（之后 ④ 置 <code>flag[1]=false</code>，且 P1 若要再进必须重新写 <code>turn=0</code>，把优先权交回 P0）。故 P0 最多等 P1 一次临界区执行 → 等待有界。∎</p>
<p><strong>③ 变体：面包店算法（n 进程）</strong></p>
<pre class="code"><span>C</span><code><span>int</span> choosing[n] = {<span>0</span>}, number[n] = {<span>0</span>};
<span>void</span> lock(<span>int</span> i){
    choosing[i] = <span>1</span>;
    number[i] = <span>1</span> + max_number();
    choosing[i] = <span>0</span>;
    <span>for</span> (<span>int</span> k = <span>0</span>; k &lt; n; k++){
        <span>while</span> (choosing[k]) ;                    <span>/* 等待对方选号完成 */</span>
        <span>while</span> (number[k] &amp;&amp; (number[k] &lt; number[i] ||
              (number[k] == number[i] &amp;&amp; k &lt; i))) ;  <span>/* 号小者优先，号同按 id */</span>
    }
}
<span>void</span> unlock(<span>int</span> i){ number[i] = <span>0</span>; }</code></pre>
<p><strong>④ 手算例题：交错状态表</strong></p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>操作</th>
<th>flag[0]</th>
<th>flag[1]</th>
<th>turn</th>
<th>P0 条件</th>
<th>P1 条件</th>
<th>谁进</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>P0: flag[0]=T</td>
<td>T</td>
<td>F</td>
<td>–</td>
<td>–</td>
<td>–</td>
<td>–</td>
</tr>
<tr>
<td>2</td>
<td>P1: flag[1]=T</td>
<td>T</td>
<td>T</td>
<td>–</td>
<td>–</td>
<td>–</td>
<td>–</td>
</tr>
<tr>
<td>3</td>
<td>P0: turn=1</td>
<td>T</td>
<td>T</td>
<td>1</td>
<td>T&amp;&amp;T=<strong>T</strong> 等待</td>
<td>–</td>
<td>–</td>
</tr>
<tr>
<td>4</td>
<td>P1: turn=0</td>
<td>T</td>
<td>T</td>
<td>0</td>
<td>T&amp;&amp;F=<strong>F</strong></td>
<td>T&amp;&amp;T=<strong>T</strong> 等待</td>
<td><strong>P0 进</strong></td>
</tr>
<tr>
<td>5</td>
<td>P0: flag[0]=F</td>
<td>F</td>
<td>T</td>
<td>0</td>
<td>–</td>
<td>F&amp;&amp;…=<strong>F</strong></td>
<td><strong>P1 进</strong></td>
</tr>
</tbody>
</table></div>
<p>面包店算法同号排序表（number 相同按进程号）：</p>
<div><table>
<thead>
<tr>
<th>进程</th>
<th>number</th>
<th>判定</th>
</tr>
</thead>
<tbody>
<tr>
<td>P3</td>
<td>4</td>
<td>最小 → 进</td>
</tr>
<tr>
<td>P0</td>
<td>4</td>
<td>与 P3 同号，3&lt;0 假 → 等</td>
</tr>
<tr>
<td>P1</td>
<td>7</td>
<td>等</td>
</tr>
<tr>
<td>P2</td>
<td>7</td>
<td>与 P1 同号，1&lt;2 → P1 先</td>
</tr>
</tbody>
</table></div>
<p><strong>⑤<span>易错</span></strong>
1. Peterson <strong>只适用于 2 个进程</strong>；n 个进程需面包店算法或硬件原语。
2. <code>turn=j</code> 必须在 <code>flag[i]=true</code> <strong>之后</strong>，顺序颠倒会破坏互斥。
3. Peterson 靠忙等，违反让权等待，在单核 + 无抢占下仍会浪费整个 CPU。</p>
<p><strong>⑥<span>考法</span></strong>
综合题要求"证明互斥性"，踩分点：写出"最后写 turn 者"的先后关系、导出矛盾；只描述不证明不给满分。与计组联系：内存顺序（弱序 CPU 可能重排 flag 与 turn 的写，需内存屏障，见 3.5）。</p>
<h3>3.3 软件四种失败方案逐个分析</h3>
<p><strong>① 单标志法</strong></p>
<pre class="code"><span>C</span><code><span>int</span> turn = <span>0</span>;
<span>void</span> enter(<span>int</span> i){ <span>while</span> (turn != i) ; }   <span>/* i=0,1 */</span>
<span>void</span> leave(<span>int</span> i){ turn = <span>1</span> - i; }</code></pre>
<div><table>
<thead>
<tr>
<th>准则</th>
<th>满足?</th>
<th>反例</th>
</tr>
</thead>
<tbody>
<tr>
<td>忙则等待</td>
<td>✓</td>
<td>同一时刻只可能一个 turn 值</td>
</tr>
<tr>
<td>空闲让进</td>
<td>✗</td>
<td>turn=0 而 P0 已进入 remainder、P1 想进 → P1 被挡，临界区虽空</td>
</tr>
<tr>
<td>前进/有限等待</td>
<td>部分</td>
<td>严格交替，P0 连续两次请求需等 P1</td>
</tr>
</tbody>
</table></div>
<p><strong>② 双标志先检查（暴露法）</strong></p>
<pre class="code"><span>C</span><code><span>bool</span> flag[<span>2</span>] = {<span>false</span>,<span>false</span>};
<span>void</span> enter(<span>int</span> i){ <span>while</span> (flag[<span>1</span>-i]) ; flag[i] = <span>true</span>; }</code></pre>
<p>问题在"检查"与"上锁"<strong>不是原子</strong>，两进程可同时读到 false（见 3.1 表）→ 破坏忙则等待。</p>
<p><strong>③ 双标志后检查（谦让法）</strong></p>
<pre class="code"><span>C</span><code><span>void</span> enter(<span>int</span> i){ flag[i] = <span>true</span>; <span>while</span> (flag[<span>1</span>-i]) ; }</code></pre>
<p>修复了互斥，但两者同时置 true 后互相等 → <strong>死锁</strong>，双方都无限等待 → 破坏有限等待（也破坏空闲让进）。</p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>flag[0]</th>
<th>flag[1]</th>
<th>状态</th>
</tr>
</thead>
<tbody>
<tr>
<td>t1</td>
<td>T</td>
<td>F</td>
<td>P0 检查 flag[1]=F → 本可进</td>
</tr>
<tr>
<td>t2</td>
<td>T</td>
<td>T</td>
<td>P1 置 T；若交错发生在检查之间 → 两者都死等</td>
</tr>
</tbody>
</table></div>
<p><strong>④ Peterson = ③ + turn 谦让</strong>，补齐有限等待。</p>
<p><strong>⑤<span>易错</span></strong>
1. 方案②的错因是"检查与上锁之间有窗口"，不是"用了 bool"。
2. 方案③的死锁属于"活锁式忙等"，四准则里违反的是有限等待而非忙则等待。
3. 三种失败方案都忙等，均违反让权等待——<strong>纯软件互斥无法同时满足四准则</strong>（这是引入硬件原语与阻塞机制的动机）。</p>
<p><strong>⑥<span>考法</span></strong>
给四段代码要求逐条判四准则，踩分点：每个"不满足"必须配交错序列；能说出"②→③→Peterson 的演进逻辑"（先修互斥、再修饥饿）。</p>
<h3>3.4 硬件原子指令 TS/Swap 与中断屏蔽的适用边界</h3>
<p><strong>① 定义与直观解释</strong></p>
<pre class="code"><span>C</span><code><span>bool</span> TS(<span>bool</span> *lock){ <span>bool</span> old = *lock; *lock = <span>true</span>; <span>return</span> old; }  <span>/* 原子 */</span>
<span>void</span> Swap(<span>bool</span> *a, <span>bool</span> *b){ <span>bool</span> t=*a; *a=*b; *b=t; }              <span>/* 原子 */</span></code></pre>
<p><strong>② 实现与正确性、适用边界</strong></p>
<pre class="code"><span>C</span><code><span>/* TS 实现自旋锁 */</span>
<span>bool</span> lock_held = <span>false</span>;
<span>void</span> spin_lock(<span>void</span>){ <span>while</span> (TS(&amp;lock_held)) ; }   <span>/* 忙等 */</span>
<span>void</span> spin_unlock(<span>void</span>){ lock_held = <span>false</span>; }

<span>/* Swap 实现 */</span>
<span>bool</span> key = <span>true</span>;
<span>void</span> swap_lock(<span>void</span>){ <span>do</span> { Swap(&amp;key, &amp;lock_held); } <span>while</span> (key); }
<span>/* 进入时 key 被换回 false 表示原先未上锁 */</span>

<span>/* 中断屏蔽（单核专用） */</span>
<span>void</span> irq_lock(<span>void</span>){ cli(); }        <span>/* 只在内核态可用 */</span>
<span>void</span> irq_unlock(<span>void</span>){ sti(); }</code></pre>
<p>正确性：TS 的"读-改-写"在总线/缓存层原子，故两个处理器同时 TS 只有一个得到 old=false → 互斥成立。有限等待：朴素自旋<strong>不保证</strong>（无排队），需用 ticket lock 修复：</p>
<pre class="code"><span>C</span><code><span>struct</span> ticket { <span>unsigned</span> next, owner; };
<span>void</span> tlock(<span>struct</span> ticket *t){
    <span>unsigned</span> my = atomic_fetch_add(&amp;t-&gt;next, <span>1</span>);
    <span>while</span> (t-&gt;owner != my) ;         <span>/* 按号排队 → 公平 */</span>
}
<span>void</span> tunlock(<span>struct</span> ticket *t){ t-&gt;owner++; }</code></pre>
<p>适用边界表：</p>
<div><table>
<thead>
<tr>
<th>机制</th>
<th>单核</th>
<th>多核</th>
<th>用户态可用</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>中断屏蔽</td>
<td>✓</td>
<td>✗</td>
<td>✗</td>
<td>多核上关本核中断挡不住他核访问</td>
</tr>
<tr>
<td>TS/Swap 自旋</td>
<td>✓</td>
<td>✓</td>
<td>✓</td>
<td>短临界区；长临界区浪费 CPU</td>
</tr>
<tr>
<td>带阻塞的锁</td>
<td>✓</td>
<td>✓</td>
<td>✓</td>
<td>临界区长/可能睡眠时必需</td>
</tr>
</tbody>
</table></div>
<p>推导中断屏蔽在多核失效：临界资源在共享内存，P1 在核 0 关中断进入，核 1 上的 P2 并未关中断，仍可访问同一变量 → 互斥失效。故多核必须靠<strong>原子指令 + 缓存一致性协议</strong>（锁变量所在缓存行独占）。</p>
<p><strong>③ 使用模板</strong></p>
<pre class="code"><span>C</span><code><span>/* 短临界区、不能睡眠（如中断上下文） */</span>
spin_lock(&amp;s);  <span>/* 临界区 */</span>  spin_unlock(&amp;s);
<span>/* 长临界区/可能睡眠 */</span>
down(&amp;sem);     <span>/* 临界区（可阻塞） */</span> up(&amp;sem);</code></pre>
<p><strong>④ 手算例题：自旋开销与 ticket 排队</strong></p>
<p>4 核，临界区长 200 ns，上下文切换 1.4 μs，切换两次共 2.8 μs。</p>
<div><table>
<thead>
<tr>
<th>方案</th>
<th>等待者代价</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>自旋</td>
<td>平均等 $1.5\times200=300$ ns</td>
<td>小于 2.8 μs → 自旋划算</td>
</tr>
<tr>
<td>阻塞</td>
<td>2.8 μs + 调度延迟</td>
<td>本例不划算</td>
</tr>
</tbody>
</table></div>
<p>若临界区改为 10 μs：自旋平均等 15 μs &gt; 2.8 μs → <strong>应阻塞</strong>。</p>
<p>Ticket lock 公平性表（3 线程同时请求）：</p>
<div><table>
<thead>
<tr>
<th>线程</th>
<th>取得 my</th>
<th>owner 序列</th>
<th>实际进入顺序</th>
</tr>
</thead>
<tbody>
<tr>
<td>T2</td>
<td>0</td>
<td>0→1</td>
<td>第 1</td>
</tr>
<tr>
<td>T0</td>
<td>1</td>
<td>1→2</td>
<td>第 2</td>
</tr>
<tr>
<td>T1</td>
<td>2</td>
<td>2→3</td>
<td>第 3</td>
</tr>
</tbody>
</table></div>
<p>朴素 TS 无排队，可能被同一核反复抢到（锁持有者释放后立刻重抢），造成饥饿。</p>
<p><strong>⑤<span>易错</span></strong>
1. "TS 指令实现互斥满足让权等待"——<strong>错</strong>，它忙等。
2. 中断屏蔽能保证互斥的前提是"临界区只被中断处理程序和本进程访问"且<strong>单处理机</strong>。
3. 自旋锁持有时<strong>不能睡眠/调用可能阻塞的函数</strong>，否则持有者睡了、等待者烧 CPU。</p>
<p><strong>⑥【跨章】<span>考法</span></strong>
与计组：缓存一致性（MESI）保证原子指令的独占性、<code>lock</code> 前缀锁总线或缓存行、TSO 下原子指令自带屏障。综合题给临界区长度与切换成本要求选型，踩分点：算期望等待、与切换成本比较、给出条件式结论。</p>
<h3>3.5 内存屏障与乱序执行<span>补充</span></h3>
<p><strong>① 定义与直观解释</strong>
编译器与 CPU 都会重排访存以提升性能。单线程不可观察，多线程下会破坏"我以为的顺序"，于是需要屏障显式约束顺序。</p>
<p><strong>② 四类屏障与 Peterson 失效推导</strong></p>
<div><table>
<thead>
<tr>
<th>屏障</th>
<th>语义</th>
</tr>
</thead>
<tbody>
<tr>
<td>LoadLoad</td>
<td>之前的读先于之后的读</td>
</tr>
<tr>
<td>StoreStore</td>
<td>之前的写先于之后的写</td>
</tr>
<tr>
<td>LoadStore</td>
<td>读先于之后的写</td>
</tr>
<tr>
<td>StoreLoad</td>
<td>写先于之后的读（最贵，常需排空 store buffer）</td>
</tr>
</tbody>
</table></div>
<p>Peterson 在弱序机上为何失效：<code>flag[i]=true; turn=j;</code> 两句若被重排为先写 turn，则两个进程都可能看到对方 flag=false 而同时进入。修复：在 <code>flag[i]=true</code> 后插 <strong>StoreStore</strong>（甚至 StoreLoad）屏障。</p>
<p>** Dekker/Peterson 正确版 **：</p>
<pre class="code"><span>C</span><code><span>void</span> enter(<span>int</span> i){
    flag[i] = <span>true</span>;
    atomic_thread_fence(memory_order_seq_cst);  <span>/* 阻止 flag/turn 写重排 */</span>
    turn = <span>1</span> - i;
    atomic_thread_fence(memory_order_seq_cst);
    <span>while</span> (flag[<span>1</span>-i] &amp;&amp; turn == <span>1</span>-i) ;
}</code></pre>
<p><strong>双重检查锁定的经典 bug</strong>：</p>
<pre class="code"><span>C</span><code><span>if</span> (p == <span>NULL</span>) {            <span>/* 第一次检查（无锁） */</span>
    lock(&amp;m);
    <span>if</span> (p == <span>NULL</span>) {
        p = <span>malloc</span>(<span>sizeof</span> *p);   <span>/* ① 分配 */</span>
        init(p);                 <span>/* ② 初始化 */</span>
        <span>/* 弱序下 ② 可能被看到晚于 ③ */</span>
        atomic_store_explicit(&amp;p, p, memory_order_release); <span>/* ③ 发布 */</span>
    }
    unlock(&amp;m);
}
<span>/* 读者 */</span>
q = atomic_load_explicit(&amp;p, memory_order_acquire);  <span>/* acquire 配对 */</span>
<span>if</span> (q) use(q);</code></pre>
<p>若无 release/acquire，另一线程可能看到"非空但未初始化"的指针。</p>
<p><strong>③ 用屏障实现简单自旋锁</strong></p>
<pre class="code"><span>C</span><code><span>void</span> lock(atomic_int *l){
    <span>while</span> (atomic_exchange_explicit(l, <span>1</span>, memory_order_acquire)) ;
}
<span>void</span> unlock(atomic_int *l){
    atomic_store_explicit(l, <span>0</span>, memory_order_release);
}</code></pre>
<p><strong>④ 手算例题：store buffer 导致的可见性延迟</strong></p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>核 0</th>
<th>核 1</th>
<th>观察到的 x,y</th>
</tr>
</thead>
<tbody>
<tr>
<td>t1</td>
<td>x=1（进 store buffer）</td>
<td>y=1（进 store buffer）</td>
<td>0,0</td>
</tr>
<tr>
<td>t2</td>
<td>读 y → 0</td>
<td>读 x → 0</td>
<td>两者都认为对方没写</td>
</tr>
<tr>
<td>t3</td>
<td>buffer 刷出</td>
<td>buffer 刷出</td>
<td>1,1</td>
</tr>
</tbody>
</table></div>
<p>这正是"两者都进临界区"的硬件成因。插入 <code>mfence</code> 后要求 store buffer 排空再执行后续读，表变为：</p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>核 0</th>
<th>观察到的 y</th>
</tr>
</thead>
<tbody>
<tr>
<td>t1</td>
<td>x=1; mfence</td>
<td>—</td>
</tr>
<tr>
<td>t2</td>
<td>读 y</td>
<td>必为 1（因 t1 已全局可见才可能轮到读）</td>
</tr>
</tbody>
</table></div>
<p><strong>⑤<span>易错</span></strong>
1. <code>volatile</code> 在 C 中<strong>不是</strong>原子也<strong>不是</strong>屏障（不保证原子性与顺序），不能用于互斥。
2. 屏障只约束顺序，不提供原子性；原子指令在主流架构上自带屏障，但 <code>memory_order_relaxed</code> 不约束顺序。
3. x86 TSO 只允许"读重排到老写之前"一种乱序，故 StoreStore/LoadLoad/LoadStore 天然满足，只需防 StoreLoad——但不能据此写可移植代码。</p>
<p><strong>⑥【跨章】<span>考法</span></strong>
与计组：store buffer、失效队列、MESI、ROB 按序提交。综合题给两线程赋值与打印，问可能输出集合（如 <code>0,0</code> 是否可能），踩分点：说明 store buffer 与重排、列全部可能输出、给出加屏障后的变化。</p>
<h3>3.6 锁、信号量、条件变量、管程全对比</h3>
<p><strong>① 对比表</strong></p>
<div><table>
<thead>
<tr>
<th>机制</th>
<th>状态</th>
<th>能做的同步</th>
<th>是否阻塞</th>
<th>典型使用</th>
</tr>
</thead>
<tbody>
<tr>
<td>互斥锁 mutex</td>
<td>二值所有权</td>
<td>仅互斥</td>
<td>是</td>
<td>保护共享数据</td>
</tr>
<tr>
<td>自旋锁</td>
<td>二值</td>
<td>仅互斥</td>
<td>否（忙等）</td>
<td>中断上下文、极短临界区</td>
</tr>
<tr>
<td>读写锁</td>
<td>读者计数 + 写独占</td>
<td>读共享/写独占</td>
<td>是</td>
<td>读多写少</td>
</tr>
<tr>
<td>信号量</td>
<td>整型计数 + 队列</td>
<td>互斥 + 同步</td>
<td>是</td>
<td>前趋关系、资源计数</td>
</tr>
<tr>
<td>条件变量</td>
<td>与 mutex 绑定</td>
<td>条件等待</td>
<td>是</td>
<td>复杂条件（需 while 重检）</td>
</tr>
<tr>
<td>管程</td>
<td>封装 + 条件队列</td>
<td>结构化互斥与同步</td>
<td>是</td>
<td>高层抽象（Java synchronized）</td>
</tr>
</tbody>
</table></div>
<p><strong>② 记录型信号量完整实现与正确性</strong></p>
<pre class="code"><span>C</span><code><span>typedef</span> <span>struct</span> { <span>int</span> value; <span>struct</span> queue q; } semaphore;
<span>void</span> wait(semaphore *s){          <span>/* P 操作 */</span>
    s-&gt;value--;
    <span>if</span> (s-&gt;value &lt; <span>0</span>) { enqueue(&amp;s-&gt;q, cur); block(cur); }
}
<span>void</span> signal(semaphore *s){        <span>/* V 操作 */</span>
    s-&gt;value++;
    <span>if</span> (s-&gt;value &lt;= <span>0</span>) { <span>struct</span> pcb *p = dequeue(&amp;s-&gt;q); wakeup(p); }
}</code></pre>
<p>不变量：<code>value ≥ 0</code> 时表示<strong>可用资源数</strong>；<code>value &lt; 0</code> 时 <code>|value|</code> = <strong>等待队列中的进程数</strong>。推导：初始 <code>value=k</code>，连续 $m$ 次 wait 后 $value=k-m$；若 $m&gt;k$ 则第 $k+1$ 起阻塞，阻塞数 $=m-k=|k-m|$。∎</p>
<p>互斥用法：<code>value=1</code>，同时至多一人进入（第一次 wait 后 value=0，第二人 wait 后 −1 阻塞）。同步用法：<code>value=0</code>，先 V 后 P 才能通过（前趋关系 $S_1\to S_2$：在 $S_1$ 后 <code>signal(s)</code>，$S_2$ 前 <code>wait(s)</code>）。</p>
<p><strong>③ 完整 API 使用范式</strong></p>
<pre class="code"><span>C</span><code>pthread_mutex_t m; pthread_cond_t cv; <span>int</span> ready = <span>0</span>;
<span>/* 等待方：必须用 while，不能用 if */</span>
pthread_mutex_lock(&amp;m);
<span>while</span> (!ready) pthread_cond_wait(&amp;cv, &amp;m);   <span>/* 原子地释放 m 并睡眠，返回时重新持有 m */</span>
pthread_mutex_unlock(&amp;m);
<span>/* 通知方 */</span>
pthread_mutex_lock(&amp;m);
ready = <span>1</span>;
pthread_cond_signal(&amp;cv);      <span>/* 唤醒一个；broadcast 唤醒全部 */</span>
pthread_mutex_unlock(&amp;m);</code></pre>
<p><code>while</code> 而非 <code>if</code> 的三个理由：① spurious wakeup（伪唤醒）②signal 不保留状态（信号到达时无人等就丢失）③多消费者竞争后条件可能已被别人改掉。</p>
<p>读写锁伪代码（读者优先）：</p>
<pre class="code"><span>C</span><code><span>int</span> rc = <span>0</span>; semaphore mutex = {<span>1</span>,{<span>0</span>}}, wrt = {<span>1</span>,{<span>0</span>}};
<span>void</span> reader(<span>void</span>){ wait(&amp;mutex); <span>if</span> (++rc == <span>1</span>) wait(&amp;wrt); signal(&amp;mutex);
                   <span>/* 读 */</span>      wait(&amp;mutex); <span>if</span> (--rc == <span>0</span>) signal(&amp;wrt); signal(&amp;mutex); }
<span>void</span> writer(<span>void</span>){ wait(&amp;wrt); <span>/* 写 */</span> signal(&amp;wrt); }</code></pre>
<p><strong>④ 手算例题：信号量值演化</strong></p>
<p>初始 <code>mutex=1</code>，4 个进程依次 wait：</p>
<div><table>
<thead>
<tr>
<th>事件</th>
<th>value</th>
<th>队列</th>
<th>含义</th>
</tr>
</thead>
<tbody>
<tr>
<td>初值</td>
<td>1</td>
<td>–</td>
<td>1 个可用</td>
</tr>
<tr>
<td>P1 wait</td>
<td>0</td>
<td>–</td>
<td>P1 进入</td>
</tr>
<tr>
<td>P2 wait</td>
<td>−1</td>
<td>[P2]</td>
<td>1 人等</td>
</tr>
<tr>
<td>P3 wait</td>
<td>−2</td>
<td>[P2,P3]</td>
<td>2 人等</td>
</tr>
<tr>
<td>P4 wait</td>
<td>−3</td>
<td>[P2,P3,P4]</td>
<td>3 人等</td>
</tr>
<tr>
<td>P1 signal</td>
<td>−2</td>
<td>[P3,P4]</td>
<td>唤醒 P2（FCFS）</td>
</tr>
<tr>
<td>P2 signal</td>
<td>−1</td>
<td>[P4]</td>
<td>—</td>
</tr>
<tr>
<td>P3 signal</td>
<td>0</td>
<td>–</td>
<td>—</td>
</tr>
<tr>
<td>P4 signal</td>
<td>1</td>
<td>–</td>
<td>回到初值</td>
</tr>
</tbody>
</table></div>
<p><strong>⑤<span>易错</span></strong>
1. <code>wait</code>/<code>signal</code> 顺序颠倒会死锁；同一进程连续两次 <code>wait</code> 同一互斥量（非递归锁）自死锁。
2. <code>signal</code> 唤醒谁由实现决定（一般 FIFO），<strong>不能依赖具体进程</strong>；把 <code>signal</code> 写在临界区内外影响性能但不影响正确性（记录型下）。
3. 条件变量<strong>没有记忆</strong>：先 signal 后 wait 会永久丢失唤醒，必须用状态变量 + while。
4. 整型信号量的忙等版本（只 <code>while(s&lt;=0);</code>）违反让权等待。</p>
<p><strong>⑥<span>考法</span></strong>
给初始 value 与操作序列问最终值、队列长度、谁被唤醒；综合题要求用信号量描述前趋图，踩分点：每条边一个信号量、初值 0、源点后 V、汇点前 P、指出死锁可能（P 的顺序）。</p>
<h3>3.7 管程：Hoare 与 MESA 语义差异</h3>
<p><strong>① 定义与直观解释</strong>
管程把共享数据、操作、初始化、条件变量封装起来，保证<strong>任一时刻只有一个进程在管程内</strong>（互斥由编译器/运行时自动保证），程序员只需处理条件同步。</p>
<p><strong>② 两种语义差异与推导</strong></p>
<div><table>
<thead>
<tr>
<th>语义</th>
<th>signal 后</th>
<th>被唤醒者运行时条件是否必真</th>
<th>需要重检条件</th>
</tr>
</thead>
<tbody>
<tr>
<td>Hoare</td>
<td>唤醒者立即让出管程，被唤醒者<strong>立刻</strong>运行</td>
<td>必真（因之间无人能改状态）</td>
<td>不需要（可用 if）</td>
</tr>
<tr>
<td>MESA</td>
<td>唤醒者继续，被唤醒者进<strong>就绪</strong>队列</td>
<td>可能已被别人改变</td>
<td><strong>必须 while 重检</strong></td>
</tr>
</tbody>
</table></div>
<p>推导：MESA 下 signal 只是"提示"，唤醒者可能继续修改共享变量，甚至另一个线程先进入管程抢走资源，故条件可能再次为假 → 必须循环重检。Hoare 语义实现复杂（需要额外切换与"紧急队列"），且 signal 必须放在过程末尾附近；MESA 实现简单、吞吐更好，是现实系统（Java、Pthreads 条件变量）采用的语义。</p>
<p><strong>③ 管程代码（MESA 风格）</strong></p>
<pre class="code"><span>C</span><code>monitor BoundedBuffer {
    <span>int</span> buf[N], in = <span>0</span>, out = <span>0</span>, cnt = <span>0</span>;
    condition not_empty, not_full;
    <span>void</span> put(<span>int</span> x){
        <span>while</span> (cnt == N) wait(not_full);     <span>/* MESA：必须 while */</span>
        buf[in] = x; in = (in+<span>1</span>) % N; cnt++;
        signal(not_empty);
    }
    <span>int</span> get(<span>void</span>){
        <span>while</span> (cnt == <span>0</span>) wait(not_empty);
        <span>int</span> x = buf[out]; out = (out+<span>1</span>) % N; cnt--;
        signal(not_full);
        <span>return</span> x;
    }
}</code></pre>
<p><code>wait(c)</code> 语义：释放管程互斥 → 睡眠 → 被唤醒后<strong>重新获取</strong>管程互斥才返回。</p>
<p><strong>④ 手算例题：MESA 下 if 的错误</strong></p>
<p>缓冲 N=1，初始空。T1、T2 为消费者，T3 为生产者。</p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>事件</th>
<th>cnt</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>t1</td>
<td>T1 get：cnt=0 → wait(not_empty)</td>
<td>0</td>
<td>T1 睡</td>
</tr>
<tr>
<td>t2</td>
<td>T2 get：cnt=0 → wait(not_empty)</td>
<td>0</td>
<td>T2 睡</td>
</tr>
<tr>
<td>t3</td>
<td>T3 put：放入 1 项，cnt=1，signal(not_empty)</td>
<td>1</td>
<td>唤醒 T1（进就绪）</td>
</tr>
<tr>
<td>t4</td>
<td><strong>T4（新消费者）进入管程</strong>，cnt=1 → 取走，cnt=0</td>
<td>0</td>
<td>抢先</td>
</tr>
<tr>
<td>t5</td>
<td>T1 获得管程，若用 <strong>if</strong> 则不再检查 → 从空缓冲取</td>
<td>0</td>
<td><strong>错误</strong>：读到脏数据</td>
</tr>
<tr>
<td>t5'</td>
<td>若用 <strong>while</strong> → 再判 cnt==0 → 继续 wait</td>
<td>0</td>
<td>正确</td>
</tr>
</tbody>
</table></div>
<p><strong>⑤<span>易错</span></strong>
1. 管程的互斥是<strong>自动</strong>的，程序员不能再在管程内加信号量做互斥（会死锁）。
2. Hoare 的 <code>signal</code> 若无等待者则什么也不做（不计数）；信号量会保留计数——<strong>条件变量无记忆，信号量有记忆</strong>，这是二者本质差异。
3. "管程只能有一个条件变量"错，可有多个；Java 的 <code>synchronized</code>/<code>wait</code>/<code>notifyAll</code> 就是单条件变量的 MESA 管程。</p>
<p><strong>⑥【跨章】<span>考法</span></strong>
与数据结构：条件队列即等待队列（链表）。综合题常要求"用管程解决某问题"或"指出 MESA 下 if 的错误并给出交错"，踩分点：写出 while、说明抢占窗口、给出具体交错序列。</p>
<h3>3.8 经典同步问题（一）：生产者—消费者与多生产者多消费者</h3>
<p><strong>① 定义与直观解释</strong>
有界缓冲：生产者不能往满的放，消费者不能从空的取；多生产者多消费者还要在同类之间互斥访问缓冲结构。</p>
<p><strong>② 信号量设置表</strong></p>
<div><table>
<thead>
<tr>
<th>信号量</th>
<th>初值</th>
<th>含义</th>
</tr>
</thead>
<tbody>
<tr>
<td>mutex</td>
<td>1</td>
<td>缓冲互斥</td>
</tr>
<tr>
<td>empty</td>
<td>N</td>
<td>空槽数</td>
</tr>
<tr>
<td>full</td>
<td>0</td>
<td>有数据的槽数</td>
</tr>
</tbody>
</table></div>
<p><strong>③ 完整 C 伪代码</strong></p>
<pre class="code"><span>C</span><code>#define N <span>8</span>
semaphore mutex = {<span>1</span>,{<span>0</span>}}, empty = {N,{<span>0</span>}}, full = {<span>0</span>,{<span>0</span>}};
<span>int</span> buf[N], in = <span>0</span>, out = <span>0</span>;
<span>void</span> producer(<span>int</span> item){
    wait(&amp;empty);          <span>/* 先申请资源，再申请互斥：避免与消费者形成环路 */</span>
    wait(&amp;mutex);
    buf[in] = item; in = (in + <span>1</span>) % N;
    signal(&amp;mutex);
    signal(&amp;full);
}
<span>int</span> consumer(<span>void</span>){
    <span>int</span> x;
    wait(&amp;full);
    wait(&amp;mutex);
    x = buf[out]; out = (out + <span>1</span>) % N;
    signal(&amp;mutex);
    signal(&amp;empty);
    <span>return</span> x;
}</code></pre>
<p><strong>④ 正确性推演表（N=2，P 生产 3 个，C 消费 2 个）</strong></p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>操作</th>
<th>empty</th>
<th>full</th>
<th>mutex</th>
<th>in/out</th>
<th>缓冲内容</th>
</tr>
</thead>
<tbody>
<tr>
<td>初值</td>
<td>–</td>
<td>2</td>
<td>0</td>
<td>1</td>
<td>0/0</td>
<td>[_, _]</td>
</tr>
<tr>
<td>1</td>
<td>P1 wait(empty)</td>
<td>1</td>
<td>0</td>
<td>1</td>
<td>–</td>
<td>–</td>
</tr>
<tr>
<td>2</td>
<td>P1 wait(mutex)</td>
<td>1</td>
<td>0</td>
<td>0</td>
<td>–</td>
<td>–</td>
</tr>
<tr>
<td>3</td>
<td>P1 放入 A</td>
<td>1</td>
<td>0</td>
<td>0</td>
<td>in=1</td>
<td>[A,_]</td>
</tr>
<tr>
<td>4</td>
<td>P1 signal(mutex),signal(full)</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>–</td>
<td>[A,_]</td>
</tr>
<tr>
<td>5</td>
<td>P2 放入 B</td>
<td>0</td>
<td>2</td>
<td>1</td>
<td>in=0</td>
<td>[A,B]</td>
</tr>
<tr>
<td>6</td>
<td>P3 wait(empty) → <strong>−1，阻塞</strong></td>
<td>−1</td>
<td>2</td>
<td>1</td>
<td>–</td>
<td>满，P3 睡</td>
</tr>
<tr>
<td>7</td>
<td>C1 wait(full)=1，取 A</td>
<td>0</td>
<td>1</td>
<td>1</td>
<td>out=1</td>
<td>[_,B]</td>
</tr>
<tr>
<td>8</td>
<td>C1 signal(empty) → 唤醒 P3</td>
<td>0</td>
<td>1</td>
<td>1</td>
<td>–</td>
<td>—</td>
</tr>
<tr>
<td>9</td>
<td>P3 放入 C（in=1）</td>
<td>0</td>
<td>2</td>
<td>1</td>
<td>in=0</td>
<td>[C,B]</td>
</tr>
<tr>
<td>10</td>
<td>C2 取 B，C3 wait(full) 阻塞</td>
<td>1</td>
<td>−1</td>
<td>1</td>
<td>out=0</td>
<td>[C,_]</td>
</tr>
</tbody>
</table></div>
<p>不变量校验：<code>empty+full == N</code> 恒成立（2）；<code>in-out mod N == full</code>（步骤 9：in=0,out=1 → (−1 mod 2)=1=full ✓）。</p>
<p><strong>多生产者多消费者</strong>的额外点：同类之间靠 mutex 互斥；若把 <code>wait(mutex)</code> 放在 <code>wait(empty)</code> 之前，则生产者持锁等空槽、消费者需锁才能腾空槽 → <strong>死锁</strong>（环路等待）。表中步骤 6 若顺序颠倒将出现 mutex 被 P3 持有、C1 无法进临界区。</p>
<p><strong>⑤<span>易错</span></strong>
1. 先 P(mutex) 后 P(empty) 死锁；顺序必须是"资源信号量在前，互斥信号量在后"。
2. <code>signal</code> 顺序无所谓正确性但影响调度效率。
3. N=1 时可省 mutex（缓冲本身即互斥），但写成通用形式更稳。</p>
<p><strong>⑥<span>考法</span></strong>
变式：多个生产者在放之前需"同类排队"，把 mutex 拆成 <code>pmutex</code>/<code>cmutex</code> 提升并发。综合题给 N 与操作序列问阻塞集合，踩分点：维护三元组 (empty, full, mutex) 与队列、验证不变量。</p>
<h3>3.9 经典同步问题（二）：读者—写者三优先</h3>
<p><strong>① 定义与直观解释</strong>
同一文件：多读者可并发，写者必须独占。三种策略决定"读者到、写者等、新人来"时谁优先。</p>
<p><strong>② 三策略信号量表</strong></p>
<div><table>
<thead>
<tr>
<th>策略</th>
<th>信号量</th>
<th>初值</th>
<th>特点</th>
</tr>
</thead>
<tbody>
<tr>
<td>读者优先</td>
<td>wrt, mutex, rc</td>
<td>1,1,0</td>
<td>写者可能<strong>饿死</strong></td>
</tr>
<tr>
<td>写者优先</td>
<td>wrt, mutex, rmutex, rc, wc</td>
<td>1,1,1,0,0</td>
<td>读者可能饥饿</td>
</tr>
<tr>
<td>公平（读写同权）</td>
<td>queue, wrt, mutex, rc</td>
<td>1,1,1,0</td>
<td>先来先服务，无饥饿</td>
</tr>
</tbody>
</table></div>
<p><strong>③ 完整伪代码</strong></p>
<pre class="code"><span>C</span><code><span>/* 读者优先 */</span>
<span>int</span> rc = <span>0</span>; semaphore mutex = {<span>1</span>,{<span>0</span>}}, wrt = {<span>1</span>,{<span>0</span>}};
<span>void</span> reader_rf(<span>void</span>){
    wait(&amp;mutex);  <span>if</span> (++rc == <span>1</span>) wait(&amp;wrt);  signal(&amp;mutex);
    <span>/* 读 */</span>
    wait(&amp;mutex);  <span>if</span> (--rc == <span>0</span>) signal(&amp;wrt); signal(&amp;mutex);
}
<span>void</span> writer_rf(<span>void</span>){ wait(&amp;wrt); <span>/* 写 */</span> signal(&amp;wrt); }

<span>/* 写者优先：读者也要先过 wc 门槛 */</span>
<span>int</span> rc = <span>0</span>, wc = <span>0</span>;
semaphore wrt={<span>1</span>,{<span>0</span>}}, mutex={<span>1</span>,{<span>0</span>}}, rmutex={<span>1</span>,{<span>0</span>}}, q={<span>1</span>,{<span>0</span>}};
<span>void</span> reader_wf(<span>void</span>){
    wait(&amp;q); wait(&amp;rmutex); <span>if</span> (++rc == <span>1</span>) wait(&amp;wrt); signal(&amp;rmutex); signal(&amp;q);
    <span>/* 读 */</span>
    wait(&amp;rmutex); <span>if</span> (--rc == <span>0</span>) signal(&amp;wrt); signal(&amp;rmutex);
}
<span>void</span> writer_wf(<span>void</span>){
    wait(&amp;rmutex); <span>if</span> (++wc == <span>1</span>) wait(&amp;q); signal(&amp;rmutex);
    wait(&amp;wrt); <span>/* 写 */</span> signal(&amp;wrt);
    wait(&amp;rmutex); <span>if</span> (--wc == <span>0</span>) signal(&amp;q); signal(&amp;rmutex);
}

<span>/* 公平：用 queue 把后来者挡在门外，保证到达顺序 */</span>
<span>void</span> reader_fair(<span>void</span>){
    wait(&amp;queue); wait(&amp;mutex);
    wait(&amp;rmutex); <span>if</span> (++rc == <span>1</span>) wait(&amp;wrt); signal(&amp;rmutex);
    signal(&amp;mutex); signal(&amp;queue);
    <span>/* 读 */</span>
    wait(&amp;rmutex); <span>if</span> (--rc == <span>0</span>) signal(&amp;wrt); signal(&amp;rmutex);
}
<span>void</span> writer_fair(<span>void</span>){
    wait(&amp;queue); wait(&amp;wrt); signal(&amp;queue);
    <span>/* 写 */</span>
    signal(&amp;wrt);
}</code></pre>
<p><strong>④ 写者优先状态推演（R 表读者，W 写者）</strong></p>
<p>场景：R1 正在读 → W1 到达 → R2 到达。</p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>事件</th>
<th>rc</th>
<th>wc</th>
<th>wrt</th>
<th>q</th>
<th>谁在运行</th>
</tr>
</thead>
<tbody>
<tr>
<td>t1</td>
<td>R1 进入</td>
<td>1</td>
<td>0</td>
<td>0（被读者占）</td>
<td>1</td>
<td>R1 读</td>
</tr>
<tr>
<td>t2</td>
<td>W1 到：wc=1 → wait(q) 成功（q=0），再 wait(wrt) 阻塞</td>
<td>1</td>
<td>1</td>
<td>0</td>
<td>0</td>
<td>R1 读，W1 等</td>
</tr>
<tr>
<td>t3</td>
<td>R2 到：wait(q) → <strong>阻塞</strong>（q=0）</td>
<td>1</td>
<td>1</td>
<td>0</td>
<td>0</td>
<td>只有 R1</td>
</tr>
<tr>
<td>t4</td>
<td>R1 结束：rc=0 → signal(wrt) → 唤醒 W1</td>
<td>0</td>
<td>1</td>
<td>0</td>
<td>0</td>
<td>W1 写</td>
</tr>
<tr>
<td>t5</td>
<td>W1 结束：wc=0 → signal(q) → 唤醒 R2</td>
<td>0</td>
<td>0</td>
<td>1</td>
<td>1</td>
<td>R2 读</td>
</tr>
</tbody>
</table></div>
<p>对比读者优先：t3 时 R2 会直接进入（rc=2），W1 只要读者不断就来不了 → <strong>写者饥饿</strong>。</p>
<p>计数器账（读者优先，5 读者连续到达，1 写者等待）：</p>
<div><table>
<thead>
<tr>
<th>顺序</th>
<th>rc</th>
<th>wrt</th>
</tr>
</thead>
<tbody>
<tr>
<td>R1..R5 全进</td>
<td>5</td>
<td>0</td>
</tr>
<tr>
<td>W1 在 wrt 上等</td>
<td>5</td>
<td>−1（队列 1 人）</td>
</tr>
<tr>
<td>读者全部离开后</td>
<td>0</td>
<td>1 → 唤醒 W1</td>
</tr>
</tbody>
</table></div>
<p><strong>⑤<span>易错</span></strong>
1. 读者优先中 <code>if (++rc==1) wait(&amp;wrt)</code> 必须在 <code>mutex</code> 内，否则 rc 有竞争。
2. "写者优先"实现里如果读者不经过 <code>q</code> 门槛，就退化成读者优先。
3. 公平方案的 <code>queue</code> 是<strong>二元互斥</strong>，不是计数信号量；把它写成初值 N 会破坏顺序。</p>
<p><strong>⑥<span>考法</span></strong>
给策略名要求写伪代码并说明谁会饥饿；综合题给到达序列问执行顺序（如上表），踩分点：逐次更新 rc/wc/信号量值、写出阻塞队列、给出最终执行顺序与饥饿判断。</p>
<h3>3.10 经典同步问题（三）：哲学家进餐三方案</h3>
<p><strong>① 定义与直观解释</strong>
5 哲学家，每人需左右两只筷子。朴素方案（先左后右）会<strong>死锁</strong>：同时拿起左筷，人人等右筷。</p>
<p><strong>② 三方案对比</strong></p>
<div><table>
<thead>
<tr>
<th>方案</th>
<th>做法</th>
<th>破坏的条件</th>
<th>代价</th>
</tr>
</thead>
<tbody>
<tr>
<td>限制人数</td>
<td>最多 4 人同时拿筷（信号量初值 4）</td>
<td>破坏"循环等待/占有且等待"</td>
<td>并发度降 1</td>
</tr>
<tr>
<td>奇偶序</td>
<td>奇号先左后右，偶号先右后左</td>
<td>破坏循环等待</td>
<td>无额外代价</td>
</tr>
<tr>
<td>原子取双筷</td>
<td>用 mutex 保护"同时取两只"</td>
<td>破坏占有且等待</td>
<td>取筷临界区串行</td>
</tr>
</tbody>
</table></div>
<p><strong>③ 完整代码</strong></p>
<pre class="code"><span>C</span><code>#define N <span>5</span>
semaphore chop[N] = {[<span>0</span> ... N-<span>1</span>] = {<span>1</span>,{<span>0</span>}}};

<span>/* 方案 1：限制同时就餐人数 */</span>
semaphore seat = {N-<span>1</span>,{<span>0</span>}};
<span>void</span> philo1(<span>int</span> i){
    <span>while</span> (<span>1</span>){
        think();
        wait(&amp;seat);
        wait(&amp;chop[i]); wait(&amp;chop[(i+<span>1</span>)%N]);
        eat();
        signal(&amp;chop[(i+<span>1</span>)%N]); signal(&amp;chop[i]);
        signal(&amp;seat);
    }
}

<span>/* 方案 2：奇偶顺序 */</span>
<span>void</span> philo2(<span>int</span> i){
    <span>int</span> l = i, r = (i+<span>1</span>) % N;
    <span>if</span> (i % <span>2</span> == <span>1</span>) { <span>int</span> t = l; l = r; r = t; }   <span>/* 奇号先取右 */</span>
    <span>while</span> (<span>1</span>){
        think();
        wait(&amp;chop[l]); wait(&amp;chop[r]);
        eat();
        signal(&amp;chop[r]); signal(&amp;chop[l]);
    }
}

<span>/* 方案 3：原子取两只 */</span>
semaphore mutex = {<span>1</span>,{<span>0</span>}};
<span>void</span> philo3(<span>int</span> i){
    <span>while</span> (<span>1</span>){
        think();
        wait(&amp;mutex);
        wait(&amp;chop[i]); wait(&amp;chop[(i+<span>1</span>)%N]);
        signal(&amp;mutex);
        eat();
        signal(&amp;chop[(i+<span>1</span>)%N]); signal(&amp;chop[i]);
    }
}</code></pre>
<p><strong>④ 死锁状态推演（朴素方案）</strong></p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>动作</th>
<th>筷子占用</th>
<th>每人的等待</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>5 人同时 wait(chop[i])</td>
<td>0,1,2,3,4 全被占</td>
<td>无人等，都持 1 只</td>
</tr>
<tr>
<td>2</td>
<td>每人 wait(chop[(i+1)%5])</td>
<td>—</td>
<td>P0 等 1、P1 等 2、P2 等 3、P3 等 4、P4 等 0</td>
</tr>
<tr>
<td>3</td>
<td>—</td>
<td>—</td>
<td>循环等待 → 死锁</td>
</tr>
</tbody>
</table></div>
<p>方案 2 的资源分配图（边：哲学家→筷子为请求，筷子→哲学家为分配）：</p>
<div><table>
<thead>
<tr>
<th>哲学家</th>
<th>先取</th>
<th>后取</th>
</tr>
</thead>
<tbody>
<tr>
<td>P0（偶）</td>
<td>0</td>
<td>1</td>
</tr>
<tr>
<td>P1（奇）</td>
<td>2</td>
<td>1</td>
</tr>
<tr>
<td>P2（偶）</td>
<td>2</td>
<td>3</td>
</tr>
<tr>
<td>P3（奇）</td>
<td>4</td>
<td>3</td>
</tr>
<tr>
<td>P4（偶）</td>
<td>4</td>
<td>0</td>
</tr>
</tbody>
</table></div>
<p>资源编号 1 只可能被 P0 或 P1 持有，且两者请求顺序相反 → 图中无环（可自行化简验证）。</p>
<p><strong>⑤<span>易错</span></strong>
1. 方案 3 把 <code>signal(mutex)</code> 放在 eat <strong>之前</strong>（取完即放），若放到 eat 之后则吃饭也串行，性能崩塌但仍正确——注意区分"正确"与"低效"。
2. 方案 1 中 <code>seat</code> 初值必须是 N−1，写成 N 等于没限制。
3. 只"破坏一个必要条件"即可避免死锁，但饥饿仍需单独考虑（三个方案都可能让某人长期吃不到，需加公平队列）。</p>
<p><strong>⑥<span>考法</span></strong>
问"破坏了哪个必要条件"；给资源分配图要求化简判死锁；综合题要求写三方案之一并证明无死锁（证明循环等待不存在）。</p>
<h3>3.11 经典同步问题（四）：吸烟者问题</h3>
<p><strong>① 定义与直观解释</strong>
1 个供应者每次放两样材料，3 个吸烟者各缺第三样；凑齐者吸烟并通知供应者放下一轮。本质是"三选一的条件同步 + 回合制"。</p>
<p><strong>② 信号量表</strong></p>
<div><table>
<thead>
<tr>
<th>信号量</th>
<th>初值</th>
<th>含义</th>
</tr>
</thead>
<tbody>
<tr>
<td>offer1/offer2/offer3</td>
<td>0</td>
<td>本轮放的是组合 1/2/3</td>
</tr>
<tr>
<td>finish</td>
<td>0</td>
<td>吸烟完成</td>
</tr>
</tbody>
</table></div>
<p>编号约定：组合1 = 烟草+纸（缺火柴者 S3 抽），组合2 = 烟草+火柴（缺纸者 S2），组合3 = 纸+火柴（缺烟草者 S1）。</p>
<p><strong>③ 完整代码</strong></p>
<pre class="code"><span>C</span><code>semaphore offer1={<span>0</span>,{<span>0</span>}}, offer2={<span>0</span>,{<span>0</span>}}, offer3={<span>0</span>,{<span>0</span>}}, finish={<span>0</span>,{<span>0</span>}};
<span>int</span> r = <span>0</span>;                       <span>/* 轮转，也可随机 */</span>
<span>void</span> agent(<span>void</span>){
    <span>while</span> (<span>1</span>){
        r = (r + <span>1</span>) % <span>3</span>;
        <span>if</span> (r == <span>0</span>){ place_tobacco(); place_paper();     signal(&amp;offer1); }
        <span>if</span> (r == <span>1</span>){ place_tobacco(); place_matches();   signal(&amp;offer2); }
        <span>if</span> (r == <span>2</span>){ place_paper();   place_matches();   signal(&amp;offer3); }
        wait(&amp;finish);
    }
}
<span>void</span> smoker1(<span>void</span>){              <span>/* 有火柴，缺烟草 */</span>
    <span>while</span> (<span>1</span>){ wait(&amp;offer3); take(); smoke(); signal(&amp;finish); }
}
<span>void</span> smoker2(<span>void</span>){              <span>/* 有纸，缺火柴 */</span>
    <span>while</span> (<span>1</span>){ wait(&amp;offer1); take(); smoke(); signal(&amp;finish); }
}
<span>void</span> smoker3(<span>void</span>){              <span>/* 有烟草，缺纸 */</span>
    <span>while</span> (<span>1</span>){ wait(&amp;offer2); take(); smoke(); signal(&amp;finish); }
}</code></pre>
<p><strong>④ 状态推演（3 轮）</strong></p>
<div><table>
<thead>
<tr>
<th>轮次</th>
<th>agent 放置</th>
<th>signal</th>
<th>被唤醒者</th>
<th>finish</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>烟草+纸</td>
<td>offer1</td>
<td>S2（缺火柴）</td>
<td>agent 阻塞在 finish</td>
</tr>
<tr>
<td>—</td>
<td>S2 抽完</td>
<td>finish</td>
<td>agent 醒</td>
<td>0</td>
</tr>
<tr>
<td>2</td>
<td>烟草+火柴</td>
<td>offer2</td>
<td>S3</td>
<td>agent 阻塞</td>
</tr>
<tr>
<td>3</td>
<td>纸+火柴</td>
<td>offer3</td>
<td>S1</td>
<td>—</td>
</tr>
</tbody>
</table></div>
<p>若去掉 <code>finish</code>：<code>agent</code> 会连续放置多轮，材料被覆盖/堆积 → 语义错误。若 offer 用<strong>一个</strong>信号量 + 共享变量表示组合，则被唤醒者需判断"是不是我的"，不是则要重新睡 → 需 while + broadcast，效率更低。</p>
<p><strong>⑤<span>易错</span></strong>
1. 三个 offer 信号量<strong>不能合并</strong>（合并后唤醒对象不确定，可能唤醒错误吸烟者）。
2. <code>finish</code> 只在 agent 处 P、吸烟者处 V，方向别反。
3. 若 agent 不等待 finish，可能出现"放了两轮无人取"的覆盖问题。</p>
<p><strong>⑥<span>考法</span></strong>
变式：4 种材料 4 个吸烟者、或"两个供应者"。踩分点：每个组合一个信号量、一个回合同步信号量、画出 2–3 轮状态表。</p>
<h3>3.12 经典同步问题（五）：理发师问题</h3>
<p><strong>① 定义与直观解释</strong>
理发师没顾客就睡；顾客进来若有空座就等，客满就离开；理完叫下一位。核心是"睡着的理发师 + 等候室计数 + 座位互斥"。</p>
<p><strong>② 信号量表</strong></p>
<div><table>
<thead>
<tr>
<th>信号量</th>
<th>初值</th>
<th>含义</th>
</tr>
</thead>
<tbody>
<tr>
<td>customers</td>
<td>0</td>
<td>等待的顾客数（理发师 P 它）</td>
</tr>
<tr>
<td>barbers</td>
<td>0</td>
<td>空闲理发师数（顾客 P 它）</td>
</tr>
<tr>
<td>mutex</td>
<td>1</td>
<td>waiting 计数互斥</td>
</tr>
<tr>
<td>waiting</td>
<td>0（普通变量）</td>
<td>等候室人数</td>
</tr>
</tbody>
</table></div>
<p><strong>③ 完整代码</strong></p>
<pre class="code"><span>C</span><code>#define CHAIRS <span>5</span>
semaphore customers={<span>0</span>,{<span>0</span>}}, barbers={<span>0</span>,{<span>0</span>}}, mutex={<span>1</span>,{<span>0</span>}};
<span>int</span> waiting = <span>0</span>;
<span>void</span> barber(<span>void</span>){
    <span>while</span> (<span>1</span>){
        wait(&amp;customers);          <span>/* 没顾客就睡 */</span>
        wait(&amp;mutex); waiting--; signal(&amp;mutex);
        wait(&amp;barbers);            <span>/* 取走一位理发师（本例 1 个） */</span>
        cut_hair();
    }
}
<span>int</span> customer_arrive(<span>void</span>){         <span>/* 返回 0 表示客满离开 */</span>
    wait(&amp;mutex);
    <span>if</span> (waiting &gt;= CHAIRS){ signal(&amp;mutex); <span>return</span> <span>0</span>; }   <span>/* 客满，走 */</span>
    waiting++;
    signal(&amp;customers);            <span>/* 告诉理发师有人来了 */</span>
    signal(&amp;mutex);
    wait(&amp;barbers);                <span>/* 坐等被叫 */</span>
    get_haircut();
    <span>return</span> <span>1</span>;
}</code></pre>
<p>注意：<code>barbers</code> 信号量初值 0，理发师在 <code>cut_hair</code> 前并不 V 它；标准写法是理发师开始理发前 V 一次表示"我开始为你服务"，顾客 P 到就开始。等价写法：把 <code>wait(&amp;barbers)</code> 放在理发师 <code>cut_hair</code> 之后、<code>customers</code> 循环顶部之前 V。这里采用"理发师每次理完 V 一次"版本：</p>
<pre class="code"><span>C</span><code><span>void</span> barber_v2(<span>void</span>){
    <span>while</span> (<span>1</span>){
        wait(&amp;customers);
        wait(&amp;mutex); waiting--; signal(&amp;mutex);
        signal(&amp;barbers);      <span>/* 叫这位顾客 */</span>
        cut_hair();
    }
}
<span>/* 顾客：wait(&amp;customers) 前 signal，然后 wait(&amp;barbers)，被叫后 get_haircut */</span></code></pre>
<p><strong>④ 状态推演（CHAIRS=2，1 个理发师）</strong></p>
<div><table>
<thead>
<tr>
<th>事件</th>
<th>waiting</th>
<th>customers</th>
<th>barbers</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>理发师启动</td>
<td>0</td>
<td>0</td>
<td>0</td>
<td>睡在 customers</td>
</tr>
<tr>
<td>C1 到</td>
<td>1</td>
<td>1→理发师醒后 0</td>
<td>0</td>
<td>理发师 waiting=0，signal(barbers)=1</td>
</tr>
<tr>
<td>C1 被叫</td>
<td>0</td>
<td>0</td>
<td>0</td>
<td>理发中</td>
</tr>
<tr>
<td>C2,C3 同时到</td>
<td>2</td>
<td>1</td>
<td>0</td>
<td>C3 在等</td>
</tr>
<tr>
<td>C4 到</td>
<td>2</td>
<td>1</td>
<td>0</td>
<td>waiting=2≥2 → <strong>离开</strong></td>
</tr>
<tr>
<td>理完 C1</td>
<td>1</td>
<td>0</td>
<td>1→0（叫 C2）</td>
<td>—</td>
</tr>
</tbody>
</table></div>
<p>计数不变量：<code>waiting ≤ CHAIRS</code>；<code>customers.value == waiting &gt; 0 ? 0 : ...</code> 简化为"customers 值 + 被叫人数 = waiting"。</p>
<p><strong>⑤<span>易错</span></strong>
1. 把 <code>waiting</code> 当信号量是错的：它是普通整数，需要 <code>mutex</code> 保护。
2. 客满判断必须在 <code>mutex</code> 内完成，否则两个顾客同时判断"有座"导致超员。
3. 理发师 P(customers) 放在循环顶部，天然实现"没顾客就睡"。</p>
<p><strong>⑥<span>考法</span></strong>
变式：m 个理发师、n 个座位、VIP 顾客。踩分点：customers/barbers 双向同步、waiting 互斥、客满返回路径。</p>
<h3>3.13 经典同步问题（六）：独木桥问题</h3>
<p><strong>① 定义与直观解释</strong>
桥上一次只能一个方向通过，同向可多人。三种侧重：①简单互斥（一次一人）②同向并发 + 双向互斥（读写者模型）③公平（防一侧饿死）。</p>
<p><strong>② 信号量表（同向并发版）</strong></p>
<div><table>
<thead>
<tr>
<th>信号量/变量</th>
<th>初值</th>
<th>含义</th>
</tr>
</thead>
<tbody>
<tr>
<td>mutex</td>
<td>1</td>
<td>countA/countB 互斥</td>
</tr>
<tr>
<td>bridge</td>
<td>1</td>
<td>桥的占用（写互斥）</td>
</tr>
<tr>
<td>countA, countB</td>
<td>0</td>
<td>各自桥上人数</td>
</tr>
</tbody>
</table></div>
<p><strong>③ 完整代码（A 侧；B 侧对称）</strong></p>
<pre class="code"><span>C</span><code>semaphore mutex={<span>1</span>,{<span>0</span>}}, bridge={<span>1</span>,{<span>0</span>}};
<span>int</span> countA = <span>0</span>, countB = <span>0</span>;
<span>void</span> goA(<span>void</span>){
    wait(&amp;mutex);
    <span>if</span> (countA == <span>0</span>) wait(&amp;bridge);   <span>/* 第一个上桥者占桥 */</span>
    countA++;
    signal(&amp;mutex);
    cross();                          <span>/* 过桥 */</span>
    wait(&amp;mutex);
    countA--;
    <span>if</span> (countA == <span>0</span>) signal(&amp;bridge); <span>/* 最后一个离开释放 */</span>
    signal(&amp;mutex);
}
<span>void</span> goB(<span>void</span>){
    wait(&amp;mutex);
    <span>if</span> (countB == <span>0</span>) wait(&amp;bridge);
    countB++;
    signal(&amp;mutex);
    cross();
    wait(&amp;mutex);
    countB--;
    <span>if</span> (countB == <span>0</span>) signal(&amp;bridge);
    signal(&amp;mutex);
}</code></pre>
<p>公平版：加 <code>semaphore queue={1,{0}}</code>，两侧上桥前都先 <code>wait(&amp;queue)</code>（拿到即 release），把后到者挡在门外，实现先来先服务。</p>
<p><strong>④ 状态推演</strong></p>
<p>场景：A1、A2 上桥途中 B1 到达。</p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>事件</th>
<th>countA</th>
<th>countB</th>
<th>bridge</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>t1</td>
<td>A1 上</td>
<td>1</td>
<td>0</td>
<td>0</td>
<td>占桥</td>
</tr>
<tr>
<td>t2</td>
<td>A2 上</td>
<td>2</td>
<td>0</td>
<td>0</td>
<td>countA≠0，不再 P(bridge)，直接上</td>
</tr>
<tr>
<td>t3</td>
<td>B1 到</td>
<td>2</td>
<td>0</td>
<td>0</td>
<td>wait(bridge) → <strong>阻塞</strong></td>
</tr>
<tr>
<td>t4</td>
<td>A1 下</td>
<td>1</td>
<td>0</td>
<td>0</td>
<td>countA≠0，不释放</td>
</tr>
<tr>
<td>t5</td>
<td>A2 下</td>
<td>0</td>
<td>0</td>
<td>1</td>
<td>释放 → 唤醒 B1</td>
</tr>
<tr>
<td>t6</td>
<td>B1 上</td>
<td>0</td>
<td>1</td>
<td>0</td>
<td>—</td>
</tr>
</tbody>
</table></div>
<p>若把 <code>if (countA==0)</code> 去掉、每人上桥都 P(bridge)，则会自死锁（A2 等 A1 释放，A1 已过但 bridge 是二值的，实际变成"一次一人"，性能退化但不死锁）——严格说二值信号量第二次 P 会阻塞，A1 尚未 V，A2 阻塞，A1 完成后 V 一次唤醒 A2，<strong>不死锁但串行</strong>。真正死锁出现在"把 bridge 放在 mutex 内且顺序不一致"的写法。</p>
<p><strong>⑤<span>易错</span></strong>
1. 只用 <code>bridge</code> 一个信号量 = 一次只能一人过，题目若要求"同向可多人"就答错。
2. count 的增减必须在 mutex 内，且"第一个占、最后一个放"的判据不可省。
3. 公平版用 queue 门槛，注意不能在桥上持有 queue。</p>
<p><strong>⑥<span>考法</span></strong>
读题关键词："同方向可同时过"→读者写者模型；"两岸轮流""不能连续"→加状态变量 + 条件判断。踩分点：写出 count 互斥、首末处理、给出 B 侧对称代码。</p>
<h3>3.14 经典同步问题（七）：水库/水坝问题（单容与双容）</h3>
<p><strong>① 定义与直观解释</strong>
用信号量表达"容量约束"与"互斥约束"的混合：水资源计数（容量）+ 同时只能一种操作（互斥）。单容版是"车过独木桥/水库放水"类，双容版是"南北两岸车辆过河"类。</p>
<p><strong>② 信号量表（双容：南北两岸过河）</strong></p>
<div><table>
<thead>
<tr>
<th>信号量/变量</th>
<th>初值</th>
<th>含义</th>
</tr>
</thead>
<tbody>
<tr>
<td>mutex</td>
<td>1</td>
<td>count 互斥</td>
</tr>
<tr>
<td>wait_S, wait_N</td>
<td>1</td>
<td>南/北方向占用（写互斥）</td>
</tr>
<tr>
<td>countS, countN</td>
<td>0</td>
<td>各方向在河上数量</td>
</tr>
</tbody>
</table></div>
<p><strong>③ 完整代码（单容版：水库，最多 W 单位水，进水/放水互斥）</strong></p>
<pre class="code"><span>C</span><code>semaphore empty = {W,{<span>0</span>}}, full = {<span>0</span>,{<span>0</span>}}, mutex = {<span>1</span>,{<span>0</span>}};
<span>void</span> inflow(<span>int</span> x){          <span>/* 向水库注水 x 单位，等价于生产者 */</span>
    wait(&amp;empty);            <span>/* 有空间才注（可循环按单位） */</span>
    wait(&amp;mutex);
    add_water(x);
    signal(&amp;mutex);
    signal(&amp;full);
}
<span>void</span> outflow(<span>int</span> x){         <span>/* 放水灌溉 */</span>
    wait(&amp;full);
    wait(&amp;mutex);
    use_water(x);
    signal(&amp;mutex);
    signal(&amp;empty);
}</code></pre>
<p><strong>双容版（南北过河，与独木桥同构，给出对称写法）</strong>：</p>
<pre class="code"><span>C</span><code><span>void</span> cross_S(<span>void</span>){
    wait(&amp;mutex); <span>if</span> (countS == <span>0</span>) wait(&amp;wait_S); countS++; signal(&amp;mutex);
    cross_river();
    wait(&amp;mutex); countS--; <span>if</span> (countS == <span>0</span>) signal(&amp;wait_S); signal(&amp;mutex);
}
<span>void</span> cross_N(<span>void</span>){
    wait(&amp;mutex); <span>if</span> (countN == <span>0</span>) wait(&amp;wait_N); countN++; signal(&amp;mutex);
    cross_river();
    wait(&amp;mutex); countN--; <span>if</span> (countN == <span>0</span>) signal(&amp;wait_N); signal(&amp;mutex);
}</code></pre>
<p><strong>④ 状态推演（W=3，注水/放水序列）</strong></p>
<div><table>
<thead>
<tr>
<th>操作</th>
<th>empty</th>
<th>full</th>
<th>库容</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>初值</td>
<td>3</td>
<td>0</td>
<td>0</td>
<td>空库</td>
</tr>
<tr>
<td>注 1</td>
<td>2</td>
<td>1</td>
<td>1</td>
<td>—</td>
</tr>
<tr>
<td>注 1</td>
<td>1</td>
<td>2</td>
<td>2</td>
<td>—</td>
</tr>
<tr>
<td>放 1</td>
<td>2</td>
<td>1</td>
<td>1</td>
<td>—</td>
</tr>
<tr>
<td>注 2（连续两次）</td>
<td>0</td>
<td>3</td>
<td>3</td>
<td>满</td>
</tr>
<tr>
<td>第 4 次注</td>
<td>−1</td>
<td>3</td>
<td>3</td>
<td><strong>阻塞</strong>（溢出保护）</td>
</tr>
<tr>
<td>放 1</td>
<td>0</td>
<td>3</td>
<td>3</td>
<td>唤醒注水者</td>
</tr>
</tbody>
</table></div>
<p>不变量：<code>empty + full == W</code>（库容守恒），<code>库容 == full</code>。</p>
<p><strong>⑤<span>易错</span></strong>
1. "水库"题本质就是生产者—消费者，别被情境迷惑；识别出"容量信号量 + 互斥信号量"即可。
2. 双容/两岸问题要两个方向各自的"首末"判断，共用一个 mutex 保护两个 count。
3. 若题目要求"交替放行"（一南一北），需加状态变量 <code>turn_side</code> 与对应等待信号量，不能用 count 方案。</p>
<p><strong>⑥<span>考法</span></strong>
识别套路：见到"最多容纳 N"→空位信号量；"同时只能一类操作"→互斥/写锁；"同向可并行"→读者写者计数。踩分点：信号量表 + 代码 + 一条不变量验证。</p>
<h3>3.15 死锁四个必要条件与资源分配图化简</h3>
<p><strong>① 定义与直观解释</strong>
互斥、占有且等待、不可剥夺、循环等待——四个同时成立才死锁，破坏任一即可预防。</p>
<p><strong>② 关系推导：循环等待 ⟸ 前三条</strong>
在资源类只含一个实例时，"循环等待"是死锁的充要条件；存在多实例时它只是必要条件（有环未必死锁，资源可能够分）。这正是要用<strong>资源分配图化简</strong>判断的原因。</p>
<p>化简算法：找"请求边可被满足"的进程（其所有请求 ≤ 当前空闲），消去它的全部边（视为完成、归还资源），重复；若最终所有边可消去 → <strong>不死锁</strong>；否则剩余进程构成死锁集合。</p>
<p><strong>③ 化简实现</strong></p>
<pre class="code"><span>C</span><code><span>/* RAG 化简：n 进程 m 类资源 */</span>
<span>int</span> deadlock_detect(<span>int</span> n, <span>int</span> m, <span>int</span> avail[], <span>int</span> alloc[][M], <span>int</span> req[][M]){
    <span>int</span> finish[N] = {<span>0</span>}, work[M]; <span>memcpy</span>(work, avail, <span>sizeof</span> work);
    <span>int</span> changed = <span>1</span>;
    <span>while</span> (changed){
        changed = <span>0</span>;
        <span>for</span> (<span>int</span> i = <span>0</span>; i &lt; n; i++) <span>if</span> (!finish[i]){
            <span>int</span> ok = <span>1</span>;
            <span>for</span> (<span>int</span> j = <span>0</span>; j &lt; m; j++) <span>if</span> (req[i][j] &gt; work[j]) ok = <span>0</span>;
            <span>if</span> (ok){
                <span>for</span> (<span>int</span> j = <span>0</span>; j &lt; m; j++) work[j] += alloc[i][j];
                finish[i] = <span>1</span>; changed = <span>1</span>;
            }
        }
    }
    <span>for</span> (<span>int</span> i = <span>0</span>; i &lt; n; i++) <span>if</span> (!finish[i]) <span>return</span> i;  <span>/* 返回死锁进程 */</span>
    <span>return</span> -<span>1</span>;
}</code></pre>
<p><strong>④ 手算例题：两张图</strong></p>
<p><strong>图 A</strong>（P0 持 R1 请 R2；P1 持 R2 请 R1，各 1 实例）：</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>work</th>
<th>可化简进程</th>
</tr>
</thead>
<tbody>
<tr>
<td>初始</td>
<td>[0,0]</td>
<td>P0 请 R2=1&gt;0 ✗；P1 请 R1=1&gt;0 ✗</td>
</tr>
<tr>
<td>—</td>
<td>—</td>
<td>无人可消 → <strong>死锁</strong></td>
</tr>
</tbody>
</table></div>
<p><strong>图 B</strong>（3 类资源各 1 实例，P0 持 R0 请 R1；P1 持 R1 请 R2；P2 持 R2，无请求）：</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>work</th>
<th>动作</th>
</tr>
</thead>
<tbody>
<tr>
<td>初始</td>
<td>[0,0,0]</td>
<td>P2 请求为空 → 可消，归还 R2 → work=[0,0,1]</td>
</tr>
<tr>
<td>2</td>
<td>[0,0,1]</td>
<td>P1 请 R2=1 ≤ 1 → 消，归还 R1 → work=[0,1,1]</td>
</tr>
<tr>
<td>3</td>
<td>[0,1,1]</td>
<td>P0 请 R1=1 ≤ 1 → 消，归还 R0 → [1,1,1]</td>
</tr>
<tr>
<td>结论</td>
<td>—</td>
<td>全部可消 → <strong>无死锁</strong>（虽有环 P0→R1→P1→R2→P2? P2 无请求边，实际无环）</td>
</tr>
</tbody>
</table></div>
<p><strong>图 C（有环但不死锁，多实例）</strong>：2 类资源，E=[3,3]；P0 alloc=[1,0] req=[1,1]；P1 alloc=[2,0] req=[0,1]；P2 alloc=[0,2] req=[0,0]（已完成请求）。</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>work</th>
<th>可消</th>
</tr>
</thead>
<tbody>
<tr>
<td>初始</td>
<td>[3,3]−已分配=[3,3]−[3,2]=[0,1]</td>
<td>P2 req=[0,0] ✓ → work=[0,3]</td>
</tr>
<tr>
<td>2</td>
<td>[0,3]</td>
<td>P1 req=[0,1]✓ → work=[2,3]</td>
</tr>
<tr>
<td>3</td>
<td>[2,3]</td>
<td>P0 req=[1,1]✓ → work=[3,3]</td>
</tr>
<tr>
<td>结论</td>
<td>—</td>
<td>无死锁，尽管图中有环</td>
</tr>
</tbody>
</table></div>
<p><strong>⑤<span>易错</span></strong>
1. "有环必死锁"只在每类资源<strong>仅 1 个实例</strong>时成立。
2. 化简时归还的是 <code>alloc</code>，不是 <code>req</code>；<code>work</code> 初值是<strong>空闲</strong>向量 = 总资源 − 已分配总和。
3. 死锁四条件中"互斥"往往无法破坏（打印机本质不可共享），预防常针对后三条。</p>
<p><strong>⑥<span>考法</span></strong>
给资源分配图要求化简并写序列；给矩阵要求判死锁并列出死锁进程集合。踩分点：写出 work 初值计算、逐步更新、明确"存在安全序列/不存在"的结论与依据。</p>
<h3>3.16 银行家算法：安全性检查的正确性与 3 道完整表格推演</h3>
<p><strong>① 定义与直观解释</strong>
在分配前"试分配 + 模拟未来"，若仍能找到一条让所有进程完成的顺序（安全序列），才真正分配。安全状态 ⟹ 不死锁。</p>
<p><strong>② 数据结构与正确性证明</strong></p>
<div><table>
<thead>
<tr>
<th>结构</th>
<th>含义</th>
</tr>
</thead>
<tbody>
<tr>
<td>Available[m]</td>
<td>每类资源空闲数</td>
</tr>
<tr>
<td>Max[n][m]</td>
<td>各进程最大需求</td>
</tr>
<tr>
<td>Allocation[n][m]</td>
<td>已分配</td>
</tr>
<tr>
<td>Need = Max − Allocation</td>
<td>尚需</td>
</tr>
</tbody>
</table></div>
<p>银行家算法两步：</p>
<ol>
<li>请求 <code>Req_i</code>：若 $Req_i\le Need_i$ 且 $Req_i\le Available$，则<strong>试分配</strong>：$Av-=Req_i,\ Alloc_i+=Req_i,\ Need_i-=Req_i$；否则拒绝/等待。</li>
<li>对试分配后状态做<strong>安全性检查</strong>：找 $Need_j\le Work$ 的进程，假想其完成并归还，$\text{Work}+=Alloc_j$；若所有进程都能这样被"走完"，状态安全，提交分配；否则回滚。</li>
</ol>
<p>正确性证明（安全性 ⟹ 无死锁）：设存在安全序列 $\langle P_{i_1},\dots,P_{i_n}\rangle$。对任一进程 $P_{i_k}$，当它前面的 $k-1$ 个进程按序完成后，释放的资源使 $Work\ge Need_{i_k}$，故它能获得全部所需资源并执行到结束，然后释放自己的资源，递推到 $k+1$。归纳可得全部进程可完成，故不存在永久等待环 → 无死锁。∎</p>
<p>converse 不成立：不安全状态<strong>未必立刻死锁</strong>（进程可能提前释放资源），但银行家算法保守地拒绝，这正是它以"资源利用率"换"绝对安全"的代价。</p>
<p><strong>③ 完整实现</strong></p>
<pre class="code"><span>C</span><code>#define N <span>5</span>
#define M <span>3</span>
<span>int</span> avail[M] = {<span>3</span>,<span>3</span>,<span>2</span>};
<span>int</span> max[N][M] = {{<span>7</span>,<span>5</span>,<span>3</span>},{<span>3</span>,<span>2</span>,<span>2</span>},{<span>9</span>,<span>0</span>,<span>2</span>},{<span>2</span>,<span>2</span>,<span>2</span>},{<span>4</span>,<span>3</span>,<span>3</span>}};
<span>int</span> alloc[N][M] = {{<span>0</span>,<span>1</span>,<span>0</span>},{<span>2</span>,<span>0</span>,<span>0</span>},{<span>3</span>,<span>0</span>,<span>2</span>},{<span>2</span>,<span>1</span>,<span>1</span>},{<span>0</span>,<span>0</span>,<span>2</span>}};
<span>int</span> need[N][M];
<span>void</span> init_need(<span>void</span>){
    <span>for</span> (<span>int</span> i = <span>0</span>; i &lt; N; i++) <span>for</span> (<span>int</span> j = <span>0</span>; j &lt; M; j++)
        need[i][j] = max[i][j] - alloc[i][j];
}
<span>int</span> safe(<span>int</span> seq[N]){                 <span>/* 安全性检查 */</span>
    <span>int</span> work[M], fin[N] = {<span>0</span>}, k = <span>0</span>;
    <span>memcpy</span>(work, avail, <span>sizeof</span> work);
    <span>for</span> (<span>int</span> t = <span>0</span>; t &lt; N; t++){
        <span>int</span> pick = -<span>1</span>;
        <span>for</span> (<span>int</span> i = <span>0</span>; i &lt; N; i++)
            <span>if</span> (!fin[i]) { <span>int</span> ok = <span>1</span>;
                <span>for</span> (<span>int</span> j = <span>0</span>; j &lt; M; j++) <span>if</span> (need[i][j] &gt; work[j]) ok = <span>0</span>;
                <span>if</span> (ok) { pick = i; <span>break</span>; } }
        <span>if</span> (pick &lt; <span>0</span>) <span>return</span> <span>0</span>;                 <span>/* 找不到 → 不安全 */</span>
        <span>for</span> (<span>int</span> j = <span>0</span>; j &lt; M; j++) work[j] += alloc[pick][j];
        fin[pick] = <span>1</span>; seq[k++] = pick;
    }
    <span>return</span> <span>1</span>;
}
<span>int</span> request(<span>int</span> i, <span>int</span> req[M]){       <span>/* 资源请求 */</span>
    <span>for</span> (<span>int</span> j = <span>0</span>; j &lt; M; j++) <span>if</span> (req[j] &gt; need[i][j]) <span>return</span> -<span>1</span>;  <span>/* 非法 */</span>
    <span>for</span> (<span>int</span> j = <span>0</span>; j &lt; M; j++) <span>if</span> (req[j] &gt; avail[j]) <span>return</span> <span>0</span>;     <span>/* 等待 */</span>
    <span>for</span> (<span>int</span> j = <span>0</span>; j &lt; M; j++){ avail[j]-=req[j]; alloc[i][j]+=req[j]; need[i][j]-=req[j]; }
    <span>int</span> seq[N];
    <span>if</span> (safe(seq)) <span>return</span> <span>1</span>;                    <span>/* 分配成功 */</span>
    <span>for</span> (<span>int</span> j = <span>0</span>; j &lt; M; j++){ avail[j]+=req[j]; alloc[i][j]-=req[j]; need[i][j]+=req[j]; }
    <span>return</span> <span>0</span>;                                   <span>/* 回滚，让进程等待 */</span>
}</code></pre>
<p><strong>④ 三道完整推演</strong></p>
<p><strong>例 1（经典表：初始状态安全）</strong></p>
<p>由 Max 与 Allocation 算 Need：<code>need[i][j] = max[i][j] - alloc[i][j]</code></p>
<div><table>
<thead>
<tr>
<th>进程</th>
<th>Allocation (A B C)</th>
<th>Max (A B C)</th>
<th>Need (A B C)</th>
</tr>
</thead>
<tbody>
<tr>
<td>P0</td>
<td>0 1 0</td>
<td>7 5 3</td>
<td>7 4 3</td>
</tr>
<tr>
<td>P1</td>
<td>2 0 0</td>
<td>3 2 2</td>
<td>1 2 2</td>
</tr>
<tr>
<td>P2</td>
<td>3 0 2</td>
<td>9 0 2</td>
<td>6 0 0</td>
</tr>
<tr>
<td>P3</td>
<td>2 1 1</td>
<td>2 2 2</td>
<td>0 1 1</td>
</tr>
<tr>
<td>P4</td>
<td>0 0 2</td>
<td>4 3 3</td>
<td>4 3 1</td>
</tr>
</tbody>
</table></div>
<p>已分配合计 = (0+2+3+2+0, 1+0+0+1+0, 0+0+2+1+2) = (7, 2, 5)；Available = (3,3,2)（给定，与"总资源 (10,5,7) − 已分配"一致：10−7=3, 5−2=3, 7−5=2 ✓）。</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>Work (A B C)</th>
<th>选中</th>
<th>判据 Need≤Work</th>
<th>Work 更新（+Alloc）</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>3 3 2</td>
<td>P1</td>
<td>1 2 2 ≤ 3 3 2 ✓</td>
<td>3+2,3+0,2+0 = <strong>5 3 2</strong></td>
</tr>
<tr>
<td>1</td>
<td>5 3 2</td>
<td>P3</td>
<td>0 1 1 ≤ 5 3 2 ✓</td>
<td>5+2,3+1,2+1 = <strong>7 4 3</strong></td>
</tr>
<tr>
<td>2</td>
<td>7 4 3</td>
<td>P4</td>
<td>4 3 1 ≤ 7 4 3 ✓</td>
<td>7+0,4+0,3+2 = <strong>7 4 5</strong></td>
</tr>
<tr>
<td>3</td>
<td>7 4 5</td>
<td>P0</td>
<td>7 4 3 ≤ 7 4 5 ✓</td>
<td>7+0,4+1,5+0 = <strong>7 5 5</strong></td>
</tr>
<tr>
<td>4</td>
<td>7 5 5</td>
<td>P2</td>
<td>6 0 0 ≤ 7 5 5 ✓</td>
<td>7+3,5+0,5+2 = <strong>10 5 7</strong></td>
</tr>
</tbody>
</table></div>
<p>安全序列 ⟨P1, P3, P4, P0, P2⟩ → 初始状态<strong>安全</strong>。</p>
<p><strong>例 2（请求可被满足）</strong>：P1 请求 (1,0,2)。</p>
<div><table>
<thead>
<tr>
<th>检查</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>Req ≤ Need?</td>
<td>(1,0,2) ≤ (1,2,2)</td>
<td>✓</td>
</tr>
<tr>
<td>Req ≤ Avail?</td>
<td>(1,0,2) ≤ (3,3,2)</td>
<td>✓</td>
</tr>
<tr>
<td>试分配后 Avail</td>
<td>(3,3,2)−(1,0,2) = <strong>(2,3,0)</strong></td>
<td>—</td>
</tr>
<tr>
<td>P1 新 Need</td>
<td>(1,2,2)−(1,0,2) = <strong>(0,2,0)</strong></td>
<td>—</td>
</tr>
<tr>
<td>P1 新 Alloc</td>
<td>(2,0,0)+(1,0,2) = <strong>(3,0,2)</strong></td>
<td>—</td>
</tr>
</tbody>
</table></div>
<p>安全性检查：</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>Work</th>
<th>选中</th>
<th>Need≤Work</th>
<th>更新</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>2 3 0</td>
<td>P1</td>
<td>0 2 0 ✓</td>
<td>2+3,3+0,0+2 = <strong>5 3 2</strong></td>
</tr>
<tr>
<td>1</td>
<td>5 3 2</td>
<td>P3</td>
<td>0 1 1 ✓</td>
<td><strong>7 4 3</strong></td>
</tr>
<tr>
<td>2</td>
<td>7 4 3</td>
<td>P4 / P0</td>
<td>4 3 1 ✓ → 7 4 5 → P0 7 4 3 ✓ → <strong>7 5 5</strong></td>
<td>—</td>
</tr>
<tr>
<td>3</td>
<td>7 5 5</td>
<td>P2</td>
<td>✓</td>
<td>10 5 7</td>
</tr>
</tbody>
</table></div>
<p>安全序列存在 → <strong>批准</strong>。</p>
<p><strong>例 3（请求导致不安全，必须回滚）</strong>：接着例 2 的状态，P4 请求 (3,3,0)。</p>
<div><table>
<thead>
<tr>
<th>检查</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>Req ≤ Need(P4)=(4,3,1)</td>
<td>(3,3,0) ≤ (4,3,1)</td>
<td>✓</td>
</tr>
<tr>
<td>Req ≤ Avail=(2,3,0)</td>
<td>3 &gt; 2</td>
<td>✗ → <strong>P4 必须等待</strong></td>
</tr>
</tbody>
</table></div>
<p>改设 P0 请求 (0,2,0)：Req ≤ Need(P0)=(7,4,3) ✓，≤ Avail=(2,3,0) ✓，试分配：</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>试分配后</th>
</tr>
</thead>
<tbody>
<tr>
<td>Avail</td>
<td>(2,3,0)−(0,2,0) = <strong>(2,1,0)</strong></td>
</tr>
<tr>
<td>P0 Need</td>
<td>(7,4,3)−(0,2,0) = <strong>(7,2,3)</strong></td>
</tr>
<tr>
<td>P0 Alloc</td>
<td>(0,1,0)+(0,2,0) = <strong>(0,3,0)</strong></td>
</tr>
</tbody>
</table></div>
<p>安全性检查：</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>Work</th>
<th>候选 Need</th>
<th>判定</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>2 1 0</td>
<td>P1(0,2,0)：2&gt;1 ✗；P3(0,1,1)：0≤2,1≤1,<strong>1&gt;0</strong> ✗；P0(7,2,3) ✗；P2(6,0,0) ✗；P4(4,3,1) ✗</td>
<td>无进程可选</td>
</tr>
<tr>
<td>结论</td>
<td>—</td>
<td>—</td>
<td><strong>不安全 → 回滚</strong>，P0 等待</td>
</tr>
</tbody>
</table></div>
<p>回滚后 Avail 复原为 (2,3,0)，Need(P0)=(7,2,3)，Alloc(P0)=(0,3,0)。</p>
<p><strong>⑤<span>易错</span></strong>
1. 安全性检查中 <code>Work</code> 初值 = <strong>试分配后</strong>的 Available，别用原始值。
2. 找到安全序列后必须<strong>提交</strong>；找不到必须<strong>回滚三项</strong>（Avail、Alloc、Need），只回滚两项是常见失分点。
3. 安全序列<strong>不唯一</strong>，写出一个即可；但每一步必须写清"选它的理由（Need ≤ Work）"。
4. <code>Request &gt; Need</code> 是<strong>错误请求</strong>（应报错），<code>Request &gt; Available</code> 是<strong>资源不足</strong>（应等待），二者处理方式不同。</p>
<p><strong>⑥<span>考法</span></strong>
综合题标准三步：算 Need 表 → 判合法性 → 试分配 + 安全序列表。踩分点：Need 表完整、Work 每步显式写出、给出明确结论（可分配/需等待/非法请求）、回滚过程写全。</p>
<h3>3.17 死锁检测算法与解除的代价选择</h3>
<p><strong>① 定义与直观解释</strong>
检测允许死锁发生，周期性地运行类似安全性检查的算法找出死锁集合，再采取措施解除。相比预防与避免，它限制更少、运行时开销集中在检测频率上。</p>
<p><strong>② 与银行家算法的关系</strong></p>
<p>检测算法与安全性检查形式相同，区别在判据：安全性检查用 <code>Need ≤ Work</code>，检测用 <code>Request ≤ Work</code>；且检测不要求所有进程都能完成——只标记能完成的，剩余即死锁集合。</p>
<p><strong>③ 解除方式与代价排序</strong></p>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>做法</th>
<th>代价</th>
</tr>
</thead>
<tbody>
<tr>
<td>终止进程</td>
<td>一次终止全部死锁进程 / 逐个终止直到解除</td>
<td>已计算全部作废，可能反复重启</td>
</tr>
<tr>
<td>资源剥夺</td>
<td>抢占某进程资源给他人，进程回退到检查点</td>
<td>需回滚机制、可能同一进程反复被抢（饥饿）</td>
</tr>
</tbody>
</table></div>
<p>选择"牺牲者"的最小代价准则：①已占用资源少 ②已运行/剩余运行时间少 ③优先级低 ④是交互式还是批处理 ⑤回滚代价小 ⑥被选次数（防饥饿）。</p>
<p><strong>④ 手算例题</strong></p>
<p>检测：3 进程 3 类资源，Available=(0,0,0)，Alloc：P0=(0,1,0)、P1=(2,0,0)、P2=(3,0,3)；Request：P0=(0,0,0)、P1=(2,0,2)、P2=(0,0,0)。</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>Work</th>
<th>处理</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>0 0 0</td>
<td>P0 req=0 → 可完成，归还 → Work=(0,1,0)</td>
</tr>
<tr>
<td>1</td>
<td>0 1 0</td>
<td>P2 req=0 → 完成，归还 → Work=(3,1,3)</td>
</tr>
<tr>
<td>2</td>
<td>3 1 3</td>
<td>P1 req=(2,0,2) ≤ (3,1,3) ✓ → 完成</td>
</tr>
<tr>
<td>结论</td>
<td>—</td>
<td>无死锁（Request 全 0 的进程总可完成）</td>
</tr>
</tbody>
</table></div>
<p>再看：Available=(0,0,0)，P0 alloc=(1,0,0) req=(0,1,0)；P1 alloc=(0,1,0) req=(1,0,0)；P2 alloc=(0,0,1) req=(0,0,1)。</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>Work</th>
<th>判定</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>0 0 0</td>
<td>P0 req(0,1,0) ✗；P1 req(1,0,0) ✗；P2 req(0,0,1) ✗</td>
</tr>
<tr>
<td>结论</td>
<td>—</td>
<td><strong>P0,P1,P2 全部死锁</strong></td>
</tr>
</tbody>
</table></div>
<p>解除代价表（设三项候选）：</p>
<div><table>
<thead>
<tr>
<th>进程</th>
<th>已占资源数</th>
<th>剩余时间</th>
<th>优先级</th>
<th>综合牺牲序</th>
</tr>
</thead>
<tbody>
<tr>
<td>P0</td>
<td>1</td>
<td>长</td>
<td>低</td>
<td>第 1 牺牲</td>
</tr>
<tr>
<td>P1</td>
<td>1</td>
<td>中</td>
<td>中</td>
<td>第 2</td>
</tr>
<tr>
<td>P2</td>
<td>1</td>
<td>短</td>
<td>高</td>
<td>最后</td>
</tr>
</tbody>
</table></div>
<p>终止 P0 后释放 (1,0,0) → P1 的请求 (1,0,0) 满足 → P1 完成释放 (0,1,0) → P2 仍缺 (0,0,1)，<strong>死锁未解除</strong>！故还需终止 P2 或抢占其资源——<strong>这说明"逐个终止"必须每轮重新检测</strong>，是本考点的关键步骤。</p>
<p><strong>⑤<span>易错</span></strong>
1. 检测算法的判据是 Request 不是 Need；用错会得出错误结论。
2. 逐个终止时每终止一个都要<strong>重跑检测</strong>，不能一次算完。
3. 剥夺资源需要进程回退到检查点，若无检查点机制则只能终止。</p>
<p><strong>⑥<span>考法</span></strong>
给矩阵要求检测死锁集合 + 给出解除方案并说明代价权衡。踩分点：Work 表、<code>finish</code> 标记、死锁集合、牺牲者选择理由、解除后重新验证。</p>
<h3>3.18 饥饿、活锁与优先级反转</h3>
<p><strong>① 定义与直观解释</strong>
- 饥饿：进程长期得不到所需资源（如短作业优先中的长作业）。
- 活锁：进程一直在执行（状态在变）却无进展，如两人同时侧身让路。
- 优先级反转：高优先级任务被低优先级任务<strong>间接</strong>阻塞——低优先级持锁，中优先级抢占低优先级，导致高优先级等中优先级。</p>
<p><strong>② 推导：优先级反转的时间放大</strong></p>
<p>设 L（低）持锁，H（高）等锁，M（中）就绪。无继承时 H 的等待时间 $=T_{L临界区剩余}+T_{M运行时间}$，可能被无限延长（M 不断到来）。启用<strong>优先级继承</strong>：L 一旦阻塞 H，临时把 L 的优先级提升到 H 的级别，则 M 无法抢占 L，H 的等待 $=T_{L临界区剩余}$，有界。</p>
<p><strong>优先级天花板</strong>：每个锁预定义天花板 = 可能持有它的最高优先级；任何进程获得该锁即提升到天花板。相比继承，天花板能<strong>无死锁地</strong>保证有界阻塞（进一次临界区最多阻塞一次），但实现需静态分析。</p>
<p>火星探路者（Pathfinder）事故即优先级反转：低优先级气象任务持总线锁被中优先级任务抢占，高优先级通信任务超时触发看门狗复位——<strong>这是优先级继承成为实时系统必配的直接原因</strong>。</p>
<p><strong>③ 代码：优先级继承的等待队列</strong></p>
<pre class="code"><span>C</span><code><span>struct</span> mutex_pi {
    <span>int</span> owner;               <span>/* -1 表示空闲 */</span>
    <span>int</span> prio_orig;           <span>/* 持有者原始优先级 */</span>
    <span>struct</span> list_head waiters;<span>/* 按优先级排序 */</span>
};
<span>void</span> pi_lock(<span>struct</span> mutex_pi *m, <span>struct</span> task *t){
    <span>if</span> (m-&gt;owner == -<span>1</span>){ m-&gt;owner = t-&gt;pid; m-&gt;prio_orig = t-&gt;prio; <span>return</span>; }
    enqueue_prio(&amp;m-&gt;waiters, t);            <span>/* 按优先级插入 */</span>
    <span>struct</span> task *o = pid2task(m-&gt;owner);
    <span>if</span> (t-&gt;prio &gt; o-&gt;prio){ o-&gt;prio = t-&gt;prio; resched_if_needed(o); }  <span>/* 继承 */</span>
    block(t);
}
<span>void</span> pi_unlock(<span>struct</span> mutex_pi *m, <span>struct</span> task *t){
    t-&gt;prio = m-&gt;prio_orig;                  <span>/* 恢复原始优先级 */</span>
    <span>struct</span> task *n = highest_prio(&amp;m-&gt;waiters);
    <span>if</span> (n){ dequeue(&amp;m-&gt;waiters, n); m-&gt;owner = n-&gt;pid; m-&gt;prio_orig = n-&gt;prio_orig_saved;
            n-&gt;prio = max(n-&gt;prio_orig_saved, t-&gt;prio); wakeup(n); }
    <span>else</span> m-&gt;owner = -<span>1</span>;
}</code></pre>
<p><strong>④ 手算例题：三任务时间线</strong></p>
<p>优先级 H=30, M=20, L=10（数大者优先）。L 于 t=0 持锁运行，t=2 时 H 就绪请求该锁。</p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>事件</th>
<th>无继承：运行者</th>
<th>有继承：运行者</th>
<th>L 的有效优先级</th>
</tr>
</thead>
<tbody>
<tr>
<td>0–2</td>
<td>L 持锁</td>
<td>L</td>
<td>L</td>
<td>10 / 10</td>
</tr>
<tr>
<td>2</td>
<td>H 就绪，等锁</td>
<td>L</td>
<td>L（继承 → 30）</td>
<td>10 → <strong>30</strong></td>
</tr>
<tr>
<td>3</td>
<td>M 就绪</td>
<td><strong>M</strong>（20&gt;10，抢占 L）</td>
<td>L 继续（30&gt;20）</td>
<td>30</td>
</tr>
<tr>
<td>6</td>
<td>M 运行完</td>
<td>M</td>
<td>—</td>
<td>—</td>
</tr>
<tr>
<td>8</td>
<td>L 释放锁</td>
<td>L 续 → H 于 8 开始</td>
<td>H 于 8 开始</td>
<td>恢复 10</td>
</tr>
<tr>
<td>9</td>
<td>H 完成</td>
<td>9</td>
<td>9</td>
<td>—</td>
</tr>
</tbody>
</table></div>
<p>H 的完成时刻有无 inheritance 相同是因为本例 M 只跑 3 个单位；若 M 每 3 个单位周期性就绪、共 5 次，则无继承时 H 要等 $5\times3=15$ 额外单位，有继承时 0。<strong>结论：继承把"无界的中优先级延迟"变成"有界的临界区剩余时间"</strong>。</p>
<p><strong>⑤<span>易错</span></strong>
1. 优先级反转<strong>不是死锁</strong>：L 最终会释放锁，系统有进展，只是延迟不可控。
2. 优先级继承只传递一级还是链式传递？必须<strong>链式</strong>（L 等 K 的锁时，K 也要继承），否则仍可能反转。
3. 饥饿与死锁的区别：饥饿者状态在变（其他人在推进），死锁集合无人推进；活锁状态在变但全局无进展。</p>
<p><strong>⑥<span>考法</span></strong>
给三任务时间线问 H 何时完成，比较有无继承；踩分点：画出两条时间线、写出继承发生时刻与优先级变化、量化延迟差。</p>
<h3>3.19 RCU 与事务内存<span>补充</span></h3>
<p><strong>① 定义与直观解释</strong>
RCU（Read-Copy-Update）让读者<strong>完全不加锁</strong>：读侧只标记"我在读"，写侧先复制修改、再原子切换指针，然后等所有"旧读者"退出才回收旧版本。事务内存（TM）把"一串共享内存操作"声明为事务，硬件/软件保证其原子执行，冲突则回滚重试。</p>
<p><strong>② 原理推导</strong></p>
<p>RCU 三原语：<code>rcu_read_lock()/unlock()</code>（禁止抢占，几乎零开销）、<code>rcu_dereference()</code>（带依赖屏障的读）、<code>synchronize_rcu()</code>（等待宽限期 grace period：所有 CPU 都经历过一次上下文切换/静止状态）。正确性依据：任何在指针切换<strong>之前</strong>开始的读者只可能看到旧版本，而宽限期保证这些读者全部结束，故旧版本可安全释放。读者开销推导：普通自旋锁读侧需原子操作（缓存行独占，跨核约 50–100 ns）且写者一到全体读者串行；RCU 读侧只是一条编译器屏障 + 关抢占（&lt;5 ns），读多写少场景下扩展性接近 $O(1)$ 与核数无关。</p>
<p>事务内存两种冲突策略：乐观（先执行、提交时校验版本号，冲突则回滚）与悲观（提前加锁）。硬件 TM（如 Intel TSX）用缓存跟踪读写集，提交靠缓存一致性原子完成；容量溢出（读写集超过 L1）必然失败，需要回退路径。</p>
<p><strong>③ 代码</strong></p>
<pre class="code"><span>C</span><code><span>/* RCU 链表查找与更新 */</span>
<span>struct</span> node { <span>int</span> key; <span>struct</span> node *next; };
<span>struct</span> node *head;
<span>int</span> lookup(<span>int</span> k){
    <span>struct</span> node *p;
    rcu_read_lock();
    <span>for</span> (p = rcu_dereference(head); p; p = rcu_dereference(p-&gt;next))
        <span>if</span> (p-&gt;key == k) { rcu_read_unlock(); <span>return</span> <span>1</span>; }
    rcu_read_unlock();
    <span>return</span> <span>0</span>;
}
<span>void</span> insert(<span>struct</span> node *n){          <span>/* 写者：先构造好，再原子挂链 */</span>
    <span>struct</span> node *old;
    spin_lock(&amp;update_lock);
    n-&gt;next = head;
    rcu_assign_pointer(head, n);      <span>/* 发布，含写屏障 */</span>
    spin_unlock(&amp;update_lock);
}
<span>void</span> delete(<span>int</span> k){                   <span>/* 写者：摘链后等宽限期再释放 */</span>
    <span>struct</span> node *victim = unlink_locked(k);
    synchronize_rcu();                <span>/* 等所有旧读者退出 */</span>
    kfree(victim);
}

<span>/* 事务内存（GCC 风格） */</span>
<span>int</span> transfer(<span>int</span> *a, <span>int</span> *b, <span>int</span> x){
    <span>for</span> (<span>int</span> i = <span>0</span>; i &lt; <span>3</span>; i++){
        <span>int</span> status = _xbegin();
        <span>if</span> (status == _XBEGIN_STARTED){
            <span>if</span> (*a &lt; x) _xabort(<span>1</span>);
            *a -= x; *b += x;
            _xend(); <span>return</span> <span>0</span>;                <span>/* 原子提交 */</span>
        }
    }
    fallback_lock_transfer(a, b, x);          <span>/* 回退到锁 */</span>
    <span>return</span> -<span>1</span>;
}</code></pre>
<p><strong>④ 手算例题：RCU 宽限期</strong></p>
<p>3 个 CPU，读者进入/退出序列：</p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>CPU0</th>
<th>CPU1</th>
<th>CPU2</th>
<th>已发生的静止状态</th>
</tr>
</thead>
<tbody>
<tr>
<td>t0</td>
<td>进读者 A</td>
<td>—</td>
<td>进读者 B</td>
<td>无</td>
</tr>
<tr>
<td>t1</td>
<td>退出 A</td>
<td>—</td>
<td>—</td>
<td>CPU0 经历静止 ✓</td>
</tr>
<tr>
<td>t2</td>
<td>—</td>
<td>进入后退出</td>
<td>—</td>
<td>CPU1 ✓</td>
</tr>
<tr>
<td>t3</td>
<td>—</td>
<td>—</td>
<td>退出 B</td>
<td>CPU2 ✓ → <strong>宽限期结束</strong></td>
</tr>
<tr>
<td>t4</td>
<td>—</td>
<td>—</td>
<td>—</td>
<td>旧版本可 <code>kfree</code></td>
</tr>
</tbody>
</table></div>
<p>若写者在 t1 就 <code>kfree</code>，CPU2 上的 B 仍在遍历旧节点 → <strong>use-after-free</strong>。</p>
<p>事务内存冲突表（两事务读写同一变量）：</p>
<div><table>
<thead>
<tr>
<th>T1</th>
<th>T2</th>
<th>冲突?</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>读 x</td>
<td>读 x</td>
<td>否</td>
<td>都提交</td>
</tr>
<tr>
<td>读 x</td>
<td>写 x</td>
<td>是（写后读依赖）</td>
<td>后提交者回滚</td>
</tr>
<tr>
<td>写 x</td>
<td>写 x</td>
<td>是</td>
<td>一个提交，一个回滚</td>
</tr>
</tbody>
</table></div>
<p>设冲突概率 $p$，重试上限 3，则最终走回退锁的概率 $=p^3$；$p=0.2$ 时仅 0.8%，说明乐观路径绝大多数成功——<strong>这是 TM 适合低冲突场景的量化依据</strong>。</p>
<p><strong>⑤<span>易错</span></strong>
1. RCU <strong>不保护写者之间</strong>：写—写仍需自旋锁。
2. <code>synchronize_rcu()</code> 阻塞等待，<code>call_rcu()</code> 异步回调；在读多写极少场景用前者可接受，写频繁时应避免。
3. 事务内存不是"自动把锁变快"：I/O、系统调用不能放进事务（无法回滚），容量与冲突都会导致回退。</p>
<p><strong>⑥【跨章】<span>考法</span></strong>
与计组：缓存一致性、内存屏障、<code>_xbegin</code> 用 L1 跟踪读写集。综合题给读者/写者时间线问何时可回收，踩分点：定义宽限期、逐 CPU 检查静止状态、指出提前释放的后果。</p>
</section><section><h2><span>▾</span>四、内存管理</h2>
<h3>4.1 覆盖、交换、分页、分段、段页式全对比与碎片口径</h3>
<p><strong>① 定义与直观解释</strong>
- 覆盖：程序内部按逻辑划分为互不相关的段，运行中互相替换，<strong>由程序员显式组织</strong>，只减少单程序内存需求，不增加道数。
- 交换：把<strong>整个进程</strong>在内存与外存间搬移，由 OS 完成，增加道数。
- 分页：把进程与内存都切成定长块，消除外部碎片。
- 分段：按逻辑意义划分，变长，便于共享与保护。
- 段页式：先分段再分页，兼顾逻辑与碎片。</p>
<p><strong>② 全对比表与碎片口径推导</strong></p>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>维数</th>
<th>碎片类型</th>
<th>程序员可见</th>
<th>共享/保护</th>
<th>硬件支持</th>
</tr>
</thead>
<tbody>
<tr>
<td>覆盖</td>
<td>—</td>
<td>无碎片概念（区内浪费）</td>
<td>是（须写覆盖结构）</td>
<td>差</td>
<td>无</td>
</tr>
<tr>
<td>交换</td>
<td>整进程</td>
<td>外部碎片（若配合动态分区）</td>
<td>否</td>
<td>进程级</td>
<td>无（需换入换出 I/O）</td>
</tr>
<tr>
<td>分页</td>
<td>一维逻辑地址</td>
<td><strong>内部碎片</strong>，平均 $P/2$/进程</td>
<td>否</td>
<td>页级（粗）</td>
<td>页表 + MMU</td>
</tr>
<tr>
<td>分段</td>
<td>二维（段号+偏移）</td>
<td><strong>外部碎片</strong></td>
<td>是</td>
<td>段级（自然）</td>
<td>段表 + 界限</td>
</tr>
<tr>
<td>段页式</td>
<td>二维（段号+页号+偏移）</td>
<td>仅段内最后一页有内部碎片</td>
<td>否</td>
<td>段级</td>
<td>段表 + 页表</td>
</tr>
</tbody>
</table></div>
<p>碎片口径推导（分页）：进程大小 $S$，页长 $P$，页内偏移范围 $[0,P-1]$，最后一页平均浪费 $P/2$。$n$ 个进程总内部碎片 $\approx nP/2$。若 $P$ 减半，碎片减半但页表项数翻倍（页表占用 $=n\cdot S/P\cdot e$，$e$ 为表项字节）。总代价 $C(P)=\dfrac{nP}{2}+\dfrac{nSe}{P}$，对 $P$ 求导：$C'=\dfrac n2-\dfrac{nSe}{P^2}=0\Rightarrow P=\sqrt{2Se}$。代入 $S=1$ MB、$e=4$ B：$P=\sqrt{2\cdot2^{20}\cdot4}=\sqrt{2^{23}}\approx2896$ B → 取 4 KB（2 的幂便于硬件用位截取）。<strong>这就是页长取 4 KB 的定量理由：碎片与页表空间的平衡点。</strong></p>
<p>分段外部碎片：设内存 $M$，已分配块间空洞平均 $h$，若总空闲空间 $F$ 被分成 $k$ 个不连续空洞，则"满足请求 $R$ 的成功率"取决于最大空洞而非 $F$——即使 $F&gt;R$ 也可能无法分配，这就是外部碎片的本质。</p>
<p><strong>③ 地址变换代码</strong></p>
<pre class="code"><span>C</span><code><span>/* 分页地址变换 */</span>
uint64_t va2pa_page(uint64_t va, uint64_t pgd){
    uint64_t vpn = va &gt;&gt; <span>12</span>, off = va &amp; 0xFFF;
    pte_t *pte = walk(pgd, vpn);
    <span>if</span> (!pte || !(*pte &amp; PTE_P)) { do_page_fault(va); <span>return</span> va2pa_page(va, pgd); }
    <span>return</span> (pte_pfn(*pte) &lt;&lt; <span>12</span>) | off;
}
<span>/* 段页式地址变换 */</span>
uint64_t va2pa_segpage(uint64_t va){      <span>/* va = seg | page | offset */</span>
    <span>int</span> s = va &gt;&gt; <span>24</span>, p = (va &gt;&gt; <span>12</span>) &amp; 0xFFF, off = va &amp; 0xFFF;
    segdesc_t *sd = &amp;cur-&gt;segtable[s];
    <span>if</span> (s &gt;= cur-&gt;seg_n)        trap(SEGFAULT);
    <span>if</span> (p &gt;= sd-&gt;npages)        trap(SEGFAULT);
    <span>if</span> (!sd-&gt;page[p].present)   do_page_fault(va);
    <span>if</span> (off &gt;= sd-&gt;limit)       trap(SEGFAULT);
    <span>return</span> (sd-&gt;page[p].pfn &lt;&lt; <span>12</span>) | off;
}</code></pre>
<p>地址位数拆解：32 位地址、页 4 KB → 偏移 12 位，VPN 20 位；若段号 8 位、页号 12 位，则每段最多 $2^{12}=4096$ 页 = 16 MB，段数 256。</p>
<p><strong>④ 手算例题：碎片账</strong></p>
<div><table>
<thead>
<tr>
<th>场景</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>3 进程，大小 5 KB / 9 KB / 13 KB，页 4 KB</td>
<td>各需 2 / 3 / 4 页 → 占用 8/12/16 KB</td>
<td>内部碎片 3+3+3 = <strong>9 KB</strong>（平均每进程 3 KB，$P/2+\epsilon$）</td>
</tr>
<tr>
<td>同上，页 2 KB</td>
<td>需 3/5/7 页 → 6/10/14 KB</td>
<td>碎片 1+1+1 = <strong>3 KB</strong>；页表项 15 vs 9（多 67%）</td>
</tr>
<tr>
<td>动态分区，内存 100 KB，空闲块 [10, 20, 8] KB，请求 15 KB</td>
<td>最大空洞 20 KB ≥ 15 → 可分配，剩余 5 KB 新空洞</td>
<td>外部碎片：总空闲 38 KB，但 10+8 无法满足 15</td>
</tr>
</tbody>
</table></div>
<p>覆盖例子：程序常驻区 30 KB，覆盖区 A（模块 A1 20 KB、A2 18 KB 互斥），覆盖区 B（B1 12 KB、B2 10 KB 互斥）→ 只需 $30+20+12=62$ KB 而非 $30+20+18+12+10=90$ KB，节省 28 KB，但要求程序员说明 A1/A2 互斥。</p>
<p><strong>⑤<span>易错</span></strong>
1. 分页<strong>只有内部碎片</strong>，分段<strong>只有外部碎片</strong>，段页式两者皆有但内部碎片仅限每段最后一页。
2. 覆盖针对一个程序内部、无 OS 支持；交换针对进程整体、需 OS 与外存 I/O；"覆盖能增加并发道数"错。
3. 分段的地址是<strong>二维</strong>的（段号与段内地址由用户给出），分页的地址是<strong>一维</strong>的（页号由硬件切分），故分页对用户透明。</p>
<p><strong>⑥<span>考法</span></strong>
给进程大小表算内部碎片与页表大小；问"能否满足请求"考察外部碎片。踩分点：向上取整页数、碎片 = 页数×页长 − 实际大小、说明外部碎片看最大空洞而非总空闲。</p>
<h3>4.2 动态分区四种适应算法与 3 道完整手算表</h3>
<p><strong>① 定义与直观解释</strong>
首次适应（FF）、最佳适应（BF）、最坏适应（WF）、邻近适应（NF，循环首次适应）决定"从哪找空闲块"。</p>
<p><strong>② 机制与倾向性推导</strong></p>
<div><table>
<thead>
<tr>
<th>算法</th>
<th>空闲块组织</th>
<th>选择</th>
<th>倾向</th>
<th>副作用</th>
</tr>
</thead>
<tbody>
<tr>
<td>FF</td>
<td>按地址递增链表</td>
<td>第一个够大的</td>
<td>低址留下小碎片</td>
<td>低址反复分割，查找从头</td>
</tr>
<tr>
<td>BF</td>
<td>按容量递增</td>
<td>最小够用的</td>
<td>保留大块</td>
<td>产生大量<strong>难以利用的极小碎片</strong></td>
</tr>
<tr>
<td>WF</td>
<td>按容量递减</td>
<td>最大的</td>
<td>剩余块仍较大可用</td>
<td>大块很快被消耗，大请求无法满足</td>
</tr>
<tr>
<td>NF</td>
<td>环形链表</td>
<td>从上次位置起第一个够大的</td>
<td>分配均匀</td>
<td>大块被均匀切碎，缺大块</td>
</tr>
</tbody>
</table></div>
<p>BF 产生极小碎片的推导：请求 $R$，选中容量 $c\ge R$ 的最小块，剩余 $c-R$ 是<strong>所有可行块中最小的剩余</strong>，故长期积累的都是微小空洞。WF 的失败推导：每次都切最大块，若请求序列偏小，最大块迅速降到中等规模，之后到达的大请求无块可用。</p>
<p><strong>③ 分配与回收代码</strong></p>
<pre class="code"><span>C</span><code><span>struct</span> hole { uint64_t base, size; <span>struct</span> hole *prev, *next; };
<span>struct</span> hole *ff_alloc(uint64_t r){
    <span>for</span> (<span>struct</span> hole *h = head; h; h = h-&gt;next)
        <span>if</span> (h-&gt;size &gt;= r) <span>return</span> split(h, r);
    <span>return</span> <span>NULL</span>;
}
<span>struct</span> hole *bf_alloc(uint64_t r){      <span>/* 需按 size 升序维护 */</span>
    <span>struct</span> hole *best = <span>NULL</span>;
    <span>for</span> (<span>struct</span> hole *h = head; h; h = h-&gt;next)
        <span>if</span> (h-&gt;size &gt;= r &amp;&amp; (!best || h-&gt;size &lt; best-&gt;size)) best = h;
    <span>return</span> best ? split(best, r) : <span>NULL</span>;
}
<span>struct</span> hole *wf_alloc(uint64_t r){      <span>/* 取表头（size 降序） */</span>
    <span>if</span> (!head || head-&gt;size &lt; r) <span>return</span> <span>NULL</span>;
    <span>return</span> split(head, r);
}
<span>struct</span> hole *nf_alloc(uint64_t r){      <span>/* 从 last 开始环形查找 */</span>
    <span>struct</span> hole *h = last ? last-&gt;next : head, *start = h;
    <span>do</span> { <span>if</span> (h-&gt;size &gt;= r){ last = h; <span>return</span> split(h, r); } h = h-&gt;next ? h-&gt;next : head; } <span>while</span> (h != start);
    <span>return</span> <span>NULL</span>;
}
<span>struct</span> hole *split(<span>struct</span> hole *h, uint64_t r){
    <span>struct</span> hole *alloc = h;
    <span>if</span> (h-&gt;size - r &gt; MIN_HOLE){        <span>/* 剩余太小则不切，整块给出，避免极小碎片 */</span>
        <span>struct</span> hole *n = new_hole(h-&gt;base + r, h-&gt;size - r);
        insert_after(h, n); h-&gt;size = r;
    }
    remove_hole(h); <span>return</span> alloc;
}
<span>void</span> free_merge(uint64_t base, uint64_t size){  <span>/* 回收并合并四情形 */</span>
    <span>struct</span> hole *p = find_by_end(base), *n = find_by_start(base + size);
    <span>if</span> (p &amp;&amp; n){ p-&gt;size += size + n-&gt;size; remove_hole(n); }
    <span>else</span> <span>if</span> (p) p-&gt;size += size;
    <span>else</span> <span>if</span> (n){ n-&gt;base -= size; n-&gt;size += size; }
    <span>else</span> insert_hole(new_hole(base, size));
}</code></pre>
<p><strong>④ 三道完整手算表</strong></p>
<p><strong>例 1（FF vs BF vs WF，内存 100 KB，块 [A:10K@0, B:30K@10, C:20K@40, D:40K@60]）</strong>
请求序列：P1 18K、P2 12K、P3 25K。</p>
<p>FF（按地址）：</p>
<div><table>
<thead>
<tr>
<th>步</th>
<th>请求</th>
<th>扫描结果</th>
<th>分配块</th>
<th>剩余空洞</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>18K</td>
<td>A(10)&lt;18 → B(30)✓</td>
<td>B 前 18K</td>
<td>A:10, B':12@28, C:20, D:40</td>
</tr>
<tr>
<td>2</td>
<td>12K</td>
<td>A(10)&lt;12 → B'(12)✓</td>
<td>B' 整体</td>
<td>A:10, C:20, D:40</td>
</tr>
<tr>
<td>3</td>
<td>25K</td>
<td>A✗ C(20)✗ D(40)✓</td>
<td>D 前 25K</td>
<td>A:10, C:20, D':15@85</td>
</tr>
</tbody>
</table></div>
<p>BF：</p>
<div><table>
<thead>
<tr>
<th>步</th>
<th>请求</th>
<th>候选（够用中最小的）</th>
<th>分配</th>
<th>剩余</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>18K</td>
<td>B(30)（C20✗? 20≥18 ✓ → 选 C(20)）</td>
<td><strong>C 前 18K</strong></td>
<td>A:10,B:30,C':2@58,D:40</td>
</tr>
<tr>
<td>2</td>
<td>12K</td>
<td>候选 B30,C'2✗,D40 → B</td>
<td>B 前 12K</td>
<td>A:10,B':18@22,C':2,D:40</td>
</tr>
<tr>
<td>3</td>
<td>25K</td>
<td>仅 D(40)</td>
<td>D 前 25K</td>
<td>A:10,B':18,C':2,D':15</td>
</tr>
</tbody>
</table></div>
<p>WF：</p>
<div><table>
<thead>
<tr>
<th>步</th>
<th>请求</th>
<th>最大块</th>
<th>分配</th>
<th>剩余</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>18K</td>
<td>D(40)</td>
<td>D 前 18K</td>
<td>A:10,B:30,C:20,D':22@78</td>
</tr>
<tr>
<td>2</td>
<td>12K</td>
<td>B(30)</td>
<td>B 前 12K</td>
<td>A:10,B':18,C:20,D':22</td>
</tr>
<tr>
<td>3</td>
<td>25K</td>
<td>D'(22)&lt;25 ✗ → B'(18)✗ C(20)✗</td>
<td><strong>分配失败</strong></td>
<td>—</td>
</tr>
</tbody>
</table></div>
<div><table>
<thead>
<tr>
<th>算法</th>
<th>三次请求</th>
<th>失败?</th>
<th>剩余碎片</th>
</tr>
</thead>
<tbody>
<tr>
<td>FF</td>
<td>全成功</td>
<td>否</td>
<td>10+20+15 = 45K（3 块）</td>
</tr>
<tr>
<td>BF</td>
<td>全成功</td>
<td>否</td>
<td>10+18+2+15 = 45K（4 块，含 2K 无用块）</td>
</tr>
<tr>
<td>WF</td>
<td>前 2 次成功</td>
<td><strong>第 3 次失败</strong>（总空闲 50K &gt; 25K）</td>
<td>外部碎片典型实证</td>
</tr>
</tbody>
</table></div>
<p><strong>例 2（NF 与 FF 差异，同样初始块，请求 5K×3 再释放）</strong></p>
<div><table>
<thead>
<tr>
<th>步</th>
<th>操作</th>
<th>FF 选</th>
<th>NF 选（last 起点）</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>5K</td>
<td>A(10) → 剩 5@5</td>
<td>A → 剩 5@5，last=A'</td>
</tr>
<tr>
<td>2</td>
<td>5K</td>
<td>A'(5) → 用完</td>
<td>从 A' 起 → B(30) 前 5K，last=B'</td>
</tr>
<tr>
<td>3</td>
<td>5K</td>
<td>B(30) 前 5K</td>
<td>从 B' 起 → B' 前 5K</td>
</tr>
</tbody>
</table></div>
<p>结果：FF 把低址小块反复利用（低址碎片化），NF 把分配摊开到整个空间。</p>
<p><strong>例 3（回收合并四情形）</strong>
现有空洞 @0 长 10K、@40 长 20K；分别回收以下分区：</p>
<div><table>
<thead>
<tr>
<th>回收分区</th>
<th>相邻情形</th>
<th>合并后</th>
</tr>
</thead>
<tbody>
<tr>
<td>@10 长 30K</td>
<td>与前邻(@0,10K)且不与后邻(@40)接</td>
<td>单侧合并 → @0 长 40K</td>
</tr>
<tr>
<td>@60 长 10K</td>
<td>无邻居</td>
<td>新增空洞 @60 长 10K（空洞数 +1）</td>
</tr>
<tr>
<td>@30 长 10K</td>
<td>前邻 @0-40? 若 @0 长 30K 则接前；同时后邻 @40 → <strong>双侧</strong></td>
<td>合并成 @0 长 10+10+20 = 40K（空洞数 −1）</td>
</tr>
</tbody>
</table></div>
<p>合并使空洞数从 3 降到 1，正是紧凑之外缓解外部碎片的手段；每次分配/回收都做合并，代价是 $O(k)$ 链表操作。</p>
<p><strong>⑤<span>易错</span></strong>
1. "最佳适应最好"错：它最省大块却造出最多不可用小碎片，实际 FF/NF 综合表现常更好（且 FF 无需排序）。
2. WF 需要按大小降序维护，回收时要重新插入，排序开销高于 FF。
3. 计算碎片时必须区分"总空闲"与"最大连续空闲"，请求能否满足只看后者。</p>
<p><strong>⑥<span>考法</span></strong>
给初始空洞表 + 请求序列，要求分别模拟 FF/BF/WF 并比较哪次失败。踩分点：每步写出扫描过程与选定块、更新空洞表、明确指出"总空闲够但最大块不够"这类外部碎片判定。</p>
<h3>4.3 紧凑与动态重定位的代价</h3>
<p><strong>① 定义与直观解释</strong>
紧凑（紧缩/拼凑）= 移动已分配分区把空洞合并成一大块。<strong>只有支持动态重定位（运行时地址转换 + 基址寄存器）才能紧凑</strong>，因为移动后物理地址变了而逻辑地址不变。</p>
<p><strong>② 代价推导</strong></p>
<p>紧凑成本 = 搬移字节 / 内存带宽 + 移动后更新基址寄存器 + 搬移期间 CPU 停顿（或需暂停所有进程）。设已用内存 900 MB，DDR4 带宽 25 GB/s → 搬移时间 $\approx 36$ ms；若每 10 次分配做一次紧凑，紧凑使分配成功率提升但引入 36 ms 停顿——相比一次页表切换（μs 级）是灾难性的。<strong>这解释了为什么分页取代了"动态分区 + 紧凑"：分页用页表把"任意位置的空闲页"拼成逻辑连续空间，无需搬移。</strong></p>
<p>紧凑收益判据：设外部碎片率 $f=$ 空闲中不可用比例。仅当 $f$ 超过阈值（如 30%）或某次大请求失败且总空闲足够时才紧凑，否则得不偿失。</p>
<p><strong>③ 紧凑前后地址表</strong></p>
<pre class="code"><span>C</span><code><span>void</span> compact(<span>void</span>){
    uint64_t dst = <span>0</span>;
    <span>for</span> each region r in address_order:
        <span>if</span> (r-&gt;type == HOLE) <span>continue</span>;
        memmove(phys + dst, phys + r-&gt;base, r-&gt;size);
        r-&gt;base = dst; dst += r-&gt;size;      <span>/* 更新分区基址（重定位寄存器） */</span>
    create_single_hole(dst, MEMSIZE - dst);
}</code></pre>
<p><strong>④ 手算例题</strong></p>
<p>内存 100 KB，布局：<code>[P1 20K@0][空洞 10K][P2 30K@30][空洞 15K][P3 15K@75][空洞 10K]</code></p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>紧凑前</th>
<th>紧凑后</th>
</tr>
</thead>
<tbody>
<tr>
<td>空洞分布</td>
<td>10K, 15K, 10K</td>
<td>1 个 20K @65</td>
</tr>
<tr>
<td>总空闲</td>
<td>35K</td>
<td>35K</td>
</tr>
<tr>
<td>最大连续空闲</td>
<td><strong>15K</strong></td>
<td><strong>20K</strong></td>
</tr>
<tr>
<td>能否满足 18K 请求</td>
<td>✗</td>
<td>✓</td>
</tr>
<tr>
<td>搬移量</td>
<td>—</td>
<td>P2 不移（若顺序紧凑则 P3 从 75→50，移 15K）</td>
</tr>
</tbody>
</table></div>
<p>若按地址顺序紧凑：P1@0 不动，P2 从 30→20（移 30K），P3 从 75→50（移 15K），共搬 45K；设带宽 1 GB/s（教学机）→ 45 μs。</p>
<p><strong>⑤<span>易错</span></strong>
1. 静态重定位（装入时改地址）<strong>无法紧凑</strong>，因为指令中的绝对地址已写死。
2. 紧凑不改变总空闲量，只把碎片合并；若总空闲不足，紧凑无用。
3. 紧凑期间必须阻止进程访存（或逐页原子移动 + 页表原子替换），否则读到一半被搬走的数据。</p>
<p><strong>⑥<span>考法</span></strong>
问"什么前提才能紧凑"→动态重定位；给布局算搬移量与最大空洞变化。踩分点：写出搬移量、说明基址寄存器更新、说明总空闲不变。</p>
<h3>4.4 页表项全部字段与作用</h3>
<p><strong>① 定义与直观解释</strong>
页表项（PTE）不只是"页框号"，还承载转换与保护的全部语义。</p>
<p><strong>② 字段全表与为何需要</strong></p>
<div><table>
<thead>
<tr>
<th>字段</th>
<th>位宽示例</th>
<th>作用</th>
<th>缺失后果</th>
</tr>
</thead>
<tbody>
<tr>
<td>有效/存在位 P</td>
<td>1</td>
<td>该页是否在内存</td>
<td>无法请求调页</td>
</tr>
<tr>
<td>页框号 PFN</td>
<td>40</td>
<td>物理页号</td>
<td>无法转换</td>
</tr>
<tr>
<td>读/写位 R/W</td>
<td>1</td>
<td>可写性</td>
<td>无法保护代码段、无法实现 COW</td>
</tr>
<tr>
<td>用户/内核位 U/S</td>
<td>1</td>
<td>用户态能否访问</td>
<td>用户可读内核内存</td>
</tr>
<tr>
<td>访问位 A（引用位）</td>
<td>1</td>
<td>是否被访问过</td>
<td>置换算法（Clock）无依据、无法统计工作集</td>
</tr>
<tr>
<td>脏位 D（修改位）</td>
<td>1</td>
<td>是否被写过</td>
<td>换出时必须全写回，I/O 翻倍</td>
</tr>
<tr>
<td>缓存禁用/写透 PCD/PWT</td>
<td>2</td>
<td>是否可进 Cache、写策略</td>
<td>MMIO 被缓存导致设备读写错误</td>
</tr>
<tr>
<td>全局位 G</td>
<td>1</td>
<td>切换 CR3 不刷新该 TLB 项</td>
<td>内核映射每次切换都 TLB miss</td>
</tr>
<tr>
<td>页大小 PS</td>
<td>1</td>
<td>指向下一级还是 2 MB 大页</td>
<td>无法大页</td>
</tr>
<tr>
<td>NX/XD 位</td>
<td>1</td>
<td>禁止取指执行</td>
<td>栈上注入代码可执行（安全）</td>
</tr>
<tr>
<td>保护键/ASID</td>
<td>变长</td>
<td>域隔离、TLB 标记</td>
<td>每次切换刷 TLB</td>
</tr>
</tbody>
</table></div>
<p>推导"脏位为何能省一半 I/O"：设换出 1000 个页，其中被写过的比例 $d$（典型 0.3–0.5）。无脏位需写回全部 $1000\times4$ KB = 4 MB；有脏位只写 $d\times4$ MB = 1.2–2 MB。磁盘 100 MB/s 时省 $\approx$ 20–28 ms。</p>
<p>访问位驱动 Clock：只需硬件在每次访问时置 1，软件周期性清 0，即可近似 LRU，代价远低于维护时间戳。</p>
<p><strong>③ 结构定义</strong></p>
<pre class="code"><span>C</span><code><span>union</span> pte {
    uint64_t bits;
    <span>struct</span> {
        uint64_t p    : <span>1</span>;   <span>/* 存在 */</span>
        uint64_t rw   : <span>1</span>;
        uint64_t us   : <span>1</span>;
        uint64_t pwt  : <span>1</span>;   <span>/* 写透 */</span>
        uint64_t pcd  : <span>1</span>;   <span>/* 缓存禁用 */</span>
        uint64_t a    : <span>1</span>;   <span>/* 访问 */</span>
        uint64_t d    : <span>1</span>;   <span>/* 脏 */</span>
        uint64_t ps   : <span>1</span>;   <span>/* 大页 */</span>
        uint64_t g    : <span>1</span>;   <span>/* 全局 */</span>
        uint64_t avail: <span>3</span>;
        uint64_t pfn  : <span>40</span>;
        uint64_t nx   : <span>1</span>;
        uint64_t rsv  : <span>11</span>;
    };
};
#define PTE_ADDR_MASK 0x000FFFFFFFFFF000ULL</code></pre>
<p><strong>④ 手算例题：PTE 位运算</strong></p>
<p>某 PTE = 0x8000000000001027（示意，按上表布局简化为 <code>P=1,RW=1,US=0,A=1,D=0,PFN=0x1000</code>）：</p>
<div><table>
<thead>
<tr>
<th>提取</th>
<th>运算</th>
<th>结果</th>
<th>含义</th>
</tr>
</thead>
<tbody>
<tr>
<td>存在位</td>
<td>bits &amp; 1</td>
<td>1</td>
<td>在内存</td>
</tr>
<tr>
<td>可写</td>
<td>(bits&gt;&gt;1)&amp;1</td>
<td>1</td>
<td>可写</td>
</tr>
<tr>
<td>用户可访问</td>
<td>(bits&gt;&gt;2)&amp;1</td>
<td>0</td>
<td>仅内核 → 用户访问触发 #PF</td>
</tr>
<tr>
<td>PFN</td>
<td>(bits&gt;&gt;12)&amp;0xFFFFFFFFF</td>
<td>0x1</td>
<td>PFN=1 → PA=0x1000+off</td>
</tr>
<tr>
<td>NX</td>
<td>(bits&gt;&gt;63)&amp;1</td>
<td>1</td>
<td>不可执行</td>
</tr>
</tbody>
</table></div>
<p>地址转换：VA=0x0040_2004，四级页表 9-9-9-9-12 划分：L4 idx=0, L3=0, L2=0x20? 具体：VA[47:39]=0, [38:30]=0, [29:21]=0x01? 按 VA=0x0000_0000_0040_2004：bit12–20 = 0x002（PT 索引 2），bit21–29 = 0（PMD 0），故最终 PTE 地址 = PDPTE→PDE→PTE[2]。</p>
<p><strong>⑤<span>易错</span></strong>
1. 访问位/脏位由<strong>硬件置位、软件清零</strong>，OS 不能指望硬件清零。
2. "页表项都在内存"对多级页表不成立：下级页表本身可不在内存（需缺页调入该页表）。
3. <code>U/S=0</code> 的页在用户态访问会触发<strong>缺页/保护异常</strong>，这属于异常而非中断。</p>
<p><strong>⑥<span>考法</span></strong>
给 PTE 十六进制值要求解析各字段；问"某保护机制靠哪个位实现"（COW→RW 位 + 软件标记；栈不可执行→NX）。</p>
<h3>4.5 多级页表、倒排页表、哈希页表全对比与页表大小计算</h3>
<p><strong>① 定义与直观解释</strong>
单级页表要求"整张表连续且常驻"，32 位页 4 KB 时表有 $2^{20}$ 项 = 4 MB/进程，64 位下彻底不可行。多级页表按需创建下级表；倒排页表以物理页为索引；哈希页表用 (PID, VPN) 哈希。</p>
<p><strong>② 对比与公式推导</strong></p>
<div><table>
<thead>
<tr>
<th>类型</th>
<th>索引方式</th>
<th>空间</th>
<th>查找次数</th>
<th>适用</th>
</tr>
</thead>
<tbody>
<tr>
<td>单级</td>
<td>VPN 直接索引</td>
<td>$2^{VPN位宽}\times e$ 常驻</td>
<td>1（+内存）</td>
<td>小地址空间</td>
</tr>
<tr>
<td>多级</td>
<td>逐级索引</td>
<td>一级常驻 + 按需下级</td>
<td>级数 $k$</td>
<td>32/64 位稀疏空间</td>
</tr>
<tr>
<td>哈希</td>
<td>hash(PID,VPN)</td>
<td>桶数 + 链</td>
<td>≈1（冲突时更多）</td>
<td>64 位稀疏</td>
</tr>
<tr>
<td>倒排</td>
<td>PFN 索引，内容 (PID,VPN)</td>
<td>物理页数 × 项</td>
<td>需哈希+链，或全表扫</td>
<td>超大地址空间、共享内存友好</td>
</tr>
</tbody>
</table></div>
<p>多级页表空间推导：设地址 $v$ 位，页 $p$ 位，表项 $e$ 字节，每级索引 $q$ 位（$2^q\cdot e=2^p$，即一级恰好一页），级数 $k=\lceil(v-p)/q\rceil$。已用虚拟空间 $U$ 字节，则实际页表内存 $\approx 2^p$（一级）$+\dfrac{U}{2^p}\cdot 2^p\cdot e\cdot k$? 更精确：需要的二级表数 $=\dfrac{U}{2^{p+q}}$（每个覆盖 $2^{p+q}$ 字节），每表 $2^p$ 字节，故</p>
$$
S_{pt}\approx 2^p+\frac{U}{2^{p+q}}\cdot 2^p = 2^p\left(1+\frac{U}{2^{p+q}}\right)
$$
<p>代入 $v=32,p=12,e=4,q=10,k=2$，$U=8$ MB：$S=4096\left(1+\dfrac{8\text{MB}}{4\text{MB}}\right)=4096\times3=12$ KB，而单级需 4 MB → <strong>省约 340 倍</strong>。</p>
<p>倒排页表大小：物理内存 4 GB / 4 KB = $2^{20}$ 项 × 8 B（PID+VPN+链指针）≈ 8 MB，<strong>与进程数无关</strong>；但查找需哈希，且共享内存需多 VPN 对应一 PFN（用链表）。</p>
<p><strong>③ 结构代码</strong></p>
<pre class="code"><span>C</span><code><span>/* 两级页表：10 | 10 | 12 */</span>
#define PGNUM(va) (((va) &gt;&gt; <span>12</span>) &amp; 0x3FF)      <span>/* 二级索引 */</span>
#define DIRNUM(va) (((va) &gt;&gt; <span>22</span>) &amp; 0x3FF)     <span>/* 一级索引 */</span>
uint64_t walk2(uint64_t pgd, uint64_t va){
    pte_t *dir = (pte_t*)(pgd &amp; ~0xFFFULL);
    pte_t e1 = dir[DIRNUM(va)];
    <span>if</span> (!(e1.bits &amp; PTE_P)) { alloc_pt(&amp;e1, dir + DIRNUM(va)); }
    pte_t *pt = (pte_t*)(e1.pfn &lt;&lt; <span>12</span>);
    <span>return</span> (pt[PGNUM(va)].pfn &lt;&lt; <span>12</span>) | (va &amp; 0xFFF);
}
<span>/* 哈希页表 */</span>
<span>struct</span> hpt_entry { uint32_t pid, vpn, pfn; <span>struct</span> hpt_entry *next; };
<span>struct</span> hpt_entry *hpt[HPT_SIZE];
uint64_t hpt_lookup(uint32_t pid, uint64_t vpn){
    <span>struct</span> hpt_entry *e = hpt[hash(pid, vpn) &amp; (HPT_SIZE-<span>1</span>)];
    <span>for</span> (; e; e = e-&gt;next)
        <span>if</span> (e-&gt;pid == pid &amp;&amp; e-&gt;vpn == vpn) <span>return</span> e-&gt;pfn;
    <span>return</span> PFN_INVALID;                  <span>/* 缺页 */</span>
}</code></pre>
<p><strong>④ 手算例题：页表大小与索引</strong></p>
<p><strong>题 1</strong>：32 位系统，页 4 KB，PTE 4 B。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>单级页表项数</td>
<td>$2^{32}/2^{12}=2^{20}$</td>
<td>1 M 项</td>
</tr>
<tr>
<td>单级页表大小</td>
<td>$2^{20}\times4$ B</td>
<td><strong>4 MB/进程</strong></td>
</tr>
<tr>
<td>两级：一二级各索引位</td>
<td>10 + 10</td>
<td>每项 4 B → 每表 $2^{10}\times4=4$ KB（正好一页）</td>
</tr>
<tr>
<td>一级表</td>
<td>1 个</td>
<td>4 KB</td>
</tr>
<tr>
<td>进程用 4 MB 连续空间</td>
<td>需 2 个二级表（每表覆盖 4 MB）</td>
<td>2×4 KB</td>
</tr>
<tr>
<td>合计</td>
<td>4+8</td>
<td><strong>12 KB</strong></td>
</tr>
</tbody>
</table></div>
<p>若进程用满 4 GB 呢？一级 4 KB + 1024 个二级表 ×4 KB = 4 KB + 4 MB ≈ 4 MB，<strong>与单级相当</strong>——多级页表的优势只在地址空间稀疏时成立，这是常被忽略的边界。</p>
<p><strong>题 2</strong>：64 位（实际用 48 位），页 4 KB，PTE 8 B，四级 9-9-9-9-12。</p>
<div><table>
<thead>
<tr>
<th>级</th>
<th>索引位</th>
<th>表项数</th>
<th>每表大小</th>
</tr>
</thead>
<tbody>
<tr>
<td>PML4</td>
<td>9</td>
<td>512</td>
<td>4 KB</td>
</tr>
<tr>
<td>PDPT</td>
<td>9</td>
<td>512</td>
<td>4 KB</td>
</tr>
<tr>
<td>PD</td>
<td>9</td>
<td>512</td>
<td>4 KB</td>
</tr>
<tr>
<td>PT</td>
<td>9</td>
<td>512</td>
<td>4 KB</td>
</tr>
</tbody>
</table></div>
<p>只映射 8 MB（= 2048 页 = 4 个 PT）：PML4 1 + PDPT 1 + PD 1 + PT 4 = 7 个表 = <strong>28 KB</strong>。全满时需 $1+512+512\times512+512^3\approx2^{39}$ 项 → 不可想象，故 64 位必然多级 + 大页。</p>
<p><strong>题 3（哈希页表）</strong>：HPT 有 1024 桶，平均链长 2，一次比较 20 ns，哈希计算 10 ns → 成功查找 $10+1.5\times20=40$ ns（平均比较半条链 + 1），最坏（全冲突，链长 2048）$10+2048\times20\approx41$ μs。这解释了要用大页减少项数、用 TLB 缓存结果。</p>
<p><strong>⑤<span>易错</span></strong>
1. 多级页表<strong>不减少</strong>"满地址空间"下的总开销，只减少稀疏空间的常驻开销。
2. 倒排页表"每项对应一个物理页"→ 表大小由<strong>物理内存</strong>决定，不随进程数增长，但查找变慢。
3. 页表项数由 VPN 位宽决定，页大小由偏移位宽决定，别混。</p>
<p><strong>⑥<span>考法</span></strong>
给地址结构与 PTE 大小求页表占用；比较三种页表适用场景。踩分点：先算级数与每级索引位、再算"实际用到的表数"、最后给数值与倍数。</p>
<h3>4.6 TLB 与 EAT 全情形公式推导与 4 道数值例题</h3>
<p><strong>① 定义与直观解释</strong>
TLB 是页表的相联高速缓存，存 (VPN → PFN + 保护位)。命中则省去访存级页表遍历。</p>
<p><strong>② 全情形 EAT 推导</strong></p>
<p>设：$h$=TLB 命中率，$m$=访存一次时间，$t$=TLB 查询时间，$k$=页表级数，$p$=缺页率，$m_d$=换入一页（含磁盘读写）时间。</p>
<p><strong>情形 A：单级页表，无缺页</strong></p>
$$
EAT = h(t+m) + (1-h)(t+2m) = t + m + (1-h)m
$$
<p>推导：命中路径 = 查 TLB + 1 次访存取数据 = $t+m$；失效路径 = 查 TLB + 访存读 PTE + 访存取数据 = $t+2m$。合并得附加项 $(1-h)m$——<strong>TLB 失效的代价恰好多一次访存</strong>。</p>
<p><strong>情形 B：$k$ 级页表，无缺页</strong></p>
$$
EAT = t + h\cdot m + (1-h)(k+1)m = t + m + (1-h)\cdot k\cdot m
$$
<p>推导：失效需遍历 $k$ 级（$k$ 次访存）再取数据（1 次），共 $k+1$ 次；命中 $1$ 次。差 $=k\cdot m$。</p>
<p><strong>情形 C：单级页表 + 缺页</strong></p>
$$
EAT = t + m + (1-h)m + p\cdot m_d
$$
<p>严格写法应为：先按是否命中分支，再乘缺页概率。设缺页时必先 TLB 失效：</p>
$$
EAT = h(t+m) + (1-h)\big[(1-p)(t+2m) + p(t+m+m_d)\big]
$$
<p>（缺页时只需访存读 PTE 一次即发现不在内存，随后陷入，处理完重做，简化为 $t+m+m_d$。）</p>
<p><strong>情形 D：含 Cache（命中率 $c$，Cache 访问 $c_t$）</strong></p>
$$
EAT = t + (1-h)m_{pt} + \text{mem access}
$$
<p>其中实际数据访问时间 $= c\cdot c_t + (1-c)\cdot m$。整体：</p>
$$
EAT = t + (1-h)\cdot m_{pt} + \big[c\cdot c_t + (1-c)m\big] + p\cdot m_d
$$
<p>（$m_{pt}$ 为页表项访存，可被 Cache 缓存，故理想情况下 $(1-h)$ 项也变小。）</p>
<p><strong>③ 计算代码</strong></p>
<pre class="code"><span>C</span><code><span>double</span> eat_single(<span>double</span> h, <span>double</span> t, <span>double</span> m, <span>double</span> p, <span>double</span> md){
    <span>return</span> h*(t+m) + (<span>1</span>-h)*((<span>1</span>-p)*(t+<span>2</span>*m) + p*(t+m+md));
}
<span>double</span> eat_multi(<span>int</span> k, <span>double</span> h, <span>double</span> t, <span>double</span> m, <span>double</span> p, <span>double</span> md){
    <span>return</span> h*(t+m) + (<span>1</span>-h)*((<span>1</span>-p)*(t+(k+<span>1</span>)*m) + p*(t+m+md));
}
<span>double</span> eat_cache(<span>int</span> k, <span>double</span> h, <span>double</span> t, <span>double</span> m, <span>double</span> c, <span>double</span> ct, <span>double</span> p, <span>double</span> md){
    <span>double</span> mem = c*ct + (<span>1</span>-c)*m;                 <span>/* 一次数据访问的有效时间 */</span>
    <span>return</span> t + (<span>1</span>-h)*k*m + mem + p*md;
}</code></pre>
<p><strong>④ 四道数值例题</strong></p>
<p><strong>题 1（单级，无缺页）</strong>：TLB 命中率 90%，TLB 查询 20 ns，访存 100 ns。</p>
<div><table>
<thead>
<tr>
<th>路径</th>
<th>概率</th>
<th>时间</th>
<th>加权</th>
</tr>
</thead>
<tbody>
<tr>
<td>命中</td>
<td>0.9</td>
<td>20+100 = 120 ns</td>
<td>108 ns</td>
</tr>
<tr>
<td>失效</td>
<td>0.1</td>
<td>20+200 = 220 ns</td>
<td>22 ns</td>
</tr>
<tr>
<td><strong>EAT</strong></td>
<td>—</td>
<td>—</td>
<td><strong>130 ns</strong></td>
</tr>
</tbody>
</table></div>
<p>校验公式：$t+m+(1-h)m=20+100+10=130$ ✓。若无 TLB：每次 200 ns → TLB 使访问时间从 200 降到 130，<strong>提速 1.54 倍</strong>。</p>
<p><strong>题 2（两级页表）</strong>：$h=0.95, t=10$ ns, $m=80$ ns，无缺页。</p>
<div><table>
<thead>
<tr>
<th>路径</th>
<th>时间</th>
<th>加权</th>
</tr>
</thead>
<tbody>
<tr>
<td>命中</td>
<td>10+80 = 90</td>
<td>85.5</td>
</tr>
<tr>
<td>失效</td>
<td>10+3×80 = 250</td>
<td>12.5</td>
</tr>
<tr>
<td>EAT</td>
<td>—</td>
<td><strong>98 ns</strong></td>
</tr>
</tbody>
</table></div>
<p>若三级：$10+0.05\times4\times80+80=10+16+80=106$ ns。<strong>结论：级数每加一级，TLB 失效惩罚线性增加 $m$，故 TLB 覆盖率是深页表的生命线。</strong></p>
<p><strong>题 3（含缺页）</strong>：$h=0.98, t=20$ ns, $m=100$ ns, $p=0.001, m_d=10$ ms。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>值</th>
</tr>
</thead>
<tbody>
<tr>
<td>无缺页基项</td>
<td>$h(t+m)=0.98\times120$</td>
<td>117.6 ns</td>
</tr>
<tr>
<td>有缺页且 TLB 失效</td>
<td>$0.02\times0.001\times(20+100+10^7)$</td>
<td>≈ 2000 ns×0.00002 = 0.2? 精确：$0.00002\times10,000,120\approx200.0$ ns</td>
</tr>
<tr>
<td>有缺页且 TLB 命中</td>
<td>$0.98\times0.001\times(120+10^7)$</td>
<td>≈ 9800 ns → ×0.98? 已含权重：$0.00098\times10,000,120\approx9800$ ns</td>
</tr>
</tbody>
</table></div>
<p>合计 $EAT\approx117.6+200+9800+0.02\times0.999\times220\approx117.6+200+9800+4.4=10122$ ns ≈ <strong>10.1 μs</strong>。</p>
<p><strong>关键观察</strong>：缺页率仅 0.1%，却把 EAT 从 130 ns 推到 10 μs（<strong>约 78 倍</strong>）——<strong>缺页率对性能的影响压倒 TLB 与页表级数</strong>，这是"抖动比什么都可怕"的定量依据。若 $p$ 降到 $10^{-5}$：$p\cdot m_d=100$ ns，EAT≈230 ns。</p>
<p><strong>题 4（含 Cache + TLB + 多级）</strong>：$k=2, h=0.97, t=15$ ns, $m=100$ ns, Cache 命中率 $c=0.9$, $c_t=10$ ns, $p=10^{-6}$, $m_d=8$ ms。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>TLB 查询</td>
<td>$t$</td>
<td>15 ns</td>
</tr>
<tr>
<td>页表遍历（失效时）</td>
<td>$(1-h)\cdot k\cdot m=0.03\times200$</td>
<td>6 ns</td>
</tr>
<tr>
<td>数据访问有效时间</td>
<td>$0.9\times10+0.1\times100$</td>
<td>19 ns</td>
</tr>
<tr>
<td>缺页</td>
<td>$p\cdot m_d=10^{-6}\times8\times10^6$ ns</td>
<td>8 ns</td>
</tr>
<tr>
<td><strong>EAT</strong></td>
<td>15+6+19+8</td>
<td><strong>48 ns</strong></td>
</tr>
</tbody>
</table></div>
<p>若页表项也被 Cache 缓存（命中率 0.9）：页表遍历项变为 $0.03\times(0.9\times10+0.1\times100)\times2=0.03\times19\times2=1.14$ ns → EAT≈43 ns。</p>
<p><strong>⑤<span>易错</span></strong>
1. TLB 失效多访存的次数 = <strong>页表级数</strong>，不是固定 1（除非题目说明单级）。
2. 缺页项 $p\cdot m_d$ 中的 $m_d$ 是<strong>换入 + 可能的换出</strong>时间：若被换出页脏，还需写回，$m_d=t_{seek}+t_{rot}+2\times t_{xfer}$。
3. 命中率与缺页率作用在不同层级，不能相加；也不能把 TLB 未命中当缺页。
4. EAT 公式里 TLB 查询时间 $t$ 总是付一次（并行查询架构下可与 Cache 重叠，若题目说"并行"则不单列）。</p>
<p><strong>⑥<span>考法</span></strong>
给一串参数求 EAT，再问"若把 TLB 命中率提高到 x，EAT 改善多少"。踩分点：画出路径树（命中/失效 × 缺页/不缺页）、写加权式、代入数值并给单位、指出瓶颈项。</p>
<h3>4.7 缺页异常处理的完整六步时序</h3>
<p><strong>① 定义与直观解释</strong>
缺页是<strong>故障型异常</strong>：访存指令未完成，处理完要<strong>重新执行该指令</strong>。</p>
<p><strong>② 六步时序与为何顺序如此</strong></p>
<div><table>
<thead>
<tr>
<th>步</th>
<th>动作</th>
<th>为何必须此时做</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>硬件陷入内核，保存现场，读 CR2（缺页线性地址）</td>
<td>必须精确到"哪条指令、哪个地址"，才能重执行</td>
</tr>
<tr>
<td>2</td>
<td>查页表：若地址非法（越界/权限）→ 发 SIGSEGV 终止进程</td>
<td>区分"真缺页"与"非法访问"，否则会把越界当缺页无限循环</td>
</tr>
<tr>
<td>3</td>
<td>找空闲页框；无则按置换算法选牺牲页</td>
<td>无空闲才置换，避免无谓 I/O</td>
</tr>
<tr>
<td>4</td>
<td>若牺牲页脏（D=1）→ 写回磁盘</td>
<td>不写回则修改丢失</td>
</tr>
<tr>
<td>5</td>
<td>调入所需页（磁盘读），更新页表 P=1、PFN、清 D、置 A</td>
<td>保证重执行时地址转换成功</td>
</tr>
<tr>
<td>6</td>
<td>重新执行<strong>引起缺页的那条指令</strong></td>
<td>指令未完成，必须重做；不是"下一条"</td>
</tr>
</tbody>
</table></div>
<p><strong>③ 完整伪代码</strong></p>
<pre class="code"><span>C</span><code><span>void</span> do_page_fault(<span>struct</span> trapframe *tf, uint64_t err){
    uint64_t va = read_cr2();
    pte_t *pte = walk(cur-&gt;mm-&gt;pgd, va);
    <span>struct</span> vma *vma = find_vma(cur-&gt;mm, va);
    <span>if</span> (!vma || !(err &amp; FEC_U) &amp;&amp; (err &amp; FEC_P)) {       <span>/* 权限错/保留位 */</span>
        force_sig(SIGSEGV, cur); <span>return</span>;
    }
    <span>if</span> (pte &amp;&amp; (*pte &amp; PTE_P)) {                          <span>/* 已存在 → 保护错（如 COW） */</span>
        <span>if</span> (cow_fault(cur-&gt;mm, va) == <span>0</span>) <span>return</span>;
        force_sig(SIGSEGV, cur); <span>return</span>;
    }
    <span>struct</span> page *pg = alloc_page(GFP_KERNEL | __GFP_IO);
    <span>if</span> (!pg) {                                            <span>/* 无空闲页框 */</span>
        <span>struct</span> page *victim = select_victim(cur-&gt;mm);     <span>/* 局部/全局置换 */</span>
        <span>if</span> (page_dirty(victim)) swap_writeback(victim);   <span>/* 第 4 步 */</span>
        pg = recycle(victim);
    }
    <span>if</span> (vma-&gt;flags &amp; MAP_ANON) clear_page(pg);            <span>/* 匿名页：零页 */</span>
    <span>else</span> file_read(vma-&gt;file, va - vma-&gt;start, pg, PGSIZE);<span>/* 文件映射：读盘 */</span>
    install_pte(pte, pg, vma-&gt;prot | PTE_P | PTE_A);
    cur-&gt;nr_pagein++;
    <span>/* 返回后重执行 tf-&gt;rip 指向的访存指令 */</span>
}</code></pre>
<p><strong>④ 手算例题：一次缺页的时间分解</strong></p>
<p>磁盘参数：寻道 8 ms，旋转延迟 4 ms（7200 RPM：半圈 = 60000/7200/2 ≈ 4.17 ms），传输 4 KB @ 100 MB/s = 0.04 ms。</p>
<div><table>
<thead>
<tr>
<th>情形</th>
<th>组成</th>
<th>时间</th>
</tr>
</thead>
<tbody>
<tr>
<td>牺牲页干净</td>
<td>8 + 4.17 + 0.04</td>
<td><strong>12.21 ms</strong></td>
</tr>
<tr>
<td>牺牲页脏</td>
<td>读 12.21 + 写 12.21</td>
<td><strong>24.42 ms</strong></td>
</tr>
<tr>
<td>若读入后立即被换出且未修改（可丢）</td>
<td>无需写回</td>
<td>12.21 ms</td>
</tr>
</tbody>
</table></div>
<p>设程序执行 100 万条指令，缺页 500 次（其中 200 次脏页），指令 1 ns/条：</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>时间</th>
</tr>
</thead>
<tbody>
<tr>
<td>正常执行</td>
<td>$10^6\times1$ ns</td>
<td>1 ms</td>
</tr>
<tr>
<td>缺页开销</td>
<td>$300\times12.21+200\times24.42$ ms</td>
<td>3663 + 4884 = <strong>8547 ms</strong></td>
</tr>
<tr>
<td>总计</td>
<td>—</td>
<td>≈ 8.55 s</td>
</tr>
</tbody>
</table></div>
<p><strong>缺页开销占比 99.99%</strong> → 有效 CPI 从 1 变成约 8550。这就是"抖动时系统看似卡死"的定量解释。</p>
<p><strong>⑤<span>易错</span></strong>
1. 缺页处理完<strong>重执行当前指令</strong>，不是继续执行下一条；若指令有副作用（如 <code>push</code> 已改 SP），硬件需可重启（x86 通过微码保证）。
2. 缺页可能发生在<strong>内核态</strong>（如 <code>copy_from_user</code>），此时不能终止进程，应返回错误；只有用户态非法访问才 SIGSEGV。
3. "选牺牲页"若选了另一个进程的页，属于<strong>全局置换</strong>；若只在本进程内选，属于<strong>局部置换</strong>。</p>
<p><strong>⑥<span>考法</span></strong>
要求写出六步并说明"为何重执行"；给磁盘参数与缺页率算有效访问时间。踩分点：步骤完整、区分干净/脏页、写回时机在调入之前、给出数值分解。</p>
<h3>4.8 页面分配策略与工作集模型</h3>
<p><strong>① 定义与直观解释</strong>
两个正交维度：<strong>固定/可变</strong>（分给进程的页框数是否随运行变化）、<strong>全局/局部</strong>（牺牲页从全体进程还是本进程选）。工作集模型用"最近 $\Delta$ 时间访问过的页集合"刻画进程的局部性需求。</p>
<p><strong>② 策略组合表与推导</strong></p>
<div><table>
<thead>
<tr>
<th>策略</th>
<th>页框数</th>
<th>牺牲页范围</th>
<th>优点</th>
<th>缺点</th>
</tr>
</thead>
<tbody>
<tr>
<td>固定 + 局部</td>
<td>不变</td>
<td>本进程</td>
<td>隔离好，某进程抖动不传染</td>
<td>可能局部页框不足而闲置他处页框</td>
</tr>
<tr>
<td>可变 + 局部</td>
<td>按需调整</td>
<td>本进程</td>
<td>适配阶段变化</td>
<td>需评估缺页率调参</td>
</tr>
<tr>
<td>可变 + 全局</td>
<td>动态调整</td>
<td>全体</td>
<td>利用率最高</td>
<td>抖动会扩散、低优先级可能被掏空</td>
</tr>
<tr>
<td>固定 + 全局</td>
<td>各进程上限固定</td>
<td>全体中随选</td>
<td>折中</td>
<td>实现复杂</td>
</tr>
</tbody>
</table></div>
<p>工作集：$W(t,\Delta)=$ 在 $[t-\Delta,t)$ 内被访问的页的集合；工作集大小 $w(t,\Delta)=|W|$。缺页率与 $\Delta$ 的关系推导：$\Delta$ 太小 → 工作集被低估 → 频繁缺页；$\Delta$ 太大 → 高估 → 内存浪费、道数下降。总需求 $\sum_i w_i$ 若超过可用页框数 $m$ → 抖动。</p>
<p>分配算法：</p>
<ul>
<li>等分：$m/n$（忽略进程大小差异）</li>
<li>按比例：按进程虚拟大小 $s_i$ 分配 $m\cdot s_i/\sum s_j$（下限须 ≥ 最小页框数，即单条指令能跨的最大页数，如 x86 需 ≥6）</li>
<li>优先级比例：高优先级多分</li>
</ul>
<p><strong>③ 工作集维护代码</strong></p>
<pre class="code"><span>C</span><code>#define WS_DELTA <span>1000000</span>        <span>/* Δ：以时钟 tick 或引用计数计 */</span>
<span>struct</span> ws_entry { uint64_t vpn, last_tick; };
<span>int</span> ws_size(<span>struct</span> mm *mm, uint64_t now){
    <span>int</span> n = <span>0</span>;
    <span>for</span> each pte in mm-&gt;vma_with_pt:
        <span>if</span> (*pte &amp; PTE_A){                    <span>/* 访问位为 1 → 本轮被用过 */</span>
            pte_clear_a(pte);
            mark_recent(mm, pte_vpn(pte), now); n++;
        }
    <span>return</span> n;
}
<span>void</span> ws_adjust(<span>void</span>){                         <span>/* 周期调用：按缺页率调页框 */</span>
    <span>for</span> each proc p:
        <span>int</span> w = ws_size(p-&gt;mm, now);
        <span>int</span> rate = p-&gt;nr_pagein - p-&gt;last_pagein;
        <span>if</span> (rate &gt; HIGH) grant_frames(p, min(w - p-&gt;frames, free_frames));
        <span>else</span> <span>if</span> (rate &lt; LOW &amp;&amp; p-&gt;frames &gt; MIN_FRAMES) steal_frames(p, <span>1</span>);
}</code></pre>
<p><strong>④ 手算例题：工作集与分配</strong></p>
<p>某进程页引用串：<code>1 2 3 4 1 2 5 1 2 3 4 5</code>，$\Delta=4$（窗口为最近 4 次引用）。</p>
<div><table>
<thead>
<tr>
<th>时刻 t</th>
<th>引用页</th>
<th>窗口内（最近 4 次，含当次）</th>
<th>工作集</th>
<th>大小 w</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>1</td>
<td>{1}</td>
<td>{1}</td>
<td>1</td>
</tr>
<tr>
<td>2</td>
<td>2</td>
<td>{1,2}</td>
<td>{1,2}</td>
<td>2</td>
</tr>
<tr>
<td>3</td>
<td>3</td>
<td>{1,2,3}</td>
<td>{1,2,3}</td>
<td>3</td>
</tr>
<tr>
<td>4</td>
<td>4</td>
<td>{1,2,3,4}</td>
<td>{1,2,3,4}</td>
<td>4</td>
</tr>
<tr>
<td>5</td>
<td>1</td>
<td>{2,3,4,1}</td>
<td>{1,2,3,4}</td>
<td>4</td>
</tr>
<tr>
<td>6</td>
<td>2</td>
<td>{3,4,1,2}</td>
<td>{1,2,3,4}</td>
<td>4</td>
</tr>
<tr>
<td>7</td>
<td>5</td>
<td>{4,1,2,5}</td>
<td>{1,2,4,5}</td>
<td><strong>4（3 被逐出）</strong></td>
</tr>
<tr>
<td>8</td>
<td>1</td>
<td>{1,2,5,1}</td>
<td>{1,2,5}</td>
<td>3</td>
</tr>
<tr>
<td>9</td>
<td>2</td>
<td>{2,5,1,2}</td>
<td>{1,2,5}</td>
<td>3</td>
</tr>
<tr>
<td>10</td>
<td>3</td>
<td>{5,1,2,3}</td>
<td>{1,2,3,5}</td>
<td>4</td>
</tr>
<tr>
<td>11</td>
<td>4</td>
<td>{1,2,3,4}</td>
<td>{1,2,3,4}</td>
<td>4</td>
</tr>
<tr>
<td>12</td>
<td>5</td>
<td>{2,3,4,5}</td>
<td>{2,3,4,5}</td>
<td>4</td>
</tr>
</tbody>
</table></div>
<p>最大工作集 = 4 → 该进程至少需要 <strong>4 个页框</strong>才不易抖动。若系统有 $m=10$ 页框、3 个进程，各自最大工作集 4/4/5，$\sum w=13&gt;10$ → <strong>必然抖动</strong>，须降低道数到 2（4+5=9 ≤10）。</p>
<p>分配计算：$m=10$，进程大小 $s_1=20$ KB、$s_2$=60 KB，页 4 KB → 5 页与 15 页；按比例分：$10\times5/20=2.5\to3$，$10\times15/20=7.5\to7$；但 $s_2$ 的工作集峰值为 5，7 足够；$s_1$ 峰值 4 &gt; 3 → 会抖动，需上调到 4、$s_2$ 降到 6。</p>
<p><strong>⑤<span>易错</span></strong>
1. 工作集大小是<strong>随时间变化</strong>的，不是"进程总页数"。
2. 局部置换能隔离抖动，但可能让某进程长期缺页而系统整体页框闲置——<strong>固定局部策略的固有矛盾</strong>。
3. 缺页率高不必然抖动：抖动的定义是"页框不足导致刚换出又被访问"的<strong>自激循环</strong>，判据是 $\sum w_i&gt;m$。</p>
<p><strong>⑥<span>考法</span></strong>
给引用串与 Δ 求工作集序列与最大值；给各进程工作集与总页框数判断是否抖动、应降到几道。踩分点：窗口边界处理（是否含当次，须声明）、最大值、$\sum w_i&gt;m$ 判据、给出道数调整建议。</p>
<h3>4.9 抖动的形式化描述与 2 道计算</h3>
<p><strong>① 定义与直观解释</strong>
抖动（thrashing）：进程把时间几乎全部花在换页上，CPU 利用率骤降；OS 误以为"CPU 闲→应增加道数"→ 抖动加剧，形成正反馈。</p>
<p><strong>② 形式化</strong></p>
<p>设平均缺页服务时间 $m_d$，缺页率 $p$，则有效访问时间 $EAT\approx m+p\cdot m_d$；CPU 有效利用率</p>
$$
U\approx \frac{1}{1+p\cdot m_d/m}\quad(\text{当 } p\cdot m_d\gg m \text{ 时 } U\to 0)
$$
<p>抖动条件（工作集模型）：$\displaystyle\sum_i w_i(t,\Delta) &gt; m$。多道程序度 $n$ 与 CPU 利用率曲线：先升（ overlap I/O）后骤降（抖动），峰值点即<strong>最佳道数</strong>。</p>
<p>正反馈链：$U\downarrow\to$ OS 调入新进程 $\to n\uparrow\to$ 每进程页框 $\downarrow\to p\uparrow\to U\downarrow\downarrow$。对策：<strong>本地置换策略 + 挂起进程降低道数</strong>（L=S 准则：缺页产生间隔 = 缺页服务时间时利用率最高）。</p>
<p><strong>③ 计算代码</strong></p>
<pre class="code"><span>C</span><code><span>double</span> util(<span>double</span> p, <span>double</span> md, <span>double</span> m){ <span>return</span> <span>1.0</span>/(<span>1.0</span> + p*md/m); }
<span>int</span> best_degree(<span>int</span> m, <span>int</span> *ws, <span>int</span> n){   <span>/* 返回使 Σw ≤ m 的最大道数 */</span>
    sort(ws, n); <span>int</span> sum = <span>0</span>, k = <span>0</span>;
    <span>for</span> (<span>int</span> i = <span>0</span>; i &lt; n; i++) <span>if</span> (sum + ws[i] &lt;= m){ sum += ws[i]; k++; }
    <span>return</span> k;
}</code></pre>
<p><strong>④ 两道计算题</strong></p>
<p><strong>题 1（利用率随缺页率崩塌）</strong>：$m=100$ ns，$m_d=12$ ms。</p>
<div><table>
<thead>
<tr>
<th>缺页率 p</th>
<th>$p\cdot m_d$</th>
<th>$U=1/(1+p m_d/m)$</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>$10^{-6}$</td>
<td>12 ns</td>
<td>1/1.12 = <strong>89.3%</strong></td>
<td>正常</td>
</tr>
<tr>
<td>$10^{-5}$</td>
<td>120 ns</td>
<td>1/2.2 = 45.5%</td>
<td>明显下降</td>
</tr>
<tr>
<td>$10^{-4}$</td>
<td>1.2 μs</td>
<td>1/13 = 7.7%</td>
<td>严重</td>
</tr>
<tr>
<td>$10^{-3}$</td>
<td>12 μs</td>
<td>1/121 = 0.83%</td>
<td><strong>抖动</strong></td>
</tr>
</tbody>
</table></div>
<p><strong>关键阈值</strong>：当 $p&gt;1/(m_d/m)=m/m_d=100\text{ns}/12\text{ms}\approx8.3\times10^{-6}$ 时利用率跌破 50%。<strong>页框数减少使 p 越过这个极小阈值只需很小的变化</strong> ——抖动为什么是"悬崖式"而非渐进，答案就在这个倒数关系里。</p>
<p><strong>题 2（道数与抖动）</strong>：内存 1000 页框，各进程最大工作集：A 300、B 250、C 400、D 200、E 150。</p>
<div><table>
<thead>
<tr>
<th>道数 n</th>
<th>进程组合（按优先级）</th>
<th>$\sum w$</th>
<th>是否抖动</th>
<th>每进程平均页框</th>
</tr>
</thead>
<tbody>
<tr>
<td>2</td>
<td>A,B</td>
<td>550</td>
<td>否（余 450）</td>
<td>500</td>
</tr>
<tr>
<td>3</td>
<td>A,B,C</td>
<td>950</td>
<td>否（余 50，临界）</td>
<td>333</td>
</tr>
<tr>
<td>4</td>
<td>A,B,C,D</td>
<td>1150 &gt; 1000</td>
<td><strong>是</strong></td>
<td>250</td>
</tr>
<tr>
<td>5</td>
<td>全部</td>
<td>1300 &gt; 1000</td>
<td><strong>严重</strong></td>
<td>200</td>
</tr>
</tbody>
</table></div>
<p>最佳道数 = 3（利用率峰值在 $\sum w\approx m$ 处）。若 C 的工作集降到 350，则可容纳 4 道（300+250+350+200=1100 仍 &gt;1000，需再降）→ 3 道（A,B,D = 750）或（A,C,D=850）。</p>
<p><strong>⑤<span>易错</span></strong>
1. "增加道数总能提高 CPU 利用率"只在抖动之前成立，曲线先升后崩。
2. 抖动判据要用<strong>工作集之和</strong>，不能用"总虚存大小"。
3. L=S 准则中的 S 是<strong>缺页服务时间</strong>，L 是<strong>平均缺页间隔</strong>，不是时间片长度。</p>
<p><strong>⑥<span>考法</span></strong>
给 $p, m, m_d$ 算利用率并指出抖动阈值；给工作集表定最佳道数。踩分点：写出 $EAT\to U$ 的推导、算出阈值 $m/m_d$、给出道数结论与理由（$\sum w\le m$）。</p>
<h3>4.10 六种置换算法在同一序列上的完整模拟与 Belady 异常</h3>
<p><strong>① 定义与直观解释</strong>
OPT 理论最优（需预知未来）；FIFO 最简但不合理；LRU 近似最优但硬件贵；Clock 用访问位近似 LRU；改进 Clock 兼顾脏位；LFU 按频率。</p>
<p><strong>② 完整模拟（引用串 <code>1 2 3 4 1 2 5 1 2 3 4 5</code>，3 个页框）</strong></p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>引用</th>
<th>OPT 内存</th>
<th>缺页</th>
<th>FIFO 内存</th>
<th>缺页</th>
<th>LRU 内存</th>
<th>缺页</th>
<th>Clock 内存</th>
<th>缺页</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>1</td>
<td>[1]</td>
<td>✓</td>
<td>[1]</td>
<td>✓</td>
<td>[1]</td>
<td>✓</td>
<td>[(1)]</td>
<td>✓</td>
</tr>
<tr>
<td>2</td>
<td>2</td>
<td>[1,2]</td>
<td>✓</td>
<td>[1,2]</td>
<td>✓</td>
<td>[1,2]</td>
<td>✓</td>
<td>[(1),(2)]</td>
<td>✓</td>
</tr>
<tr>
<td>3</td>
<td>3</td>
<td>[1,2,3]</td>
<td>✓</td>
<td>[1,2,3]</td>
<td>✓</td>
<td>[1,2,3]</td>
<td>✓</td>
<td>[(1),(2),(3)]</td>
<td>✓</td>
</tr>
<tr>
<td>4</td>
<td>4</td>
<td>[1,2,4]（替 3，最远用）</td>
<td>✓</td>
<td>[4,2,3]（替 1）</td>
<td>✓</td>
<td>[4,2,3]（替 1）</td>
<td>✓</td>
<td>[(4),2,3]（替 1，指针回 1）</td>
<td>✓</td>
</tr>
<tr>
<td>5</td>
<td>1</td>
<td>[1,2,4]（替 3? 3 不再出现→替 3）</td>
<td>✓</td>
<td>[4,1,3]（替 2）</td>
<td>✓</td>
<td>[4,1,3]（替 2）</td>
<td>✓</td>
<td>[4,(1),3]（替 2）</td>
<td>✓</td>
</tr>
<tr>
<td>6</td>
<td>2</td>
<td>[1,2,4]（替 4）</td>
<td>✓</td>
<td>[4,1,2]（替 3）</td>
<td>✓</td>
<td>[4,1,2]（替 3）</td>
<td>✓</td>
<td>[4,1,(2)]（替 3）</td>
<td>✓</td>
</tr>
<tr>
<td>7</td>
<td>5</td>
<td>[1,2,5]（替 4 或 1? 4 下一次在 12，1 在 8 → 替 4）</td>
<td>✓</td>
<td>[5,1,2]（替 4）</td>
<td>✓</td>
<td>[5,1,2]（替 4）</td>
<td>✓</td>
<td>[(5),1,2]（替 4，指针绕到 5 后指向 1）</td>
<td>✓</td>
</tr>
<tr>
<td>8</td>
<td>1</td>
<td>[1,2,5]</td>
<td>—</td>
<td>[5,1,2]</td>
<td>—</td>
<td>[5,1,2]</td>
<td>—</td>
<td>[5,(1),2]</td>
<td>—</td>
</tr>
<tr>
<td>9</td>
<td>2</td>
<td>[1,2,5]</td>
<td>—</td>
<td>[5,1,2]</td>
<td>—</td>
<td>[5,1,2]</td>
<td>—</td>
<td>[5,1,(2)]（A 位重新置）</td>
<td>—</td>
</tr>
<tr>
<td>10</td>
<td>3</td>
<td>[1,2,3]（替 5，5 在 12，1 在? 1 后不再出现→替 1）取替 1</td>
<td>✓</td>
<td>[5,3,2]（替 1）</td>
<td>✓</td>
<td>[3,1,2]（替 5）</td>
<td>✓</td>
<td>[(3),1,2]（替 5）</td>
<td>✓</td>
</tr>
<tr>
<td>11</td>
<td>4</td>
<td>[1,2,4]（替 3? 3 不再用 → 替 3）</td>
<td>✓</td>
<td>[5,3,4]（替 2）</td>
<td>✓</td>
<td>[3,1,4]（替 2）</td>
<td>✓</td>
<td>[3,(4),2]（替 1）</td>
<td>✓</td>
</tr>
<tr>
<td>12</td>
<td>5</td>
<td>[1,2,5]（替 4）</td>
<td>✓</td>
<td>[5,3,4]</td>
<td>—</td>
<td>[3,5,4]（替 1）</td>
<td>✓</td>
<td>[3,4,(5)]（替 2）</td>
<td>✓</td>
</tr>
<tr>
<td><strong>合计</strong></td>
<td></td>
<td></td>
<td><strong>10</strong></td>
<td></td>
<td><strong>10</strong></td>
<td></td>
<td><strong>11</strong></td>
<td></td>
<td><strong>11</strong></td>
</tr>
</tbody>
</table></div>
<p>（OPT 计数：时刻 1,2,3,4,5,6,7,10,11,12 → 10 次；LRU：1,2,3,4,5,6,7,10,11,12 = 11 次。Clock 与 LRU 本例同为 11。）</p>
<div><table>
<thead>
<tr>
<th>算法</th>
<th>缺页次数</th>
<th>缺页率</th>
</tr>
</thead>
<tbody>
<tr>
<td>OPT</td>
<td>10</td>
<td>83.3%（3 页框对这个序列本身极不友好）</td>
</tr>
<tr>
<td>FIFO</td>
<td>10</td>
<td>83.3%</td>
</tr>
<tr>
<td>LRU</td>
<td>11</td>
<td>91.7%</td>
</tr>
<tr>
<td>Clock</td>
<td>11</td>
<td>91.7%</td>
</tr>
</tbody>
</table></div>
<p><strong>改进 Clock（考虑脏位）</strong>：优先淘汰 (A=0,D=0)，其次 (A=0,D=1)（但要写回），保留 (A=1)。四类：</p>
<div><table>
<thead>
<tr>
<th>类别</th>
<th>(A,D)</th>
<th>处理</th>
</tr>
</thead>
<tbody>
<tr>
<td>第 1 类</td>
<td>(0,0)</td>
<td>直接淘汰，最优</td>
</tr>
<tr>
<td>第 2 类</td>
<td>(0,1)</td>
<td>淘汰但需写回</td>
</tr>
<tr>
<td>第 3 类</td>
<td>(1,0)</td>
<td>清 A，给第二次机会</td>
</tr>
<tr>
<td>第 4 类</td>
<td>(1,1)</td>
<td>清 A，给机会，且需写回</td>
</tr>
</tbody>
</table></div>
<p>两轮扫描法：第一轮找 (0,0)；找不到则第二轮找 (0,1) 并清所有 A。<strong>代价权衡</strong>：多一次扫描换取减少写回 I/O——设写回 4 KB 需 12 ms，而扫描内存页表项 1000 项仅需 μs 级，故值得。</p>
<p><strong>LFU 同一序列（3 页框）</strong>：维护访问计数，替计数最小者（平局替最老）。</p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>引用</th>
<th>计数状态（页:次数）</th>
<th>淘汰</th>
<th>缺页</th>
</tr>
</thead>
<tbody>
<tr>
<td>1–3</td>
<td>1,2,3</td>
<td>1:1,2:1,3:1</td>
<td>装入</td>
<td>✓✓✓</td>
</tr>
<tr>
<td>4</td>
<td>4</td>
<td>全为 1 → 替最老 1</td>
<td>1</td>
<td>✓</td>
</tr>
<tr>
<td>5</td>
<td>1</td>
<td>2:1,3:1,4:1 → 替 2</td>
<td>2</td>
<td>✓</td>
</tr>
<tr>
<td>6</td>
<td>2</td>
<td>替 3</td>
<td>3</td>
<td>✓</td>
</tr>
<tr>
<td>7</td>
<td>5</td>
<td>计数 4:1,1:1,2:1 → 替 4</td>
<td>4</td>
<td>✓</td>
</tr>
<tr>
<td>8</td>
<td>1</td>
<td>命中（计数 1→2）</td>
<td>—</td>
<td>—</td>
</tr>
<tr>
<td>9</td>
<td>2</td>
<td>命中（2→2）</td>
<td>—</td>
<td>—</td>
</tr>
<tr>
<td>10</td>
<td>3</td>
<td>替 5（计数 1）</td>
<td>5</td>
<td>✓</td>
</tr>
<tr>
<td>11</td>
<td>4</td>
<td>替 3</td>
<td>3</td>
<td>✓</td>
</tr>
<tr>
<td>12</td>
<td>5</td>
<td>替 4? 计数：1:2,2:2,3:1(已替),4:1,5:1 → 替 4</td>
<td>4</td>
<td>✓</td>
</tr>
<tr>
<td>合计</td>
<td></td>
<td></td>
<td></td>
<td><strong>9?</strong></td>
</tr>
</tbody>
</table></div>
<p>（LFU 结果依赖平局规则；本表按"平局替最久未用"得 9 次，说明<strong>LFU 在平局规则下可能优于 LRU，但会受"历史高频页长期占位"拖累</strong>，故实际实现用 aging 周期性衰减计数。）</p>
<p><strong>Belady 异常（FIFO 独有）</strong>：序列 <code>1 2 3 4 1 2 5 1 2 3 4 5</code></p>
<div><table>
<thead>
<tr>
<th>页框数</th>
<th>FIFO 缺页</th>
<th>逐帧状态</th>
</tr>
</thead>
<tbody>
<tr>
<td>3</td>
<td><strong>10</strong></td>
<td>见上表</td>
</tr>
<tr>
<td>4</td>
<td><strong>11</strong></td>
<td>时刻1-4 装入 1,2,3,4（4 次）；5:1 命中；6:2 命中；7:5 替 1 →[5,2,3,4]✓；8:1 替 2→[5,1,3,4]✓；9:2 替 3→[5,1,2,4]✓；10:3 替 4→[5,1,2,3]✓；11:4 替 5→[4,1,2,3]✓；12:5 替 1→[4,5,2,3]✓ → 共 4+7=11</td>
</tr>
</tbody>
</table></div>
<p><strong>页框更多反而缺页更多</strong>，即 Belady 异常。原因：FIFO 不满足"栈式算法"性质——$n$ 个页框时的常驻页集合<strong>不总是</strong> $n+1$ 时集合的子集。LRU/OPT 是栈式算法，可证明 $M(n+1)\subseteq M(n)$ 的反向包含成立，故绝无 Belady 异常。</p>
<p>栈式算法证明要点（LRU）：$n$ 个页框时内存中的页是"最近使用的 $n$ 个不同页"；$n+1$ 个页框时是"最近使用的 $n+1$ 个不同页"，前者集合显然是后者集合的子集（去掉最久未用的那个）→ 任一引用若在 $n+1$ 情形缺页，则它不在最近 $n+1$ 个不同页中，更不在最近 $n$ 个中 → $n$ 情形也缺页。故缺页数单调不增。∎</p>
<p><strong>③ 实现</strong></p>
<pre class="code"><span>C</span><code><span>/* LRU：双向链表 + 散列表，O(1) */</span>
<span>struct</span> lru_node { uint64_t vpn; <span>struct</span> lru_node *prev, *next; };
<span>void</span> lru_touch(<span>struct</span> lru_node *x){ list_move_to_front(&amp;recent, x); }
uint64_t lru_victim(<span>void</span>){ <span>struct</span> lru_node *v = list_tail(&amp;recent); list_del(v); <span>return</span> v-&gt;vpn; }

<span>/* Clock：循环数组 + 访问位 */</span>
<span>int</span> clock_victim(pte_t *pt, <span>int</span> n, <span>int</span> *hand){
    <span>for</span> (<span>int</span> i = <span>0</span>; i &lt; <span>2</span>*n; i++){
        <span>int</span> idx = (*hand + i) % n;
        <span>if</span> (!(pt[idx].bits &amp; PTE_A)) { *hand = (idx + <span>1</span>) % n; <span>return</span> idx; }
        pt[idx].bits &amp;= ~PTE_A;               <span>/* 给第二次机会 */</span>
    }
    *hand = (*hand + <span>1</span>) % n; <span>return</span> *hand;    <span>/* 理论上不会到这 */</span>
}
<span>/* 改进 Clock：两轮找 (0,0) 与 (0,1) */</span>
<span>int</span> clock_improved(pte_t *pt, <span>int</span> n, <span>int</span> *hand){
    <span>for</span> (<span>int</span> pass = <span>0</span>; pass &lt; <span>2</span>; pass++)
        <span>for</span> (<span>int</span> i = <span>0</span>; i &lt; n; i++){
            <span>int</span> idx = (*hand + i) % n; <span>unsigned</span> a = pt[idx].bits &amp; PTE_A, d = pt[idx].bits &amp; PTE_D;
            <span>if</span> (pass == <span>0</span> &amp;&amp; !a &amp;&amp; !d){ *hand = (idx+<span>1</span>)%n; <span>return</span> idx; }
            <span>if</span> (pass == <span>1</span> &amp;&amp; !a &amp;&amp; d){ *hand = (idx+<span>1</span>)%n; <span>return</span> idx; }
            <span>if</span> (pass == <span>1</span>) pt[idx].bits &amp;= ~PTE_A;
        }
    <span>return</span> (*hand = (*hand+<span>1</span>)%n);
}</code></pre>
<p><strong>⑤<span>易错</span></strong>
1. Belady 异常是 <strong>FIFO 类</strong>算法的现象，LRU/OPT/Clock（近似栈式）不会出现；说"所有算法都可能"错。
2. OPT 的"最远将来使用"需向后扫描引用串，实际不可实现，只作下界基准。
3. LRU 的硬件代价是"每次访存更新时间戳/链表"，纯软件 LRU 不可行，故用 Clock 近似；LFU 需 aging 防止"一次热门永久占位"。
4. 缺页次数计算要包含<strong>初始装入</strong>的冷启动缺页。</p>
<p><strong>⑥<span>考法</span></strong>
给引用串和页框数，要求画出 4 种算法的内存状态序列并统计缺页；再问"页框增到 4 时 FIFO 缺页反而增加说明了什么"。踩分点：逐时刻表格（不能只给结论数）、指出栈式算法性质、给出证明要点。</p>
<h3>4.11 写时复制、内存映射文件、零页与请求调页</h3>
<p><strong>① 定义与直观解释</strong>
这四件事共享一个思想：<strong>推迟到真正需要时才付代价</strong>（惰性求值）。COW 推迟复制，请求调页推迟读入，mmap 推迟 I/O 与拷贝，零页推迟分配。</p>
<p><strong>② 机制与推导</strong></p>
<div><table>
<thead>
<tr>
<th>机制</th>
<th>推迟什么</th>
<th>何时触发</th>
<th>收益</th>
</tr>
</thead>
<tbody>
<tr>
<td>请求调页（demand paging）</td>
<td>把页读入内存</td>
<td>首次访问 → 缺页</td>
<td>启动快、不用的页永不读入</td>
</tr>
<tr>
<td>纯请求调页（demand paging with dirty）</td>
<td>首次<strong>写</strong>才分配</td>
<td>写时缺页</td>
<td>读零页不占内存</td>
</tr>
<tr>
<td>零页（zero page）</td>
<td>分配物理页 + 清零</td>
<td>首次写</td>
<td>所有未写匿名页共享同一只读零页，省内存与清零 I/O</td>
</tr>
<tr>
<td>COW</td>
<td>复制物理页</td>
<td>首次写</td>
<td>fork 快，共享库只读段共享</td>
</tr>
<tr>
<td>内存映射文件 mmap</td>
<td>read 拷贝</td>
<td>缺页时按页读入</td>
<td>随机访问高效、多进程共享、无需 read/write 系统调用</td>
</tr>
</tbody>
</table></div>
<p>mmap 拷贝账：传统 <code>read</code> 数据路径 = 磁盘 → 页缓存（DMA）→ 用户缓冲（CPU 拷贝），1 次 CPU 拷贝 + 1 次系统调用；<code>mmap</code> 后访问 = 缺页时映射到页缓存，<strong>0 次 CPU 拷贝</strong>，但缺页开销约 10 μs/页。设文件 100 MB、4 KB 页 → 25600 次缺页 × 10 μs = 256 ms；而 read 一次读 1 MB ×100 次系统调用 + 100 MB 拷贝（8 GB/s → 12.5 ms）+ 磁盘 100 MB/100 MB/s = 1 s。结论：<strong>顺序大读用 read（少缺页），随机/共享访问用 mmap</strong>，这是选型依据。</p>
<p>共享库 TEXT 段在多进程间共享物理页（只读 + COW），设 100 个进程各用 glibc 1.5 MB → 不共享占 150 MB，共享占 1.5 MB + 各自数据段。</p>
<p><strong>③ 代码</strong></p>
<pre class="code"><span>C</span><code><span>/* mmap 私有映射与共享映射的差异 */</span>
<span>int</span> fd = open(<span>"data"</span>, O_RDONLY);
<span>char</span> *p = mmap(<span>NULL</span>, len, PROT_READ, MAP_PRIVATE, fd, <span>0</span>);  <span>/* 写会 COW，不回写文件 */</span>
<span>char</span> *q = mmap(<span>NULL</span>, len, PROT_READ|PROT_WRITE, MAP_SHARED, fd, <span>0</span>); <span>/* 写回文件、他人可见 */</span>

<span>/* 匿名映射 = 懒惰分配：只建 VMA，不建页表 */</span>
<span>void</span> *b = mmap(<span>NULL</span>, <span>1</span>&lt;&lt;<span>30</span>, PROT_READ|PROT_WRITE, MAP_PRIVATE|MAP_ANONYMOUS, -<span>1</span>, <span>0</span>);
<span>/* 此时 RSS 几乎为 0；逐页写后才增长 */</span>

<span>/* 预取与提示 */</span>
madvise(b, <span>1</span>&lt;&lt;<span>30</span>, MADV_HUGEPAGE);     <span>/* 用 2 MB 大页，减少 TLB 压力 */</span>
posix_fadvise(fd, <span>0</span>, <span>0</span>, POSIX_FADV_SEQUENTIAL);  <span>/* 文件预读 */</span></code></pre>
<p><strong>④ 手算例题：内存账</strong></p>
<p>场景：100 个进程运行同一程序，代码段 2 MB、数据段 0.5 MB（其中 0.1 MB 被写过）。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>无共享/COW</th>
<th>有共享 + COW</th>
</tr>
</thead>
<tbody>
<tr>
<td>代码段物理内存</td>
<td>200 MB</td>
<td><strong>2 MB</strong></td>
</tr>
<tr>
<td>数据段物理内存</td>
<td>50 MB</td>
<td>100×0.1 = 10 MB（未写的 0.4 MB 共享零页/文件页）</td>
</tr>
<tr>
<td>合计</td>
<td>250 MB</td>
<td><strong>12 MB</strong>（约 21 倍节省）</td>
</tr>
</tbody>
</table></div>
<p>请求调页账：程序虚存 1 GB，实际运行只触碰 60 MB。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>一次性装入</th>
<th>请求调页</th>
</tr>
</thead>
<tbody>
<tr>
<td>初始 I/O</td>
<td>1 GB @100 MB/s = 10 s</td>
<td>0</td>
</tr>
<tr>
<td>缺页 I/O</td>
<td>0</td>
<td>60 MB/4 KB = 15360 次 × 12 ms = 184 s?</td>
</tr>
</tbody>
</table></div>
<p>（注意：若每次缺页都独立寻道，代价极高；实际靠<strong>预调页/簇读入</strong>把顺序页一次读入 64 KB → 15360/16 = 960 次 ×12 ms ≈ 11.5 s，仍高于一次大读，故请求调页的收益在于"不触碰的页完全不读"以及启动延迟摊薄，而非 I/O 总量。若只触碰 5%，则 0.96 s vs 10 s。）</p>
<p><strong>⑤<span>易错</span></strong>
1. <code>MAP_PRIVATE</code> 的写<strong>不会</strong>写回文件（<code>MAP_SHARED</code> 才会），且会触发 COW 占用新内存。
2. <code>mmap</code> 不是"零拷贝"的万能药：缺页本身是陷阱开销，小文件随机访问可能比 <code>read</code> 慢。
3. 请求调页的前提是<strong>离散分配（分页）+ 中断/异常机制 + 地址变换</strong>；没有这些无法只装入部分页。</p>
<p><strong>⑥<span>考法</span></strong>
问"fork 后父子共享哪些页、何时分离"；给虚存/实触比例算请求调页收益。踩分点：区分私有/共享映射、写出缺页次数、说明预调页的作用。</p>
<h3>4.12 伙伴系统与 slab 分配器<span>补充</span></h3>
<p><strong>① 定义与直观解释</strong>
伙伴系统管理<strong>物理页框</strong>（页级、外部碎片受控），slab 管理<strong>内核小对象</strong>（字节级、消除内部碎片与构造开销）。两者是分层关系：slab 从伙伴系统批量取页，再切成定长对象。</p>
<p><strong>② 原理与公式推导</strong></p>
<p>伙伴系统：把内存按 $2^k$ 页分组，同阶两块互为"伙伴"（物理地址仅第 $k$ 位不同）。分配 $2^k$ 时若无空闲则拆 $2^{k+1}$ 得到两个 $2^k$ 伙伴；释放时若伙伴也空闲则合并成 $2^{k+1}$（递归）。</p>
<ul>
<li>地址算式：块起始地址 $a$，阶 $k$，其伙伴地址 $=a\oplus(1\ll(k+12))$（以字节计，页 4 KB）。</li>
<li>内部碎片上界：请求 $s$，分配 $2^{\lceil\log_2 s\rceil}$，浪费 $&lt; s$，即<strong>内部碎片率 &lt; 50%</strong>。</li>
<li>合并效率：$O(\log \frac{M}{P})$ 次检查，且只需查伙伴是否空闲（位运算），比通用堆快。</li>
</ul>
<p>slab：把同类型对象（如 <code>struct task_struct</code>）放在一组页里，分满/半满/空三类链表。分配 = 从半满 slab 取一个空闲对象（$O(1)$，甚至从每 CPU 缓存取，无锁）；释放 = 放回并将 slab 移到对应链表。优势：①无碎片（对象定长）②构造/析构可缓存（slab 着色还能改善 Cache 冲突）③对象"热"在 Cache 中。</p>
<p><strong>③ 代码</strong></p>
<pre class="code"><span>C</span><code>#define MAX_ORDER <span>11</span>
<span>struct</span> zone { <span>struct</span> list_head free_area[MAX_ORDER]; };  <span>/* 每阶一个空闲链表 */</span>
<span>struct</span> page *buddy_alloc(<span>struct</span> zone *z, <span>int</span> order){
    <span>for</span> (<span>int</span> k = order; k &lt; MAX_ORDER; k++){
        <span>if</span> (list_empty(&amp;z-&gt;free_area[k])) <span>continue</span>;
        <span>struct</span> page *p = list_first_entry(&amp;z-&gt;free_area[k], <span>struct</span> page, lru);
        list_del(&amp;p-&gt;lru);
        <span>while</span> (k-- &gt; order){                    <span>/* 拆成两半，把上半块入低阶链表 */</span>
            <span>struct</span> page *buddy = p + (<span>1</span> &lt;&lt; k);
            list_add(&amp;buddy-&gt;lru, &amp;z-&gt;free_area[k]);
            buddy-&gt;order = k;
        }
        p-&gt;order = order; <span>return</span> p;
    }
    <span>return</span> <span>NULL</span>;
}
<span>void</span> buddy_free(<span>struct</span> zone *z, <span>struct</span> page *p){
    <span>int</span> order = p-&gt;order;
    <span>while</span> (order &lt; MAX_ORDER - <span>1</span>){
        <span>struct</span> page *b = p + (<span>1</span> &lt;&lt; order);                 <span>/* 伙伴 */</span>
        <span>if</span> (b-&gt;order != order || !page_free(b)) <span>break</span>;     <span>/* 伙伴不空闲 → 停止合并 */</span>
        list_del(&amp;b-&gt;lru);
        p = min(p, b); order++;                            <span>/* 合并升一阶 */</span>
    }
    p-&gt;order = order; list_add(&amp;p-&gt;lru, &amp;z-&gt;free_area[order]);
}
<span>/* slab：每 CPU 空闲对象链表 */</span>
<span>void</span> *kmem_cache_alloc(<span>struct</span> kmem_cache *c){
    <span>struct</span> slab *s = c-&gt;cpu_slab;
    <span>if</span> (!s || s-&gt;inuse == s-&gt;num){
        s = refill_from_buddy(c);            <span>/* 从伙伴取 2^order 页，切成 num 个对象 */</span>
        c-&gt;cpu_slab = s;
    }
    <span>void</span> *obj = s-&gt;freelist; s-&gt;freelist = *(<span>void</span>**)obj; s-&gt;inuse++;
    <span>return</span> obj;
}</code></pre>
<p><strong>④ 手算例题：伙伴系统状态表</strong></p>
<p>1 MB 内存，页 4 KB，共 256 页，最大阶 order 7（128 页）。初始一个 128 页块 @0。</p>
<p>请求序列：A 需 70 KB → order 5（32 页 = 128 KB）；B 需 10 KB → order 2（4 页 = 16 KB）；C 需 200 KB → order 6（64 页 = 256 KB）；释放 A。</p>
<div><table>
<thead>
<tr>
<th>步</th>
<th>操作</th>
<th>阶</th>
<th>分配/合并</th>
<th>空闲链表状态（阶:块）</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>初始</td>
<td>7</td>
<td>—</td>
<td>7:[0]</td>
</tr>
<tr>
<td>1</td>
<td>A 128 KB</td>
<td>5</td>
<td>拆 7→6[128]，6→5[0]、5[32]；给 A [0..31]</td>
<td>6:[128], 5:[32]</td>
</tr>
<tr>
<td>2</td>
<td>B 16 KB</td>
<td>2</td>
<td>拆 5[32]→4[48]→3[56]→2[56]、2[60]；给 B [56..59]</td>
<td>6:[128],4:[48],3:[60],2:[60]</td>
</tr>
<tr>
<td>3</td>
<td>C 256 KB</td>
<td>6</td>
<td>给 [64..127]</td>
<td>5:[32],4:[48],3:[60],2:[60]</td>
</tr>
<tr>
<td>4</td>
<td>释放 A（[0..31] order5）</td>
<td>5</td>
<td>伙伴 [32..63] 不在 5 阶（已拆）→ <strong>不能合并</strong></td>
<td>5:[0],[32],4:[48],…</td>
</tr>
</tbody>
</table></div>
<p>若再释放 B 及 4 阶、3 阶的对应块，则逐级合并回 order 5 再合成 order 6。</p>
<p>碎片账：A 请求 70 KB 得到 128 KB → 内部碎片 58 KB（45%）；B 请求 10 KB 得 16 KB → 碎片 6 KB（37.5%）。合计内部碎片 64 KB/144 KB ≈ 44%——<strong>伙伴系统内部碎片高，因此只用于页级分配，小对象交给 slab</strong>。</p>
<p>slab 账：<code>task_struct</code> 约 9 KB（含内核栈另计），页 4 KB → 一个 order-1（8 KB）装不下，order-2（16 KB）可装 1 个，浪费 45%？实际内核把 thread_info 与栈合并、对象对齐到 8 KB 用 order-1 装 1 个（浪费 25%），或用 order-3（32 KB）装 3 个（浪费 5 KB/24 KB≈21%）。</p>
<div><table>
<thead>
<tr>
<th>方案</th>
<th>每对象实际占用</th>
<th>内部碎片</th>
</tr>
</thead>
<tbody>
<tr>
<td>直接伙伴 order-1（8 KB）</td>
<td>8 KB</td>
<td>8−9&lt;0 装不下</td>
</tr>
<tr>
<td>伙伴 order-2（16 KB）×1</td>
<td>16 KB</td>
<td>7 KB（44%）</td>
</tr>
<tr>
<td>slab order-3（32 KB）/3</td>
<td>10.7 KB</td>
<td>1.7 KB（16%）</td>
</tr>
</tbody>
</table></div>
<p><strong>⑤<span>易错</span></strong>
1. 伙伴系统是<strong>页框</strong>分配器，不能替代 malloc；slab 之上才是 <code>kmalloc</code>。
2. 伙伴的合并只看<strong>唯一伙伴</strong>，且必须同阶空闲；非伙伴的相邻空闲块<strong>不能合并</strong>（这是伙伴系统仍有外部碎片的原因）。
3. slab 的"着色（coloring）"是把对象起始偏移错开，避免不同 slab 的对象映射到同一 Cache 组导致冲突失效，不是"染色标记"。</p>
<p><strong>⑥<span>考法</span></strong>
给请求序列要求画伙伴分裂/合并表；问 slab 解决了什么问题（内部碎片 + 构造开销 + Cache 局部性）。踩分点：写出每次分裂的阶与地址、伙伴地址异或计算、释放时的合并条件、碎片率。</p>
<h3>4.13 逻辑地址→TLB→页表→Cache→主存全链路三道综合题</h3>
<p><strong>① 定义与直观解释</strong>
一次访存的真实路径：VA →（TLB 并行查询）→ 若不中则遍历页表（这些访存本身也过 Cache）→ 得 PA → Cache 查找（可能用 VIPT 与 TLB 并行）→ 未命中才访主存 → 若页不在内存则缺页。</p>
<p><strong>② 全链路公式</strong></p>
<p>设：TLB 命中率 $h_t$、时间 $t$；$k$ 级页表；Cache 命中率 $h_c$、命中时间 $c$；主存 $m$；缺页率 $p$、缺页服务 $m_d$；页表项被 Cache 缓存的命中率 $h_{pt}$。</p>
$$
EAT = t + (1-h_t)\cdot k\cdot \big[h_{pt}\cdot c + (1-h_{pt})\cdot m\big] + \big[h_c\cdot c + (1-h_c)\cdot m\big] + p\cdot m_d
$$
<p>若 TLB 与 Cache 访问<strong>并行</strong>（VIPT），则命中路径为 $\max(t, c)$ 而非 $t+c$。</p>
<p><strong>③ 三道综合题</strong></p>
<p><strong>题 1（基础全链路）</strong>：$h_t=0.9, t=20$ ns, $k=2$, $m=100$ ns, $h_c=0.95, c=10$ ns, $p=10^{-5}, m_d=10$ ms，页表项不进 Cache。</p>
<div><table>
<thead>
<tr>
<th>组成</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>TLB 查询</td>
<td>20</td>
<td>20 ns</td>
</tr>
<tr>
<td>页表遍历（期望）</td>
<td>$0.1\times2\times100$</td>
<td>20 ns</td>
</tr>
<tr>
<td>数据访问（期望）</td>
<td>$0.95\times10+0.05\times100$</td>
<td>9.5+5 = 14.5 ns</td>
</tr>
<tr>
<td>缺页</td>
<td>$10^{-5}\times10^7$</td>
<td>100 ns</td>
</tr>
<tr>
<td><strong>EAT</strong></td>
<td>20+20+14.5+100</td>
<td><strong>154.5 ns</strong></td>
</tr>
</tbody>
</table></div>
<p>各项占比：缺页 65%、页表 13%、TLB 13%、Cache/主存 9%。<strong>结论：此时优化缺页率远比优化 Cache 重要。</strong></p>
<p><strong>题 2（页表项进 Cache + 大页）</strong>：同上，但页表项 Cache 命中率 0.9，且 TLB 与 Cache 并行命中路径取 $\max(20,10)=20$。</p>
<div><table>
<thead>
<tr>
<th>组成</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>并行首段</td>
<td>$\max(t,c)$</td>
<td>20 ns</td>
</tr>
<tr>
<td>页表遍历</td>
<td>$0.1\times2\times(0.9\times10+0.1\times100)=0.2\times19$</td>
<td>3.8 ns</td>
</tr>
<tr>
<td>Cache 未命中惩罚</td>
<td>$0.05\times100$</td>
<td>5 ns（若首段已含命中则不再加 $h_c c$）</td>
</tr>
<tr>
<td>缺页</td>
<td>2 MB 大页 → 页数降 512 倍 → TLB 覆盖升，$h_t=0.99$；缺页率降到 $2\times10^{-6}$</td>
<td>20 ns</td>
</tr>
<tr>
<td><strong>EAT</strong></td>
<td>20+3.8+5+20</td>
<td><strong>48.8 ns</strong></td>
</tr>
</tbody>
</table></div>
<p>相比题 1 的 154.5 ns，<strong>提速 3.2 倍</strong>，主要来自缺页率下降（大页 → TLB 覆盖高 + 页表级数少）。</p>
<p><strong>题 3（含磁盘写回与 Cache 写策略）</strong>：写操作，脏页率 $d=0.4$，写回式 Cache（写未命中需先分配行：读 100 ns + 写 10 ns），$h_c=0.9$，$h_t=0.95$，$k=4$（x86-64），$t=15$ ns，$p=5\times10^{-6}$，$m_d=$ 干净 12 ms / 脏 24 ms。</p>
<div><table>
<thead>
<tr>
<th>组成</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>TLB</td>
<td>15</td>
<td>15 ns</td>
</tr>
<tr>
<td>页表遍历</td>
<td>$0.05\times4\times100$</td>
<td>20 ns</td>
</tr>
<tr>
<td>Cache 写</td>
<td>$0.9\times10+0.1\times(100+10)$</td>
<td>9+11 = 20 ns</td>
</tr>
<tr>
<td>缺页（含换出写回）</td>
<td>$5\times10^{-6}\times[0.6\times12\text{ms}+0.4\times24\text{ms}]=5\times10^{-6}\times16.8\text{ms}$</td>
<td>84 ns</td>
</tr>
<tr>
<td><strong>EAT(写)</strong></td>
<td>15+20+20+84</td>
<td><strong>139 ns</strong></td>
</tr>
</tbody>
</table></div>
<p>若改为写直通（write-through）+ 写缓冲，Cache 写项变为 $0.9\times10+0.1\times100=19$ ns 且不需读分配，但主存写流量翻倍。</p>
<p><strong>地址转换逐位手算（配图式表格）</strong>：x86-64 4 级页表，VA = 0x0000_7F12_3456_7890（示意，48 位有效）。</p>
<div><table>
<thead>
<tr>
<th>字段</th>
<th>位范围</th>
<th>提取</th>
<th>值</th>
<th>用途</th>
</tr>
</thead>
<tbody>
<tr>
<td>PML4 索引</td>
<td>47:39</td>
<td>(VA&gt;&gt;39)&amp;0x1FF</td>
<td>0</td>
<td>一级表项 0</td>
</tr>
<tr>
<td>PDPT 索引</td>
<td>38:30</td>
<td>(VA&gt;&gt;30)&amp;0x1FF</td>
<td>0x1F8</td>
<td>二级</td>
</tr>
<tr>
<td>PD 索引</td>
<td>29:21</td>
<td>(VA&gt;&gt;21)&amp;0x1FF</td>
<td>0x091</td>
<td>三级</td>
</tr>
<tr>
<td>PT 索引</td>
<td>20:12</td>
<td>(VA&gt;&gt;12)&amp;0x1FF</td>
<td>0x156</td>
<td>四级 → PTE</td>
</tr>
<tr>
<td>页内偏移</td>
<td>11:0</td>
<td>VA&amp;0xFFF</td>
<td>0x890</td>
<td>与 PFN 拼接</td>
</tr>
</tbody>
</table></div>
<p>若各级 PTE 为：<code>PML4[0]→0x1000</code>, <code>PDPT[0x1F8]→0x2000</code>, <code>PD[0x091]→0x3000</code>, <code>PT[0x156]=0x0000_00AB_C000_1027</code>（P=1,RW=1,PFN=0xABC00），则 PA = (0xABC00&lt;&lt;12)|0x890 = 0xABC0_0890。</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>访存次数</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>读 PML4[0]</td>
<td>1</td>
<td>CR3 + 0×8</td>
</tr>
<tr>
<td>读 PDPT[0x1F8]</td>
<td>1</td>
<td>0x1000 + 0x1F8×8</td>
</tr>
<tr>
<td>读 PD[0x091]</td>
<td>1</td>
<td>—</td>
</tr>
<tr>
<td>读 PT[0x156]</td>
<td>1</td>
<td>—</td>
</tr>
<tr>
<td>读/写 PA</td>
<td>1</td>
<td>数据</td>
</tr>
<tr>
<td>合计（TLB 全失效）</td>
<td><strong>5 次访存</strong></td>
<td>全部可能被 Cache 缓存，实际远快于 5×100 ns</td>
</tr>
</tbody>
</table></div>
<p><strong>④ 踩分点（综合题模板）</strong>
1. 画图或列表写出 VA 字段划分（先算偏移位数 = $\log_2$ 页长）；
2. 逐级写出"表基址 + 索引×表项大小 = 表项地址"，读出下一级基址；
3. 拼接 PFN 与偏移得 PA；
4. 若问时间，按路径树加权（TLB 命中/失效 × Cache 命中/失效 × 缺页/不缺页）；
5. 若问"共访存几次"，注意页表遍历访存也可命中 Cache，需分开计。</p>
<p><strong>⑤<span>易错</span></strong>
1. TLB 失效时的访存次数 = 页表级数 + 1（数据），别漏数据那一次；TLB 本身是硬件查找，不算主存访存。
2. 页内偏移位数由页长决定，与页表级数无关；VPN 位数 = 地址位数 − 偏移位数。
3. VIPT Cache 用虚拟索引 + 物理标签，可与 TLB 并行，命中路径取 max 而非相加。
4. 缺页处理后要<strong>重新</strong>做地址转换；$m_d$ 之外理论上还要再加一次正常访问时间（量级可忽略，概念要提到）。</p>
<p><strong>⑥<span>考法</span></strong>
给 VA 十六进制 + 页表内容求 PA（逐字段表）；给一组概率求 EAT 并指出瓶颈项。踩分点：字段划分正确、逐级地址算对、PFN 与偏移拼接、路径树加权完整、结论指出哪一项主导。</p>
</section><section><h2><span>▾</span>五、文件管理</h2>
<h3>5.1 FCB 与 inode 全字段对比</h3>
<p><strong>① 定义与直观解释</strong>
FCB（文件控制块）是文件存在的标志，把"文件名 + 属性 + 物理位置"打包存放；inode 是 Unix 的改良——把文件名从元数据中剥离出去（改由目录项保存），使"同一个文件可以有多个名字"（硬链接）成为可能，同时让目录项只剩 (文件名, inode 号)，体积大幅缩小。</p>
<p><strong>② 字段全表与"剥离文件名"的推导</strong></p>
<div><table>
<thead>
<tr>
<th>字段</th>
<th>FCB（含文件名）</th>
<th>inode（不含文件名）</th>
</tr>
</thead>
<tbody>
<tr>
<td>文件名</td>
<td>✓（如 14 B）</td>
<td>✗ 存放在目录项中</td>
</tr>
<tr>
<td>文件长度</td>
<td>✓</td>
<td>✓</td>
</tr>
<tr>
<td>物理地址</td>
<td>✓（起始块号或索引表）</td>
<td>✓（直接块 + 一/二/三级间接）</td>
</tr>
<tr>
<td>类型与权限</td>
<td>✓</td>
<td>✓（mode：文件类型 + rwx）</td>
</tr>
<tr>
<td>所有者/组</td>
<td>✓</td>
<td>✓（uid/gid）</td>
</tr>
<tr>
<td>时间戳</td>
<td>✓（创建/修改/访问）</td>
<td>✓（atime/mtime/ctime）</td>
</tr>
<tr>
<td>链接计数</td>
<td>✗</td>
<td>✓（nlink，硬链接的核心）</td>
</tr>
<tr>
<td>占用块数</td>
<td>✓</td>
<td>✓（blocks）</td>
</tr>
<tr>
<td>单个大小</td>
<td>固定 32–128 B</td>
<td>固定 128/256 B</td>
</tr>
<tr>
<td>目录项内容</td>
<td>整个 FCB</td>
<td>仅 (name, inode#)</td>
</tr>
</tbody>
</table></div>
<p>推导"为什么要剥离文件名"：目录检索要顺序扫描目录项并比较文件名。若每项都是完整 FCB（设 128 B），含 1000 个文件的目录达 128 KB，需多次读盘；若每项为 (14 B 名 + 2 B inode#) = 16 B，则目录仅 16 KB，4 次读盘即可覆盖，检索速度约提升 8 倍。更重要的是：多个目录项可以指向同一 inode，硬链接由此成立。</p>
<p>inode 数量在格式化时即固定（每若干字节数据区配一个 inode），于是出现"磁盘还有空间却无法创建文件"的典型现象——inode 耗尽。</p>
<p><strong>③ 结构定义</strong></p>
<pre class="code"><span>C</span><code>#define NDIRECT <span>12</span>
<span>struct</span> inode {
    uint16_t mode;        <span>/* 文件类型 + 权限位 */</span>
    uint16_t nlink;       <span>/* 硬链接计数 */</span>
    uint32_t uid, gid;
    uint32_t size;        <span>/* 字节数 */</span>
    uint32_t blocks;      <span>/* 实际占用盘块数 */</span>
    uint32_t atime, mtime, ctime;
    uint32_t addrs[NDIRECT + <span>3</span>];  <span>/* 12 直接 + 一级/二级/三级间接 */</span>
};
<span>struct</span> dirent { uint16_t inum; <span>char</span> name[<span>14</span>]; };   <span>/* 16 B 目录项 */</span></code></pre>
<p><strong>④ 手算例题：目录体积、检索读盘与 inode 耗尽</strong></p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>FCB 式目录</th>
<th>inode 式目录</th>
</tr>
</thead>
<tbody>
<tr>
<td>目录项大小</td>
<td>128 B</td>
<td>16 B</td>
</tr>
<tr>
<td>1000 个文件的目录</td>
<td>128 KB</td>
<td>16 KB</td>
</tr>
<tr>
<td>块长 4 KB 时目录占块</td>
<td>32 块</td>
<td>4 块</td>
</tr>
<tr>
<td>平均检索读盘（顺序查找）</td>
<td>约 16.5 块</td>
<td>约 2.5 块</td>
</tr>
</tbody>
</table></div>
<p>inode 耗尽算例：1 GB 分区，块 4 KB，每 8 KB 数据配一个 inode（128 B）→ inode 总数 $=2^{30}/2^{13}=131072$ 个。创建 131072 个 0 字节空文件后，数据块几乎全空闲（空文件不占数据块），但下一次 <code>open(O_CREAT)</code> 返回 ENOSPC。</p>
<p>再算目录层次对检索的影响：共 $n=10^6$ 个文件，若平铺在 1 个目录 → 平均比较 $5	imes10^5$ 次；若组织成 $m$ 叉、深度 $k=\log_m n$ 的树，比较次数 $=\dfrac{m}{2}\log_m n$：</p>
<div><table>
<thead>
<tr>
<th>每层项数 m</th>
<th>深度 k</th>
<th>平均比较次数</th>
</tr>
</thead>
<tbody>
<tr>
<td>10</td>
<td>6</td>
<td>30</td>
</tr>
<tr>
<td>100</td>
<td>3</td>
<td>150</td>
</tr>
<tr>
<td>1000</td>
<td>2</td>
<td>1000</td>
</tr>
</tbody>
</table></div>
<p>结论：目录"不宜过宽也不宜过深"，$m$ 取 10–100 时检索最优。</p>
<p><strong>⑤<span>易错</span></strong>
1. inode 中<strong>没有文件名</strong>；文件名只存在于目录项，这是硬链接与"目录也是文件"的基础。
2. 硬链接不占新的数据块，只新增一个目录项并 <code>nlink++</code>。
3. <code>ctime</code> 是 inode 元数据变更时间（改权限、改链接数都会更新），不是创建时间。
4. inode 数量固定 ⇒ 小规模文件海量场景需格式化时提高 inode 密度。</p>
<p><strong>⑥【跨章】<span>考法</span></strong>
与数据结构：目录检索可用线性表、B+ 树或散列表（哈希目录把比较降到 $O(1)$，但不支持前缀范围查询）。选择题问"Unix 为何把文件名移出 FCB"；综合题给盘容量与 inode 密度求"最多可建文件数"与元数据开销占比，踩分点：inode 区块数计算、与数据区剩余空间分开判断、指出 inode 耗尽这一失败模式。</p>
<h3>5.2 打开文件表三层结构与 fd 分配</h3>
<p><strong>① 定义与直观解释</strong>
三张表分属三个层次：进程打开文件表（fd → 表项指针）、系统打开文件表（file 结构：当前偏移、访问模式、引用计数）、活动 inode 表（内存中的 inode 副本 + 引用计数）。引入中间的 file 结构，正是为了区分"fork 共享偏移 / dup 共享偏移 / 两次 open 各自独立偏移"这三种语义。</p>
<p><strong>② 三层结构表与 fd 分配规则</strong></p>
<div><table>
<thead>
<tr>
<th>层次</th>
<th>内容</th>
<th>归属</th>
<th>释放条件</th>
</tr>
</thead>
<tbody>
<tr>
<td>进程 fd 表</td>
<td>fd → file*（+ FD_CLOEXEC 标志位）</td>
<td>每个进程一份</td>
<td>进程退出时全部关闭</td>
</tr>
<tr>
<td>系统 file 表</td>
<td>当前偏移量、读写标志、ref 计数、指向 inode</td>
<td>内核全局</td>
<td>ref 归零</td>
</tr>
<tr>
<td>活动 inode 表</td>
<td>内存 inode 副本、脏标志、i_count、锁</td>
<td>内核全局</td>
<td>i_count 归零（脏则写回）</td>
</tr>
</tbody>
</table></div>
<p>fd 分配规则：<strong>取当前最小可用的非负整数</strong>；0/1/2 固定为 stdin/stdout/stderr。</p>
<p><strong>③ 完整流程代码</strong></p>
<pre class="code"><span>C</span><code><span>struct</span> file { <span>struct</span> inode *ip; uint64_t off; <span>int</span> flags; <span>int</span> ref; <span>struct</span> spinlock lk; };
<span>struct</span> file *oft[NOFILE_SYS];
<span>struct</span> inode *iatable[NINODE];

<span>int</span> do_open(<span>const</span> <span>char</span> *path, <span>int</span> flags, <span>int</span> mode){
    <span>struct</span> inode *ip = namei(path);                 <span>/* 逐级路径解析，见 5.5 */</span>
    <span>if</span> (!ip){
        <span>if</span> (flags &amp; O_CREAT) ip = create(path, mode);
        <span>else</span> <span>return</span> -ENOENT;
    }
    <span>if</span> (flags &amp; O_TRUNC) itrunc(ip);
    <span>struct</span> file *f = alloc_file();                  <span>/* 系统表取一项 */</span>
    f-&gt;ip = ip; f-&gt;flags = flags; f-&gt;ref = <span>1</span>;
    f-&gt;off = (flags &amp; O_APPEND) ? ip-&gt;size : <span>0</span>;
    iput_to_memory(ip);                             <span>/* 活动 inode 表 count++ */</span>
    <span>int</span> fd = <span>0</span>;
    <span>while</span> (cur-&gt;ofile[fd]) fd++;                    <span>/* 最小可用 fd */</span>
    cur-&gt;ofile[fd] = f; f-&gt;ref++;                   <span>/* 进程表也持一份引用 */</span>
    <span>return</span> fd;
}
ssize_t do_read(<span>int</span> fd, <span>void</span> *buf, <span>size_t</span> n){
    <span>struct</span> file *f = cur-&gt;ofile[fd];
    <span>if</span> (!f || (f-&gt;flags &amp; O_WRONLY)) <span>return</span> -EBADF;
    acquire(&amp;f-&gt;lk);                                <span>/* 偏移可能被共享，必须加锁 */</span>
    ssize_t r = readi(f-&gt;ip, buf, f-&gt;off, n);       <span>/* 内含页缓存查找，可能睡眠 */</span>
    <span>if</span> (r &gt; <span>0</span>) f-&gt;off += r;
    release(&amp;f-&gt;lk);
    <span>return</span> r;
}
ssize_t do_write(<span>int</span> fd, <span>const</span> <span>void</span> *buf, <span>size_t</span> n){
    <span>struct</span> file *f = cur-&gt;ofile[fd];
    <span>if</span> (!f || !(f-&gt;flags &amp; (O_WRONLY | O_RDWR))) <span>return</span> -EBADF;
    acquire(&amp;f-&gt;lk);
    <span>if</span> (f-&gt;flags &amp; O_APPEND) f-&gt;off = f-&gt;ip-&gt;size;  <span>/* 原子追加：写前重新定位 */</span>
    ssize_t r = writei(f-&gt;ip, buf, f-&gt;off, n);
    <span>if</span> (r &gt; <span>0</span>){ f-&gt;off += r; f-&gt;ip-&gt;mtime = now(); f-&gt;ip-&gt;flags |= I_DIRTY; }
    release(&amp;f-&gt;lk);
    <span>return</span> r;
}
<span>int</span> do_close(<span>int</span> fd){
    <span>struct</span> file *f = cur-&gt;ofile[fd];
    <span>if</span> (!f) <span>return</span> -EBADF;
    cur-&gt;ofile[fd] = <span>NULL</span>;
    <span>if</span> (--f-&gt;ref == <span>0</span>){                             <span>/* 系统表引用归零才真正收尾 */</span>
        <span>if</span> (f-&gt;ip-&gt;flags &amp; I_DIRTY) inode_sync(f-&gt;ip);
        iput(f-&gt;ip);                                <span>/* 活动 inode 表 count-- */</span>
        free_file(f);
    }
    <span>return</span> <span>0</span>;
}
<span>int</span> do_dup(<span>int</span> old){
    <span>struct</span> file *f = cur-&gt;ofile[old];
    <span>if</span> (!f) <span>return</span> -EBADF;
    <span>int</span> fd = <span>0</span>; <span>while</span> (cur-&gt;ofile[fd]) fd++;
    cur-&gt;ofile[fd] = f; f-&gt;ref++;                   <span>/* 与 old 共享同一 file → 共享偏移 */</span>
    <span>return</span> fd;
}
<span>/* fork 时：复制进程表项，引用计数各加一 */</span>
<span>void</span> dup_files(<span>struct</span> pcb *child, <span>struct</span> pcb *parent){
    <span>for</span> (<span>int</span> i = <span>0</span>; i &lt; NOFILE; i++)
        <span>if</span> ((child-&gt;ofile[i] = parent-&gt;ofile[i])) child-&gt;ofile[i]-&gt;ref++;
}</code></pre>
<p><strong>④ 手算例题：fd 分配与引用计数状态表</strong></p>
<p>操作序列：<code>fd1=open("a",O_WRONLY)</code>；<code>fd2=open("a",O_RDONLY)</code>；<code>fd3=dup(fd1)</code>；<code>fork()</code>；父子各 <code>write(fd1,"x",1)</code>；父 <code>close(3)</code>、<code>close(5)</code>；子 <code>close(3)</code>。</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>操作</th>
<th>新 fd</th>
<th>file_A.ref</th>
<th>file_B.ref</th>
<th>inode_a.i_count</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td><code>fd1=open(a,W)</code></td>
<td>3</td>
<td>2（系统 1 + 进程 1）</td>
<td>0</td>
<td>1</td>
<td>新 file_A，off=0</td>
</tr>
<tr>
<td>2</td>
<td><code>fd2=open(a,R)</code></td>
<td>4</td>
<td>2</td>
<td>2</td>
<td>2</td>
<td><strong>独立</strong> file_B</td>
</tr>
<tr>
<td>3</td>
<td><code>fd3=dup(fd1)</code></td>
<td>5</td>
<td>3</td>
<td>2</td>
<td>2</td>
<td>与 fd1 同一 file_A</td>
</tr>
<tr>
<td>4</td>
<td><code>fork()</code></td>
<td>子得 3,4,5</td>
<td>4</td>
<td>3</td>
<td>2</td>
<td>父子共享 file</td>
</tr>
<tr>
<td>5</td>
<td>父子各写 1 B</td>
<td>—</td>
<td>4</td>
<td>3</td>
<td>2</td>
<td>共享偏移 → 写入位置 0 与 1，<strong>不覆盖</strong></td>
</tr>
<tr>
<td>6</td>
<td>父 <code>close(3);close(5)</code></td>
<td>—</td>
<td>2</td>
<td>3</td>
<td>2</td>
<td>子仍持有 fd3</td>
</tr>
<tr>
<td>7</td>
<td>子 <code>close(3)</code></td>
<td>—</td>
<td>1</td>
<td>3</td>
<td>2</td>
<td>file_A 仍存活（子有 fd5）</td>
</tr>
</tbody>
</table></div>
<p>对比实验：若第 2 步改为两次 <code>open</code> 都写（各自独立偏移），父子交错写会<strong>互相覆盖</strong>；而 <code>O_APPEND</code> 每次写前把 off 设为文件当前长度，即使交错也不覆盖——这是日志多进程追加写安全的依据。</p>
<p>fd 重定向原理：<code>close(1); fd=open("log",O_WRONLY);</code> → 新 fd = <strong>1</strong>（最小可用），此后 printf 全部进 log 文件。shell 的 <code>&gt; log</code> 实际用 <code>dup2(fd,1); close(fd);</code>，使 fd 1 与 log 的 file 结构同引用。</p>
<p><strong>⑤<span>易错</span></strong>
1. <code>fork</code> 后父子<strong>共享文件偏移</strong>（同一 file 结构）；两次独立 <code>open</code> 才有各自偏移。
2. <code>dup</code> 共享偏移与访问模式，但 <code>FD_CLOEXEC</code> 是 per-fd 标志，<strong>不共享</strong>。
3. <code>close</code> 只减引用；<code>write</code> 返回只代表进了页缓存，真正落盘在 <code>fsync</code> 或回写线程。
4. fd 是进程局部编号，把 3 这个值传给别的进程没有意义（跨进程传递要用 <code>SCM_RIGHTS</code> 或 <code>pidfd_getfd</code>）。</p>
<p><strong>⑥【跨章】<span>考法</span></strong>
与网络：socket 也占用 fd，<code>socketpair</code>/<code>accept</code> 返回的就是 fd，因此"一切皆文件"使 select/poll/epoll 能统一轮询文件与套接字。综合题给 open/dup/fork/close 序列，要求回答：fd 数值、file 引用计数、inode 引用计数、最终文件内容。踩分点：最小可用 fd 规则、是否共享 file 的判断、引用计数逐次更新、O_APPEND 语义。</p>
<h3>5.3 文件逻辑结构五种与物理结构八种全对比</h3>
<p><strong>① 定义与直观解释</strong>
逻辑结构是用户眼中的记录组织方式；物理结构是记录在磁盘上的实际存放方式。同一逻辑文件可以有不同的物理实现，二者通过"逻辑块号 → 物理块号"的映射解耦。</p>
<p><strong>② 逻辑结构五种</strong></p>
<div><table>
<thead>
<tr>
<th>类型</th>
<th>组织</th>
<th>访问方式</th>
<th>典型</th>
</tr>
</thead>
<tbody>
<tr>
<td>无结构字节序列</td>
<td>流式，无记录边界</td>
<td>顺序 + 读写指针定位</td>
<td>Unix 普通文件、文本、可执行</td>
</tr>
<tr>
<td>定长记录</td>
<td>每条长度 L</td>
<td>顺序；随机（第 i 条偏移 = i×L）</td>
<td>定长数据库表</td>
</tr>
<tr>
<td>变长记录</td>
<td>长度不一，需长度前缀或分隔符</td>
<td>只能顺序（要找第 i 条须扫过前 i−1 条）</td>
<td>日志、CSV、表单</td>
</tr>
<tr>
<td>索引文件</td>
<td>主文件 + 关键字索引表</td>
<td>按关键字随机</td>
<td>ISAM、数据库索引</td>
</tr>
<tr>
<td>索引顺序文件</td>
<td>记录按键排序并分组，为每组建索引</td>
<td>先查索引定位组，组内顺序找</td>
<td>大文件（如按姓氏首字母分组）</td>
</tr>
</tbody>
</table></div>
<p>变长记录随机访问代价推导：第 $i$ 条记录需读前 $i-1$ 条的长度字段，平均 $i/2$ 次 I/O；若额外建一张"记录起始偏移"索引表（每条 8 B），则代价降为 1 次索引 + 1 次数据，代价是 $8n$ 字节索引空间——<strong>时间换空间的典型</strong>。</p>
<p>索引顺序文件推导：$n$ 条记录，每组 $\sqrt n$ 条、共 $\sqrt n$ 组，则平均比较 $=\sqrt n/2$（索引）$+\sqrt n/2$（组内）$=\sqrt n$。取 $n=10^6$：纯顺序需 $5	imes10^5$ 次比较，索引顺序只需 1000 次，提速 500 倍。</p>
<p><strong>③ 物理结构八种</strong></p>
<div><table>
<thead>
<tr>
<th>#</th>
<th>结构</th>
<th>逻辑块→物理块</th>
<th>优点</th>
<th>缺点</th>
<th>随机访问读盘次数（第 i 块）</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>连续分配</td>
<td>$PA = start + i$</td>
<td>顺序/随机都最快，一次寻道可读多块</td>
<td>外部碎片、须预知长度、不易增长</td>
<td>1</td>
</tr>
<tr>
<td>2</td>
<td>隐式链接</td>
<td>每块尾存下一块号</td>
<td>无外部碎片、易动态增长</td>
<td>只宜顺序；一块损坏则链断；可靠性差</td>
<td>$i$</td>
</tr>
<tr>
<td>3</td>
<td>显式链接（FAT）</td>
<td>查内存中的 FAT 表链</td>
<td>随机定位快（表在内存）</td>
<td>FAT 须常驻内存，占内存</td>
<td>1（+内存遍历 i 次）</td>
</tr>
<tr>
<td>4</td>
<td>单级索引</td>
<td>索引块第 i 项</td>
<td>支持随机，无外部碎片</td>
<td>文件大小受索引块容量限制</td>
<td>2</td>
</tr>
<tr>
<td>5</td>
<td>多级索引</td>
<td>逐层索引</td>
<td>文件可很大</td>
<td>访问层数多</td>
<td>层数+1</td>
</tr>
<tr>
<td>6</td>
<td>混合索引（UNIX）</td>
<td>直接 + 间接组合</td>
<td>小文件零开销、大文件可扩展</td>
<td>块号计算复杂</td>
<td>1–4</td>
</tr>
<tr>
<td>7</td>
<td>Extent（区段）</td>
<td>(起始块, 块数) 序列表</td>
<td>兼具连续的性能与易扩展，元数据极少</td>
<td>区段内仍可能浪费</td>
<td>1–数次</td>
</tr>
<tr>
<td>8</td>
<td>B+ 树 / 散列索引</td>
<td>树查找或哈希</td>
<td>按关键字高效、支持范围查询</td>
<td>实现复杂、维护开销</td>
<td>$O(\log n)$ 或 $O(1)$</td>
</tr>
</tbody>
</table></div>
<p><strong>④ 结构定义</strong></p>
<pre class="code"><span>C</span><code><span>struct</span> link_block { <span>char</span> data[<span>4092</span>]; uint32_t next; };   <span>/* 隐式链接：块尾 4 B 存后继 */</span>
uint32_t fat[NUM_BLOCKS];                                  <span>/* FAT：fat[i] = 块 i 的后继 */</span>
#define FAT_EOF 0x0FFFFFFF
uint32_t index_block[<span>1024</span>];                                <span>/* 单级索引：一个索引块 */</span>
<span>struct</span> extent { uint32_t start; uint16_t len; };           <span>/* 区段描述 */</span></code></pre>
<p><strong>⑤ 手算例题：读第 500 个逻辑块（块 4 KB）</strong></p>
<div><table>
<thead>
<tr>
<th>结构</th>
<th>计算过程</th>
<th>读盘次数</th>
</tr>
</thead>
<tbody>
<tr>
<td>连续</td>
<td>直接算 start+500</td>
<td>1</td>
</tr>
<tr>
<td>隐式链接</td>
<td>从块头逐块读出 next 指针</td>
<td>500</td>
</tr>
<tr>
<td>FAT（FAT 已驻内存）</td>
<td>内存遍历 500 项（≈500×5 ns = 2.5 μs）+ 读数据块</td>
<td>1</td>
</tr>
<tr>
<td>FAT（FAT 未驻留，每项 4 B）</td>
<td>还需读 FAT：$\lceil500  imes4/4096</td>
<td></td>
</tr>
<tr>
<td>ceil=1$ 块</td>
<td>2</td>
<td></td>
</tr>
<tr>
<td>单级索引</td>
<td>读索引块 + 数据块</td>
<td>2</td>
</tr>
<tr>
<td>两级索引</td>
<td>外层 + 内层 + 数据</td>
<td>3</td>
</tr>
<tr>
<td>混合索引（12 直接）</td>
<td>500&gt;12 → 一级间接：间接块 + 数据</td>
<td>2</td>
</tr>
<tr>
<td>Extent（表中第 3 个区段）</td>
<td>读区段表（若在 inode 内则 0 次）+ 数据</td>
<td>1</td>
</tr>
</tbody>
</table></div>
<p>磁盘时间估算（寻道 8 ms + 旋转 4 ms + 传输 0.04 ms ≈ 12 ms/次）：隐式链接 500 次 ≈ 6 s；连续 1 次 ≈ 12 ms，<strong>相差 500 倍</strong>——这就是"链接分配不适合随机访问"的定量含义。</p>
<p><strong>⑥<span>易错</span></strong>
1. FAT 的"慢"是内存里遍历链，磁盘访问仍只 1 次；与隐式链接的 500 次<strong>读盘</strong>有本质区别。
2. 连续分配支持随机访问是因为地址可<strong>计算</strong>；链接分配并非逻辑上不能随机，而是代价为 $O(i)$。
3. 索引分配的空间开销 = 索引块 + 每文件最后一个数据块的内部碎片。
4. 逻辑结构与物理结构是两个正交维度，不要混答（"索引文件"是逻辑概念，"索引分配"是物理概念）。</p>
<p><strong>⑦【跨章】<span>考法</span></strong>
与数据结构：变长记录的偏移索引、Extent 树、B+ 树索引（数据库与文件系统共用）。选择题问"某结构读第 i 块需几次 I/O"；综合题给文件访问模式（顺序/随机/追加为主）要求选型并量化比较，踩分点：先算 I/O 次数公式，再乘单次 I/O 时间，给出倍数结论与适用条件。</p>
<h3>5.4 六种物理结构的最大文件长度与磁盘访问次数（6 道完整计算）</h3>
<p><strong>① 通用公式（$B$=块长，$a$=地址字节数，$nd$=直接指针数）</strong></p>
<div><table>
<thead>
<tr>
<th>结构</th>
<th>最大文件长度</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>连续</td>
<td>受最大连续空闲区限制（上限=分区容量）</td>
<td>无额外元数据</td>
</tr>
<tr>
<td>隐式链接</td>
<td>$(2^{8a}-1)	imes(B-a)$ 或 $2^{8a}	imes B$（按教材口径）</td>
<td>每块损失 $a$ 字节存指针</td>
</tr>
<tr>
<td>FAT</td>
<td>盘块数 $	imes B$</td>
<td>受 FAT 项数限制</td>
</tr>
<tr>
<td>单级索引</td>
<td>$\dfrac{B}{a}	imes B$</td>
<td>一个索引块</td>
</tr>
<tr>
<td>两级索引</td>
<td>$\left(\dfrac{B}{a}</td>
<td></td>
</tr>
<tr>
<td>ight)^2 imes B$ | 满时索引块共 $1+rac Ba$ 个</td>
<td></td>
<td></td>
</tr>
<tr>
<td>混合索引</td>
<td>$\left(nd+\dfrac Ba+\left(\dfrac Ba</td>
<td></td>
</tr>
<tr>
<td>ight)^2+\left(\dfrac Ba</td>
<td></td>
<td></td>
</tr>
<tr>
<td>ight)^3</td>
<td></td>
<td></td>
</tr>
<tr>
<td>ight)   imes B$</td>
<td>12 直接 + 三级间接</td>
<td></td>
</tr>
</tbody>
</table></div>
<p><strong>② 六道完整计算</strong></p>
<p><strong>题 1（隐式链接）</strong>：块 1 KB，地址 4 B。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>每块有效数据</td>
<td>1024 − 4</td>
<td>1020 B</td>
</tr>
<tr>
<td>最大块数</td>
<td>$2^{32}$</td>
<td>4294967296 块</td>
</tr>
<tr>
<td>最大文件</td>
<td>$2^{32}	imes1020$ B</td>
<td>≈ 4.38 TB</td>
</tr>
<tr>
<td>读第 3000 块</td>
<td>顺序遍历</td>
<td>3000 次读盘 ≈ 36 s（@12 ms）</td>
</tr>
<tr>
<td>可靠性</td>
<td>任一块的指针损坏</td>
<td>其后全部丢失</td>
</tr>
</tbody>
</table></div>
<p><strong>题 2（FAT）</strong>：分区 256 MB，块 512 B，FAT 每项 3 B。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>盘块数</td>
<td>256 MB / 512 B</td>
<td>524288 块</td>
</tr>
<tr>
<td>FAT 大小</td>
<td>524288 × 3 B</td>
<td>≈ 1.5 MB（必须常驻内存，否则每次遍历都要读 FAT）</td>
</tr>
<tr>
<td>最大文件</td>
<td>524288 × 512 B</td>
<td>256 MB（整分区）</td>
</tr>
<tr>
<td>读第 1000 块</td>
<td>内存查链 1000 次 + 1 次读盘</td>
<td>≈ 2.5 μs + 12 ms ≈ 12.0025 ms</td>
</tr>
</tbody>
</table></div>
<p>若把 FAT 换成 4 B 项：FAT = 2 MB，内存紧张时会被换出，随机读退化为多次读盘——<strong>FAT 项宽与内存容量的耦合</strong>是 FAT32 在大于 32 GB 分区上被限制使用的原因之一。</p>
<p><strong>题 3（单级索引）</strong>：块 4 KB，地址 4 B。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>索引项数</td>
<td>4096 / 4</td>
<td>1024 项</td>
</tr>
<tr>
<td>最大文件</td>
<td>1024 × 4 KB</td>
<td><strong>4 MB</strong></td>
</tr>
<tr>
<td>若地址 8 B</td>
<td>4096/8 = 512 项</td>
<td>512 × 4 KB = 2 MB</td>
</tr>
<tr>
<td>若块长 8 KB、地址 4 B</td>
<td>2048 项 × 8 KB</td>
<td>16 MB（块长加倍 → 最大文件变 4 倍）</td>
</tr>
<tr>
<td>读第 800 块</td>
<td>索引块 + 数据块</td>
<td>2 次读盘 ≈ 24 ms</td>
</tr>
</tbody>
</table></div>
<p>最大文件对块长的依赖是 $B^2/a$——<strong>增大块长对索引分配的最大文件是平方级收益</strong>，但会加大内部碎片（见 4.1 的 $P=\sqrt{2Se}$ 权衡）。</p>
<p><strong>题 4（两级索引）</strong>：块 4 KB，地址 4 B。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>每块索引项</td>
<td>1024</td>
<td>—</td>
</tr>
<tr>
<td>二级可寻址块</td>
<td>$1024^2=2^{20}$</td>
<td>1048576 块</td>
</tr>
<tr>
<td>最大文件</td>
<td>$2^{20}	imes4$ KB</td>
<td><strong>4 GB</strong></td>
</tr>
<tr>
<td>满文件时索引块数</td>
<td>$1+1024=1025$ 块</td>
<td>≈ 4.1 MB 元数据</td>
</tr>
<tr>
<td>读第 2000 块</td>
<td>外层索引 + 内层索引 + 数据</td>
<td>3 次读盘 ≈ 36 ms</td>
</tr>
<tr>
<td>读第 500000 块</td>
<td>同上（仍 3 次）</td>
<td>36 ms</td>
</tr>
</tbody>
</table></div>
<p>对比：$10^6$ 个文件的目录若用两级索引组织，与"索引顺序文件"的 $\sqrt n$ 结论一致。</p>
<p><strong>题 5（UNIX 混合索引）</strong>：块 4 KB，地址 4 B，12 个直接指针 + 一/二/三级间接。</p>
<div><table>
<thead>
<tr>
<th>级别</th>
<th>可寻址块数</th>
<th>覆盖字节</th>
<th>累计</th>
</tr>
</thead>
<tbody>
<tr>
<td>直接（12）</td>
<td>12</td>
<td>48 KB</td>
<td>48 KB</td>
</tr>
<tr>
<td>一级间接</td>
<td>1024</td>
<td>4 MB</td>
<td>≈ 4.048 MB</td>
</tr>
<tr>
<td>二级间接</td>
<td>$1024^2=1\,048\,576$</td>
<td>4 GB</td>
<td>≈ 4.004 GB</td>
</tr>
<tr>
<td>三级间接</td>
<td>$1024^3=1\,073\,741\,824$</td>
<td>4 TB</td>
<td>≈ <strong>4.004 TB</strong></td>
</tr>
<tr>
<td>合计块数</td>
<td>12+1024+2²⁰+2³⁰ = 1 074 792 436</td>
<td>—</td>
<td>—</td>
</tr>
</tbody>
</table></div>
<p>读盘次数（索引块均未缓存的最坏情形）：</p>
<div><table>
<thead>
<tr>
<th>逻辑块号</th>
<th>所属级别</th>
<th>读盘次数</th>
</tr>
</thead>
<tbody>
<tr>
<td>0–11</td>
<td>直接</td>
<td>1</td>
</tr>
<tr>
<td>12–1035</td>
<td>一级间接</td>
<td>2</td>
</tr>
<tr>
<td>1036–1 049 611</td>
<td>二级间接</td>
<td>3</td>
</tr>
<tr>
<td>≥ 1 049 612</td>
<td>三级间接</td>
<td>4</td>
</tr>
</tbody>
</table></div>
<p>具体判定：块号 5000 → (5000−12)=4988 &lt; 2²⁰ → 二级间接 → 3 次；块号 2000 → 1988 &lt; 2²⁰ → 三级？1988 &gt; 1024 → 二级间接 → 3 次；块号 100 → 88 &lt; 1024 → 一级间接 → 2 次。</p>
<p>小文件阈值推导：$S\le48$ KB 时全部经直接指针，<strong>不需要任何额外索引块</strong>；$S=100$ KB（25 块）需 12 直接 + 13 个一级间接项，占 1 个间接块（4 KB），其中只用了 13×4=52 B，<strong>内部碎片 4044 B（98.7%）</strong>——小文件用大块 + 间接索引的空间效率很差，这正是"tail packing"与"内联数据（inode 内直接存小文件内容）"的动机。</p>
<p><strong>题 6（Extent 与 B+ 树）</strong>：inode 内可存 12 个区段，每区段最多 128 个连续块（4 KB）。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>直接覆盖</td>
<td>12×128×4 KB</td>
<td>6 MB</td>
</tr>
<tr>
<td>加一层区段索引（1024 项）</td>
<td>1024×128×4 KB</td>
<td>512 MB</td>
</tr>
<tr>
<td>三层区段树</td>
<td>$128	imes1024^3	imes4$ KB</td>
<td>极大（ext4 上限 16 TB）</td>
</tr>
<tr>
<td>元数据项数对比（4 GB 文件）</td>
<td>混合索引需 1 个二级间接块（1024 项）；Extent 理想情况下只需 <strong>1 个区段描述符</strong></td>
<td>元数据减少约 1000 倍</td>
</tr>
</tbody>
</table></div>
<p><strong>③ 六结构横向总结表</strong></p>
<div><table>
<thead>
<tr>
<th>结构</th>
<th>最大文件（块 4 KB、地址 4 B）</th>
<th>随机读第 N 块 I/O</th>
<th>元数据开销</th>
<th>适用</th>
</tr>
</thead>
<tbody>
<tr>
<td>连续</td>
<td>分区容量</td>
<td>1</td>
<td>无（仅起址+长度）</td>
<td>顺序大文件、只读介质</td>
</tr>
<tr>
<td>隐式链接</td>
<td>≈4.38 TB</td>
<td>$N$</td>
<td>每块 4 B</td>
<td>顺序访问、小系统</td>
</tr>
<tr>
<td>FAT</td>
<td>分区容量</td>
<td>1（内存遍历）</td>
<td>FAT 常驻内存</td>
<td>通用小中容量</td>
</tr>
<tr>
<td>单级索引</td>
<td>4 MB</td>
<td>2</td>
<td>1 块</td>
<td>小文件、教学模型</td>
</tr>
<tr>
<td>两级索引</td>
<td>4 GB</td>
<td>3</td>
<td>1+1024 块</td>
<td>中大文件</td>
</tr>
<tr>
<td>混合索引</td>
<td>≈4 TB</td>
<td>1–4</td>
<td>小文件为 0</td>
<td>通用（Unix 系）</td>
</tr>
<tr>
<td>Extent</td>
<td>极大</td>
<td>1–数次</td>
<td>极少</td>
<td>大文件、现代文件系统</td>
</tr>
</tbody>
</table></div>
<p><strong>④ 踩分点</strong>
先写"索引项数 = 块长 ÷ 地址长"，再逐层相乘，最后乘块长得字节；读盘次数 = 经过的索引层数 + 1（数据块）；必须声明假设（索引块是否已缓存、地址位宽、块长）。</p>
<p><strong>⑤<span>易错</span></strong>
1. 单级索引最大文件 = 索引项数 × 块长，不是"索引块数 × 块长"。
2. inode 内的直接指针不额外占盘块，别计入读盘次数；但一级间接块要占 1 块且要读 1 次。
3. $1024^3$ 是块数，必须再乘 4 KB 才是字节；写成 4 TB 时要说明是"约 4.004 TB"。
3. 三级间接的 $1024^3$ 是块数，乘 4 KB 才是字节；常见错误是忘记乘块长或把 1024 写成 1000。</p>
<p><strong>⑤<span>考法</span></strong>
给块长、地址长、索引结构求最大文件；给块号求读盘次数并说明落在哪一级。踩分点：公式代入过程完整、层级判断正确（先减直接块）、给出字节与易懂单位。</p>
<h3>5.5 目录结构、路径解析与硬/软链接</h3>
<p><strong>① 定义与直观解释</strong>
目录是"文件名 → inode"的映射表，本身也是文件。目录结构决定重名规则、共享能力与检索效率。</p>
<p><strong>② 目录结构对比</strong></p>
<div><table>
<thead>
<tr>
<th>结构</th>
<th>重名</th>
<th>共享</th>
<th>检索</th>
<th>问题</th>
</tr>
</thead>
<tbody>
<tr>
<td>单级</td>
<td>不允许</td>
<td>困难</td>
<td>线性</td>
<td>命名冲突、n 用户时 $n^2$ 冲突</td>
</tr>
<tr>
<td>两级（主目录 + 用户目录）</td>
<td>不同用户可同名</td>
<td>较难</td>
<td>先查用户再查文件</td>
<td>用户内仍不能重名，无法分组</td>
</tr>
<tr>
<td>树形</td>
<td>不同目录可同名</td>
<td>不能（无环树）</td>
<td>按路径逐层</td>
<td>共享困难</td>
</tr>
<tr>
<td>无环图（DAG）</td>
<td>可</td>
<td><strong>硬链接共享</strong></td>
<td>快</td>
<td>需链接计数、遍历可能重复</td>
</tr>
<tr>
<td>通用图</td>
<td>可</td>
<td>可</td>
<td>需防环</td>
<td>需垃圾回收（环上计数永不归零）</td>
</tr>
</tbody>
</table></div>
<p>检索效率推导：单级目录 $n$ 项平均比较 $n/2$；树形目录分成 $k$ 层、每层 $m$ 项、共 $n=m^k$ 个文件，则比较次数 $=k\cdot m/2=\dfrac{m\log_m n}{2}$。取 $n=10^6$：$m=10$ → $6\times5=30$；$m=100$ → $3\times50=150$；$m=1000$→$2\times500=1000$。故<strong>每目录项数取 10–100 最优（这也是"目录不宜过深也不宜过宽"的定量结论）</strong>。</p>
<p><strong>③ 路径解析与链接代码</strong></p>
<pre class="code"><span>C</span><code><span>struct</span> inode *namei(<span>const</span> <span>char</span> *path){
    <span>struct</span> inode *ip;
    <span>if</span> (*path == <span>'/'</span>) ip = iget(ROOTINO);        <span>/* 绝对路径 */</span>
    <span>else</span> ip = idup(cur-&gt;cwd);
    <span>while</span> (*path){
        <span>char</span> name[<span>15</span>]; <span>int</span> i = <span>0</span>;
        <span>while</span> (*path &amp;&amp; *path != <span>'/'</span>) name[i++] = *path++;
        name[i] = <span>0</span>; <span>if</span> (*path) path++;
        <span>if</span> (!*name) <span>continue</span>;
        <span>if</span> (*name == <span>'.'</span> &amp;&amp; i == <span>1</span>) <span>continue</span>;            <span>/* "." 不动 */</span>
        <span>if</span> (i == <span>2</span> &amp;&amp; name[<span>0</span>]==<span>'.'</span> &amp;&amp; name[<span>1</span>]==<span>'.'</span>){     <span>/* ".." */</span>
            uint32_t p = ip-&gt;parent; iput(ip); ip = iget(p); <span>continue</span>;
        }
        ip = dir_lookup(ip, name);                       <span>/* 读目录数据块，线性/哈希查找 */</span>
        <span>if</span> (!ip) <span>return</span> <span>NULL</span>;
    }
    <span>return</span> ip;
}
<span>int</span> do_link(<span>const</span> <span>char</span> *old, <span>const</span> <span>char</span> *new){   <span>/* 硬链接 */</span>
    <span>struct</span> inode *ip = namei(old);
    <span>if</span> (!ip || S_ISDIR(ip-&gt;mode)) <span>return</span> -EPERM;         <span>/* 不允许硬链目录（防环） */</span>
    <span>struct</span> inode *dp = namei(dirname(new));
    <span>if</span> (ip-&gt;dev != dp-&gt;dev) <span>return</span> -EXDEV;               <span>/* 不能跨文件系统 */</span>
    <span>if</span> (dir_lookup(dp, basename(new))) <span>return</span> -EEXIST;
    dir_add(dp, basename(new), ip-&gt;inum);
    ilock(ip); ip-&gt;nlink++; iupdate(ip); iunlock(ip);
    <span>return</span> <span>0</span>;
}
<span>int</span> do_symlink(<span>const</span> <span>char</span> *target, <span>const</span> <span>char</span> *link){    <span>/* 软链接 */</span>
    <span>struct</span> inode *ip = create(link, S_IFLNK | <span>0777</span>);
    writei(ip, target, <span>0</span>, <span>strlen</span>(target));               <span>/* 内容就是路径字符串 */</span>
    <span>return</span> <span>0</span>;
}</code></pre>
<p>删除语义：<code>unlink</code> 时 <code>nlink--</code>；若为 0 且进程打开计数为 0 → 释放数据块与 inode；若仍有进程打开 → <strong>文件仍在（可继续读写），只是名字消失</strong>（Unix 语义）。软链接不增加 nlink，删掉目标后软链接变<strong>悬挂链接</strong>。</p>
<p><strong>④ 手算例题：链接与删除状态表</strong></p>
<p>操作序列：<code>echo hi &gt; f</code>（inode 100）；<code>ln f g</code>；<code>ln -s f s</code>；<code>rm f</code>；<code>cat g</code>；<code>cat s</code>。</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>操作</th>
<th>inode100.nlink</th>
<th>目录项</th>
<th><code>cat</code> 结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>创建 f</td>
<td>1</td>
<td>f→100</td>
<td>hi</td>
</tr>
<tr>
<td>2</td>
<td><code>ln f g</code></td>
<td>2</td>
<td>f→100, g→100</td>
<td>—</td>
</tr>
<tr>
<td>3</td>
<td><code>ln -s f s</code></td>
<td>2（软链不加）</td>
<td>新增 s→(新 inode 200，内容"f")</td>
<td>—</td>
</tr>
<tr>
<td>4</td>
<td><code>rm f</code></td>
<td>1（只删目录项 + nlink--）</td>
<td>g→100, s→200</td>
<td>—</td>
</tr>
<tr>
<td>5</td>
<td><code>cat g</code></td>
<td>1</td>
<td>—</td>
<td><strong>hi</strong>（数据还在）</td>
</tr>
<tr>
<td>6</td>
<td><code>cat s</code></td>
<td>—</td>
<td>s 指向名字 "f"，但 f 已无目录项</td>
<td><strong>No such file（悬挂）</strong></td>
</tr>
</tbody>
</table></div>
<p>若第 4 步改成 <code>rm g</code>：同样 nlink=1，f 仍可读。只有 nlink=0 <strong>且</strong> 无进程打开 inode 才真正释放。</p>
<p>再看"进程仍打开"情形：<code>fd=open("f"); unlink("f"); write(fd,"x",1);</code> → 文件仍可写，磁盘空间直到 <code>close</code> 才回收。这是"临时文件创建后立即 unlink"的惯用法（自动清理 + 不出现在目录）。</p>
<p>路径解析读盘次数：<code>/usr/local/bin/vim</code>，4 层目录 + 1 个 inode。每层需读目录数据块（假设每目录 1 块）→ <strong>4 次读目录块 + 5 次读 inode</strong>（实际 inode 常成组缓存在内存，可近似为 4 次磁盘 I/O）。若开启目录项缓存（dcache）则全命中内存 → 0 次磁盘 I/O。</p>
<p><strong>⑤<span>易错</span></strong>
1. 硬链接不能跨文件系统（inode 号只在文件系统内唯一），也不能指向目录（否则引入环，需 GC）。
2. 软链接有<strong>自己的 inode 与数据块</strong>（存路径字符串），占 inode 与空间；硬链接没有。
3. <code>rm</code> 只是 unlink：数据块释放条件是 nlink==0 <strong>且</strong> 打开计数为 0。
4. 相对路径解析依赖进程 cwd（也是 per-process 的打开文件）。</p>
<p><strong>⑥<span>考法</span></strong>
给链接操作序列问 nlink 与能否读；问"软硬链接区别"要求从 inode、跨盘、目录、原文件删除四方面答。踩分点：nlink 逐次更新、悬挂链接判断、释放条件两条同时满足。</p>
<h3>5.6 文件共享与保护：访问矩阵、ACL、能力表、口令</h3>
<p><strong>① 定义与直观解释</strong>
共享带来保护需求。四种机制表达"谁可以对什么做什么"。</p>
<p><strong>② 四机制对比</strong></p>
<div><table>
<thead>
<tr>
<th>机制</th>
<th>结构</th>
<th>检查时机</th>
<th>撤销</th>
<th>特点</th>
</tr>
</thead>
<tbody>
<tr>
<td>访问矩阵</td>
<td>行=域(用户)，列=对象，格=权限集</td>
<td>每次访问</td>
<td>容易</td>
<td>概念模型，稀疏浪费空间</td>
</tr>
<tr>
<td>访问控制表 ACL</td>
<td>按列存储：对象 → (用户,权限) 列表</td>
<td>访问时查对象</td>
<td>容易</td>
<td>主流（Unix mode、NTFS ACL）</td>
</tr>
<tr>
<td>能力表 C-List</td>
<td>按行存储：用户 → (对象,权限) 列表</td>
<td>持有即有权</td>
<td>困难</td>
<td>需防伪造（硬件/内核保护），适合分布式</td>
</tr>
<tr>
<td>口令/密码</td>
<td>每个对象一个口令</td>
<td>打开时输入</td>
<td>改口令</td>
<td>简单，权限粒度粗，口令易泄露</td>
</tr>
</tbody>
</table></div>
<p>访问矩阵稀疏性推导：$u$ 个用户 × $f$ 个文件 = $u\times f$ 格，典型用户只访问几十个文件，占用率 $&lt;1\%$。按行或按列压缩 + 默认权限（Unix 的 owner/group/other 三类就是极简 ACL）即可。</p>
<p>能力表的撤销难题：权限副本分散在各用户手中，要撤销须找到所有副本（可用"间接对象 + 版本号/撤销指针"解决，每次检查经内核表）。</p>
<p><strong>③ 实现代码</strong></p>
<pre class="code"><span>C</span><code><span>/* Unix 简化权限检查 */</span>
<span>int</span> access_ok(<span>struct</span> inode *ip, <span>int</span> want){   <span>/* want: R_OK/W_OK/X_OK */</span>
    uint16_t mode = ip-&gt;mode;
    <span>int</span> bits;
    <span>if</span> (cur-&gt;euid == ip-&gt;uid)      bits = (mode &gt;&gt; <span>6</span>) &amp; <span>7</span>;      <span>/* owner */</span>
    <span>else</span> <span>if</span> (in_group(ip-&gt;gid))    bits = (mode &gt;&gt; <span>3</span>) &amp; <span>7</span>;      <span>/* group */</span>
    <span>else</span>                           bits = mode &amp; <span>7</span>;             <span>/* other */</span>
    <span>if</span> (cur-&gt;euid == <span>0</span>) bits |= <span>7</span>;                              <span>/* root 绕过（除执行位需有 x） */</span>
    <span>if</span> ((want &amp; R_OK) &amp;&amp; !(bits &amp; <span>4</span>)) <span>return</span> <span>0</span>;
    <span>if</span> ((want &amp; W_OK) &amp;&amp; !(bits &amp; <span>2</span>)) <span>return</span> <span>0</span>;
    <span>if</span> ((want &amp; X_OK) &amp;&amp; !(bits &amp; <span>1</span>)) <span>return</span> <span>0</span>;
    <span>return</span> <span>1</span>;
}
<span>/* 能力表项（内核保护，用户只见句柄） */</span>
<span>struct</span> capability { uint64_t obj_id; uint32_t rights; uint32_t version; };
<span>int</span> cap_check(<span>struct</span> capability *c, uint32_t need, uint64_t obj){
    <span>if</span> (c-&gt;obj_id != obj) <span>return</span> <span>0</span>;
    <span>if</span> ((c-&gt;rights &amp; need) != need) <span>return</span> <span>0</span>;
    <span>if</span> (c-&gt;version != global_version[c-&gt;obj_id]) <span>return</span> <span>0</span>;   <span>/* 撤销机制 */</span>
    <span>return</span> <span>1</span>;
}</code></pre>
<p><strong>④ 手算例题：权限位与矩阵</strong></p>
<p>文件 <code>rwxr-x--x</code>（0751），owner=alice，group=staff。</p>
<div><table>
<thead>
<tr>
<th>访问者</th>
<th>有效位</th>
<th>读</th>
<th>写</th>
<th>执行</th>
</tr>
</thead>
<tbody>
<tr>
<td>alice</td>
<td>111</td>
<td>✓</td>
<td>✓</td>
<td>✓</td>
</tr>
<tr>
<td>bob（属 staff）</td>
<td>101</td>
<td>✓</td>
<td>✗</td>
<td>✓</td>
</tr>
<tr>
<td>carol（其他）</td>
<td>001</td>
<td>✗</td>
<td>✗</td>
<td>✓</td>
</tr>
</tbody>
</table></div>
<p>目录上的权限含义不同：<code>r</code>=可读目录项列表，<code>w</code>=可创建/删除其中文件，<code>x</code>=可通过该目录（搜索）。故目录 <code>0751</code> 时：others 能"穿过"该目录访问已知名字的文件，但不能列出目录内容。</p>
<p>访问矩阵实例（2 域 3 对象）：</p>
<div><table>
<thead>
<tr>
<th>域\对象</th>
<th>F1</th>
<th>F2</th>
<th>打印机</th>
</tr>
</thead>
<tbody>
<tr>
<td>D1(用户A)</td>
<td>RWX</td>
<td>R</td>
<td>W</td>
</tr>
<tr>
<td>D2(用户B)</td>
<td>R</td>
<td>RWX</td>
<td>—</td>
</tr>
</tbody>
</table></div>
<p>转 ACL（按列）：F1: {(D1,RWX),(D2,R)}；F2: {(D1,R),(D2,RWX)}；打印机: {(D1,W)}。
转 C-List（按行）：D1: {(F1,RWX),(F2,R),(打印机,W)}；D2: {(F1,R),(F2,RWX)}。</p>
<p>存储比较（设每项 8 B）：矩阵 2×3×8=48 B（且稀疏）；ACL 与 C-List 各 6 项×8=48 B（本例满）；若 D2 不能访问打印机，矩阵仍 48 B，压缩后两种表只需 5 项=40 B。</p>
<p><strong>⑤<span>易错</span></strong>
1. Unix 权限检查顺序是 owner → group → other，<strong>首个匹配即停止</strong>（用户同时在 owner 和 group 时只看 owner 位）。
2. 目录的 <code>x</code> 位是"搜索权"，没有 x 即使有 r 也不能 <code>stat</code> 其中文件。
3. root 可绕过读写权限，但执行仍需至少一个 x 位。
4. ACL 便于撤销、能力表便于传递；不要答反。</p>
<p><strong>⑥<span>考法</span></strong>
给八进制权限与用户身份问能否读写执行；给访问矩阵要求写出等价 ACL 与 C-List 并比较存储。踩分点：匹配顺序、目录权限语义、稀疏性量化。</p>
<h3>5.7 空闲空间管理五种方法与完整计算</h3>
<p><strong>① 定义与直观解释</strong>
位图、空闲表、空闲链表、成组链接（Unix SVR4）、索引表。核心权衡：空间开销 vs 连续分配能力 vs 可靠性。</p>
<p><strong>② 五法对比与计算</strong></p>
<div><table>
<thead>
<tr>
<th>方法</th>
<th>结构</th>
<th>空间开销</th>
<th>连续分配</th>
<th>特点</th>
</tr>
</thead>
<tbody>
<tr>
<td>位图（位示图）</td>
<td>每块 1 bit</td>
<td>盘块数/8 字节</td>
<td>易找连续块</td>
<td>可常驻内存、易算；需扫描</td>
</tr>
<tr>
<td>空闲表</td>
<td>(起始块, 长度) 序对</td>
<td>每区 8 B</td>
<td>天然支持</td>
<td>分区多时表大，类似动态分区</td>
</tr>
<tr>
<td>空闲链表</td>
<td>每空闲块存下一空闲块指针</td>
<td>0（用空闲块自身）</td>
<td>差</td>
<td>不能随机、可靠性差、需读盘串联</td>
</tr>
<tr>
<td>成组链接</td>
<td>每组首块存"下一组块号表 + 计数"</td>
<td>极少</td>
<td>较好</td>
<td>Unix 经典，兼顾效率与可靠</td>
</tr>
<tr>
<td>空闲索引</td>
<td>用索引块记录空闲块号</td>
<td>索引块开销</td>
<td>中</td>
<td>类似文件索引</td>
</tr>
</tbody>
</table></div>
<p>位图计算公式（重点）：盘块数 $n$，块长 $B$ 字节，则位图大小 $=\lceil n/8\rceil$ 字节，占 $\lceil \lceil n/8\rceil /B\rceil$ 个盘块。</p>
<p>块号 ↔ 位图位置：设字号 $i$、位号 $j$（每字 16 位或 32 位），则</p>
$$
\text{块号} = i\times w + j,\quad i=\lfloor \text{块号}/w\rfloor,\quad j=\text{块号}\bmod w
$$
<p>（注意教材口径：有的用"字号从 1 起、位号从 1 起"，需按题干调整。）</p>
<p><strong>③ 位图操作与成组链接代码</strong></p>
<pre class="code"><span>C</span><code><span>/* 位图：求 n 个连续空闲块（首次适应） */</span>
<span>int</span> bitmap_alloc(<span>int</span> n){
    <span>for</span> (<span>int</span> i = <span>0</span>; i &lt; NBITS; ){
        <span>int</span> j = <span>0</span>;
        <span>while</span> (j &lt; n &amp;&amp; !test_bit(map, i + j)) j++;
        <span>if</span> (j == n){ <span>for</span> (<span>int</span> k = <span>0</span>; k &lt; n; k++) set_bit(map, i + k); <span>return</span> i; }
        i += j + <span>1</span>;
    }
    <span>return</span> -<span>1</span>;
}
<span>/* 成组链接：空闲块栈 */</span>
#define NGROUPS <span>100</span>
<span>int</span> free_stack[NGROUPS], top = <span>0</span>;    <span>/* 栈顶在内存，指向超级块中的组 */</span>
<span>int</span> group_head = <span>0</span>;                  <span>/* 当前组的"链接块" */</span>
<span>int</span> balloc(<span>void</span>){
    <span>if</span> (top == <span>0</span>){                   <span>/* 本组用完：从链接块读入下一组 */</span>
        read_block(group_head, free_stack);
        top = free_stack[<span>0</span>];         <span>/* 第 0 项为本组块数 */</span>
        <span>if</span> (top == <span>0</span>) panic(<span>"no free block"</span>);
        group_head = free_stack[top];<span>/* 末项指向下一组链接块 */</span>
    }
    <span>return</span> free_stack[top--];
}
<span>void</span> bfree(<span>int</span> b){
    <span>if</span> (top == NGROUPS - <span>1</span>){         <span>/* 本组满：把当前栈写入 b，作为新的链接块 */</span>
        write_block(b, free_stack); top = <span>1</span>; free_stack[<span>1</span>] = b; group_head = b;
        <span>return</span>;
    }
    free_stack[++top] = b;
}</code></pre>
<p><strong>④ 手算例题（4 道）</strong></p>
<p><strong>题 1（位图大小）</strong>：磁盘 100 GB，块 4 KB → $n=100\times2^{30}/2^{12}=2.62144\times10^{7}$ 块。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>位图位数</td>
<td>$2.62144\times10^7$</td>
<td>≈ 26.2 Mbit</td>
</tr>
<tr>
<td>位图字节</td>
<td>$/8$</td>
<td>≈ 3.28 MB（约 0.003% 开销）</td>
</tr>
<tr>
<td>位图占盘块</td>
<td>$3.28\text{MB}/4\text{KB}$</td>
<td><strong>838 块</strong></td>
</tr>
</tbody>
</table></div>
<p>若块长改为 1 KB：$n=1.048576\times10^8$，位图 = 13.1 MB，占 12800 块——<strong>块越小，位图开销越大</strong>（开销比 $=B/(8\times\text{块字节})$，与块长成反比）。</p>
<p><strong>题 2（字号位号换算）</strong>：块长 1 KB，字长 32 位，位图字号从 0 起、位号从 0 起。求块号 10000 的位置；反之字号 312、位号 16 对应哪个块。</p>
<div><table>
<thead>
<tr>
<th>问题</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>块 10000</td>
<td>$10000/32=312$ 余 16</td>
<td>字号 312，位号 16</td>
</tr>
<tr>
<td>(312,16)</td>
<td>$312\times32+16$</td>
<td>块号 10000</td>
</tr>
</tbody>
</table></div>
<p>若教材口径为"字号从 1、位号从 1"：块号 $=(i-1)\times32+(j-1)$，则块 10000 → 字号 313、位号 17。答题须声明口径。</p>
<p><strong>题 3（空闲表 vs 位图）</strong>：空闲区表 [(5,10),(30,20),(100,8)]（起始块,长度），请求 12 块。</p>
<div><table>
<thead>
<tr>
<th>算法</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>首次适应</td>
<td>(30,20) → 分配 30–41，表变为 [(5,10),(42,8),(100,8)]</td>
</tr>
<tr>
<td>最佳适应</td>
<td>(30,20) 是唯一 ≥12 的 → 同上</td>
</tr>
<tr>
<td>位图</td>
<td>扫描找到第一个 12 位连续 0 串，若从块 30 起 → 相同结果；扫描成本 $O(n)$ 位运算（可用字级批量跳过全 1 字加速 32 倍）</td>
</tr>
</tbody>
</table></div>
<p><strong>题 4（成组链接）</strong>：每组 100 块，盘共 5000 块，已分配 1200 块 → 空闲 3800 块。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>组数</td>
<td>$\lceil3800/99\rceil$（每组 99 个可用 + 1 个链接块）</td>
<td>39 组（38 满组 + 1 组 38 块）</td>
</tr>
<tr>
<td>超级块中的当前组</td>
<td>在内存，含块号表</td>
<td>100 项 × 4 B = 400 B</td>
</tr>
<tr>
<td>分配 150 次</td>
<td>先弹 99 次 → 读链接块换新组 → 再弹 51 次</td>
<td>读盘 1 次</td>
</tr>
<tr>
<td>回收 200 次</td>
<td>先压 1 次满组（写 1 盘块）→ 再压 100 次满（再写 1 块）→ 余 99</td>
<td>写盘 2 次</td>
</tr>
</tbody>
</table></div>
<p>成组链接的优势：绝大多数分配/回收是<strong>内存栈操作</strong>，只有组的边界才读写盘，且空闲块本身用来存块号表 → 几乎零额外空间。</p>
<p><strong>⑤<span>易错</span></strong>
1. 位图"占盘块数"要对字节数再除块长并向上取整，别漏第二步。
2. 位号/字号起点（0 还是 1）必须按题目口径，否则整题错。
3. 空闲链表把指针存在空闲块内 → 分配时必须先读该块拿到下一个指针，可靠性差且不能随机访问。
4. 成组链接的链接块<strong>自身也是空闲块</strong>，被分配出去时先把它里面的块号表读进内存。</p>
<p><strong>⑥<span>考法</span></strong>
给盘容量与块长算位图大小与占块数；给字号位号求块号；给空闲表模拟分配。踩分点：两级除法、向上取整、口径声明、成组链接的"组边界才 I/O"性质。</p>
<h3>5.8 文件系统全局布局与 VFS</h3>
<p><strong>① 定义与直观解释</strong>
磁盘上的布局从上到下：引导块/超级块 →  inode 区（或 inode 表）→ 数据区（含目录文件、普通文件）。VFS 在内核中用统一的 file/inode/superblock/dentry 四对象抽象不同文件系统，让 <code>open/read</code> 无需关心是 ext4 还是 FAT。</p>
<p><strong>② 布局与推导</strong></p>
<div><table>
<thead>
<tr>
<th>区域</th>
<th>内容</th>
<th>大小确定方式</th>
</tr>
</thead>
<tbody>
<tr>
<td>引导块</td>
<td>引导程序（LBA0 或分区首块）</td>
<td>1 块（或保留若干）</td>
</tr>
<tr>
<td>超级块</td>
<td>魔数、块数、inode 数、空闲块数、空闲 inode 数、块大小、挂载状态</td>
<td>1–2 块，多份冗余备份</td>
</tr>
<tr>
<td>inode 位图 / 块位图</td>
<td>分配状态</td>
<td>见 5.7 公式</td>
</tr>
<tr>
<td>inode 区</td>
<td>定长 inode 数组</td>
<td>格式化时固定数目 → 决定"最多文件数"</td>
</tr>
<tr>
<td>数据区</td>
<td>目录与文件数据、间接块</td>
<td>剩余空间</td>
</tr>
</tbody>
</table></div>
<p>布局算例：1 GB 分区，块 4 KB（共 262144 块），inode 每 8 KB 一个 → 131072 个 inode × 128 B = 16 MB（=4096 块）；块位图 262144/8 = 32 KB（8 块）；inode 位图 131072/8=16 KB（4 块）；超级块 1 块；引导 1 块。</p>
<div><table>
<thead>
<tr>
<th>区域</th>
<th>块数</th>
<th>占比</th>
</tr>
</thead>
<tbody>
<tr>
<td>引导+超级块</td>
<td>2</td>
<td>0.0008%</td>
</tr>
<tr>
<td>块位图</td>
<td>8</td>
<td>0.003%</td>
</tr>
<tr>
<td>inode 位图</td>
<td>4</td>
<td>0.0015%</td>
</tr>
<tr>
<td>inode 区</td>
<td>4096</td>
<td>1.56%</td>
</tr>
<tr>
<td>数据区</td>
<td>258034</td>
<td>98.4%</td>
</tr>
</tbody>
</table></div>
<p>结论：元数据开销约 1.6%；若把 inode 密度提高到"每 1 KB 一个"，inode 区变 128 MB（12.5%）——<strong>inode 密度决定了"能存多少小文件"与"元数据浪费"的权衡</strong>（邮件服务器需高密度 inode）。</p>
<p><strong>③ VFS 四对象</strong></p>
<pre class="code"><span>C</span><code><span>struct</span> super_block {            <span>/* 每个已挂载文件系统一个 */</span>
    dev_t s_dev; <span>unsigned</span> <span>long</span> s_blocksize;
    <span>struct</span> dentry *s_root;
    <span>const</span> <span>struct</span> super_operations *s_op;   <span>/* alloc_inode, write_inode, sync_fs */</span>
    <span>void</span> *s_fs_info;                       <span>/* 指向 ext4_sb_info 等 */</span>
};
<span>struct</span> inode {                  <span>/* 每个文件一个（内存中） */</span>
    <span>unsigned</span> <span>long</span> i_ino; umode_t i_mode; kdev_t i_rdev;
    loff_t i_size; <span>struct</span> timespec i_atime, i_mtime, i_ctime;
    <span>const</span> <span>struct</span> inode_operations *i_op;
    <span>const</span> <span>struct</span> file_operations *i_fop;   <span>/* -&gt;read, -&gt;write, -&gt;mmap, -&gt;ioctl */</span>
    <span>struct</span> address_space *i_mapping;       <span>/* 页缓存 */</span>
    atomic_t i_count; <span>unsigned</span> <span>int</span> i_nlink;
};
<span>struct</span> dentry {                 <span>/* 目录项缓存：name -&gt; inode，含父指针与哈希 */</span>
    <span>struct</span> dentry *d_parent; <span>struct</span> qstr d_name; <span>struct</span> inode *d_inode;
    <span>struct</span> hlist_node d_hash; <span>unsigned</span> <span>char</span> d_type;
};
<span>struct</span> file {                   <span>/* 每个打开的文件一个（见 5.2） */</span>
    <span>struct</span> path f_path; <span>const</span> <span>struct</span> file_operations *f_op;
    loff_t f_pos; <span>unsigned</span> <span>int</span> f_flags;
};
<span>/* 统一入口 */</span>
ssize_t vfs_read(<span>struct</span> file *f, <span>char</span> __user *buf, <span>size_t</span> n, loff_t *off){
    <span>if</span> (!(f-&gt;f_mode &amp; FMODE_READ)) <span>return</span> -EBADF;
    <span>if</span> (!f-&gt;f_op-&gt;read) <span>return</span> -EINVAL;
    <span>return</span> f-&gt;f_op-&gt;read(f, buf, n, off);      <span>/* 动态派发到具体文件系统 */</span>
}</code></pre>
<p>挂载：<code>mount</code> 把被挂载文件系统的根 dentry 拼接到挂载点 dentry 上，之后路径解析遇到挂载点就"跨"到新文件系统（这是"一个统一目录树"的实现）。</p>
<p><strong>④ 手算例题：VFS 对象计数</strong></p>
<p>场景：ext4 挂载在 <code>/</code>（inode 2 为根），FAT32 挂载在 <code>/usb</code>；进程打开 <code>/etc/passwd</code>（fd3）与 <code>/usb/a.txt</code>（fd4），且 <code>/etc/passwd</code> 被 2 个进程打开、<code>a.txt</code> 被 1 个进程打开，另有一个硬链接 <code>/etc/pw.bak</code> 指向同一 inode。</p>
<div><table>
<thead>
<tr>
<th>对象</th>
<th>数量</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>super_block</td>
<td>2</td>
<td>ext4、FAT32 各一</td>
</tr>
<tr>
<td>inode（内存）</td>
<td>根、/etc、passwd、/usb 根、a.txt 等：至少 5（含路径上目录）</td>
<td>按访问过的计</td>
</tr>
<tr>
<td>dentry</td>
<td>路径上每个分量 + 硬链接 = "/"、"/etc"、"/etc/passwd"、"/etc/pw.bak"、"/usb"、"/usb/a.txt" = 6</td>
<td>dentry 与 inode 多对一</td>
</tr>
<tr>
<td>file</td>
<td>3（passwd 2 份 + a.txt 1 份）</td>
<td>每打开一次一个</td>
</tr>
<tr>
<td>passwd 的 i_count</td>
<td>2（两个 dentry 引用 + 打开？）</td>
<td>i_count = 引用它的 file/dentry 数，本例 dentry 2 + file 2 → 4（简化口径按 file 计 2）</td>
</tr>
<tr>
<td>passwd 的 i_nlink</td>
<td>2</td>
<td>硬链接数（与打开无关）</td>
</tr>
</tbody>
</table></div>
<p>关键区分：<code>i_nlink</code> = 目录项数（磁盘上持久），<code>i_count</code> = 内存中活跃引用数（运行时）。<strong><code>i_nlink==0 &amp;&amp; i_count==0</code> 才真正删除</strong>。</p>
<p><strong>⑤<span>易错</span></strong>
1. 硬链接增加 <code>i_nlink</code>，打开文件增加 <code>i_count</code>，两者独立。
2. dentry 是目录项的<strong>内存缓存</strong>（含负缓存：记录"名字不存在"，加速失败查找），不是磁盘结构。
3. VFS 只提供统一接口与缓存，不负责具体块布局；<code>s_op</code>/<code>i_fop</code> 是函数指针表（多态）。</p>
<p><strong>⑥<span>考法</span></strong>
问 VFS 四对象及作用；给场景计数；问"打开文件快路径"→ dentry 缓存 + inode 缓存命中则 0 次磁盘 I/O。踩分点：四对象职责、nlink 与 count 区分、挂载点跨越。</p>
<h3>5.9 日志、一致性检查与崩溃恢复、文件缓存与预读<span>补充</span></h3>
<p><strong>① 定义与直观解释</strong>
崩溃可能发生在"改了 inode 没改位图"之类的中间态，导致元数据不一致。两条路线：<strong>日志（journaling）</strong>先写意图再执行（可快速重放）；<strong>fsck</strong> 事后全盘扫描修复（慢但通用）。</p>
<p><strong>② 日志三种模式与正确性推导</strong></p>
<div><table>
<thead>
<tr>
<th>模式</th>
<th>记日志内容</th>
<th>一致性</th>
<th>性能</th>
</tr>
</thead>
<tbody>
<tr>
<td>journal</td>
<td>元数据 + 数据</td>
<td>最强</td>
<td>最慢（数据写两遍）</td>
</tr>
<tr>
<td>ordered</td>
<td>只记元数据，但保证<strong>数据先落盘</strong></td>
<td>不出现"元数据指向垃圾数据"</td>
<td>折中（ext4 默认）</td>
</tr>
<tr>
<td>writeback</td>
<td>只记元数据，无数据顺序保证</td>
<td>崩溃后旧数据可能可见</td>
<td>最快</td>
</tr>
</tbody>
</table></div>
<p>有序模式的正确性依据：若先写数据再提交元数据日志，崩溃后要么"数据没写、元数据也没提交"（一致），要么"数据已写、元数据已提交"（一致）；不会出现"元数据指向未初始化的块"。</p>
<p>日志事务步骤：①写日志描述符块 ②写日志数据块 ③写提交块（commit）→ 此后事务"已提交" ④checkpoint：把日志内容写入真正位置 ⑤回收日志空间。恢复时：有 commit 记录 → <strong>重放（redo）</strong>；无 commit → <strong>丢弃</strong>。</p>
<p>fsck 两遍扫描：第一遍查 inode 与块位图一致性（块被多个 inode 声称 → 冲突，复制一份；inode 引用但位图空闲 → 修正位图）；第二遍查目录树与链接计数（重算 nlink；孤立 inode 挂到 lost+found；不可达块回收）。<strong>fsck 代价</strong>：需扫全部元数据，1 TB 盘约数十分钟，这就是日志文件系统取代它的原因。</p>
<p><strong>③ 代码与缓存</strong></p>
<pre class="code"><span>C</span><code><span>/* 简化日志提交 */</span>
<span>void</span> journal_commit(<span>struct</span> journal *j, <span>struct</span> transaction *t){
    jbd_write_descriptor(j, t);              <span>/* ① 描述块：本事务改了哪些块 */</span>
    <span>for</span> each bh in t-&gt;buffers: jbd_write_log(j, bh);   <span>/* ② 写入日志区 */</span>
    jbd_write_commit(j, t-&gt;tid);             <span>/* ③ 提交记录：原子点 */</span>
    flush_cache();                           <span>/* 保证落盘顺序 */</span>
    <span>for</span> each bh in t-&gt;buffers: bh-&gt;b_data 写入其真实位置;  <span>/* ④ checkpoint */</span>
    journal_reclaim(j, t);                   <span>/* ⑤ 回收日志 */</span>
}
<span>void</span> journal_recover(<span>struct</span> journal *j){
    <span>for</span> each txn in <span>log</span>:
        <span>if</span> (txn_has_commit(txn)) replay(txn);      <span>/* 重放 */</span>
        <span>else</span> skip(txn);                            <span>/* 未提交，丢弃 */</span>
}
<span>/* 页缓存 + 预读 */</span>
ssize_t generic_file_read(<span>struct</span> file *f, <span>char</span> __user *buf, <span>size_t</span> n, loff_t *off){
    <span>struct</span> address_space *m = f-&gt;f_mapping;
    <span>for</span> (idx = *off &gt;&gt; PAGE_SHIFT; idx &lt;= end; idx++){
        <span>struct</span> page *pg = find_get_page(m, idx);
        <span>if</span> (!pg){ pg = page_cache_alloc(); add_to_page_cache(pg, m, idx);
                  <span>/* 同步/异步预读：一次读 ra_pages 个 */</span>
                  submit_bio(read, pg, ra_pages); wait_on_page_locked(pg); }
        copy_to_user(buf, page_address(pg) + off_in_page, len);
    }
}</code></pre>
<p><strong>④ 手算例题：写放大与预读命中</strong></p>
<p>日志写放大：应用写 4 KB 数据 + 改 2 个元数据块（inode、位图）。</p>
<div><table>
<thead>
<tr>
<th>模式</th>
<th>实际磁盘写</th>
<th>放大倍数（相对 4 KB）</th>
</tr>
</thead>
<tbody>
<tr>
<td>writeback</td>
<td>4 KB 数据 + (2×4 KB 元数据 + 4 KB 日志 + 4 KB 提交) = 20 KB</td>
<td>5×</td>
</tr>
<tr>
<td>ordered</td>
<td>同上但数据先写：也是 20 KB（顺序约束）</td>
<td>5×</td>
</tr>
<tr>
<td>journal</td>
<td>数据写 2 次：24 KB</td>
<td>6×</td>
</tr>
</tbody>
</table></div>
<p>若把 100 次 4 KB 小写合并成一个事务（延迟 5 ms 组提交）：日志描述/提交块摊薄 → 每次约 $(400+8+4)/100\approx4.12$ KB → 放大降到 ≈1.03 倍 + 数据 4 KB，但增加 5 ms 提交延迟与崩溃丢数据量。<strong>这就是"性能—持久性"权衡的定量形态。</strong></p>
<p>预读命中率：顺序读 1 MB 文件，页 4 KB（256 页），预读窗口 8 页。</p>
<div><table>
<thead>
<tr>
<th>策略</th>
<th>缺页/读盘次数</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>无预读（每次 4 KB）</td>
<td>256 次</td>
<td>每次 10 ms 寻道 → 2.56 s</td>
</tr>
<tr>
<td>预读 32 KB</td>
<td>32 次 → 0.32 s</td>
<td><strong>8 倍提速</strong></td>
</tr>
<tr>
<td>预读 128 KB</td>
<td>8 次 → 0.08 s</td>
<td>32 倍；但若改为随机读，预读块全浪费 → 读放大 32 倍</td>
</tr>
</tbody>
</table></div>
<p>故内核用<strong>自适应预读</strong>：连续命中则窗口翻倍（上限 128 页），出现"未命中预读页"则收缩到 1 页。</p>
<p><strong>⑤<span>易错</span></strong>
1. 日志文件系统<strong>只保证元数据一致性</strong>（ordered 模式下数据可能因崩溃回退到旧值），不代表"数据绝不丢"；<code>fsync</code> 才是数据持久性保证。
2. <code>write</code> 返回只表示数据到了页缓存，落盘要等回写（脏页比例/时间阈值）。
3. fsck 与日志是互补：日志坏掉或非常规损坏仍需 fsck。</p>
<p><strong>⑥<span>考法</span></strong>
问三种日志模式差异与崩溃后可见状态；算写放大；给读模式问预读策略效果。踩分点：原子点（commit 记录）、redo/丢弃规则、ordered 的"数据先写"不变量、写放大倍数。</p>
<h3>5.10 磁盘 I/O 次数综合题</h3>
<p><strong>① 定义与直观解释</strong>
把"打开文件 → 读数据 → 写回"拆成磁盘 I/O 计数，需要同时考虑目录解析、inode 读取、间接块层数、页缓存、日志。</p>
<p><strong>② 计数规则表</strong></p>
<div><table>
<thead>
<tr>
<th>操作</th>
<th>磁盘 I/O</th>
</tr>
</thead>
<tbody>
<tr>
<td>读目录块（未缓存）</td>
<td>每层目录 1 次</td>
</tr>
<tr>
<td>读 inode（不在内存）</td>
<td>1 次（inode 块可能含多个 inode，实际共读 1 块）</td>
</tr>
<tr>
<td>读直接块</td>
<td>1 次/块</td>
</tr>
<tr>
<td>读一级间接块</td>
<td>+1 次（索引块）+ 数据块</td>
</tr>
<tr>
<td>写数据（ordered 日志）</td>
<td>数据 1 次 + 元数据日志若干 + 提交 1 次（可组提交摊薄）</td>
</tr>
<tr>
<td>命中页缓存</td>
<td><strong>0 次</strong></td>
</tr>
</tbody>
</table></div>
<p><strong>③ 综合例题（3 问）</strong></p>
<p>设：块 4 KB，inode 12 直接 + 单间接，目录项 16 B，所有元数据均未缓存，无预读，页缓存冷。</p>
<p><strong>问 1</strong>：<code>open("/home/alice/a.txt")</code> 需要几次读盘？</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>操作</th>
<th>读盘</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>读根目录 "/" 的数据块，找 "home"</td>
<td>1</td>
</tr>
<tr>
<td>2</td>
<td>读 home 的 inode（若在同 inode 块可与根 inode 同读，保守算 1）</td>
<td>1</td>
</tr>
<tr>
<td>3</td>
<td>读 home 目录数据块，找 "alice"</td>
<td>1</td>
</tr>
<tr>
<td>4</td>
<td>读 alice 的 inode</td>
<td>1</td>
</tr>
<tr>
<td>5</td>
<td>读 alice 目录数据块，找 "a.txt"</td>
<td>1</td>
</tr>
<tr>
<td>6</td>
<td>读 a.txt 的 inode</td>
<td>1</td>
</tr>
<tr>
<td><strong>合计</strong></td>
<td>—</td>
<td><strong>6 次</strong>（若 inode 预读/缓存可降到 3 次：只读 3 个目录块）</td>
</tr>
</tbody>
</table></div>
<p><strong>问 2</strong>：接着读该文件前 100 KB（顺序）。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>读盘</th>
</tr>
</thead>
<tbody>
<tr>
<td>块数</td>
<td>100 KB/4 KB = 25 块</td>
<td>—</td>
</tr>
<tr>
<td>前 12 块</td>
<td>直接指针</td>
<td>12</td>
</tr>
<tr>
<td>后 13 块</td>
<td>读 1 个一级间接块 + 13 个数据块</td>
<td>14</td>
</tr>
<tr>
<td><strong>合计</strong></td>
<td>—</td>
<td><strong>26 次</strong></td>
</tr>
</tbody>
</table></div>
<p>设每次 10 ms → 260 ms；若预读 64 KB（16 块）→ 磁头顺序读，寻道只付一次 + 传输：$100\text{KB}/100\text{MB/s}=1$ ms + 1 次寻道 8 ms ≈ 9 ms，<strong>约 29 倍提速</strong>。</p>
<p><strong>问 3</strong>：<code>write</code> 追加 4 KB 并 <code>fsync</code>。</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>I/O</th>
</tr>
</thead>
<tbody>
<tr>
<td>分配新块（改块位图）</td>
<td>位图块读入 1 次（若未缓存）</td>
</tr>
<tr>
<td>写数据块</td>
<td>1 次写</td>
</tr>
<tr>
<td>改 inode（size、块指针、mtime）</td>
<td>日志：描述符 + inode 块的新副本 + 提交 = 3 次写</td>
</tr>
<tr>
<td>改块位图</td>
<td>已在日志中（同上事务）</td>
</tr>
<tr>
<td>checkpoint</td>
<td>2 次写（inode 块、位图块落真位置）</td>
</tr>
<tr>
<td><strong>合计</strong></td>
<td>读 1 + 写 6 = <strong>7 次 I/O</strong>，约 70 ms（每次 10 ms）</td>
</tr>
</tbody>
</table></div>
<p>若把 100 个这样的写组成一个事务：读 1 + 数据 100 + 日志(1+2+1)=4 + checkpoint 2 → 107 次 I/O 服务 100 次写 ≈ 1.07 次/写，而同步逐次写是 7 次/写 → <strong>组提交把 I/O 放大从 7 降到 1.07（约 6.5 倍）</strong>。</p>
<p><strong>④ 踩分点</strong>
先声明假设（缓存冷热、预读、日志模式）；把操作拆成目录解析 / inode / 索引块 / 数据块 / 日志五类分别计数；区分读与写；最后给出总次数与时间估算，并与优化方案对比倍数。</p>
<p><strong>⑤<span>易错</span></strong>
1. 忘记目录解析的读盘次数（常考漏项）。
2. 间接块只在现代大文件才多层，别把 100 KB 文件算成三级间接。
3. <code>write</code> 系统调用本身不产生磁盘 I/O（只写页缓存），<code>fsync</code>/回写才产生；题目若问"系统调用返回前"要注意。
4. 日志的"提交块"是一次独立写，常被漏计。</p>
</section><section><h2><span>▾</span>六、I/O 管理</h2>
<h3>6.1 I/O 软件五层与一次 read 的完整穿越</h3>
<p><strong>① 定义与直观解释</strong>
I/O 软件自上而下分五层：用户层 I/O 软件、设备独立性软件、设备驱动程序、中断处理程序、硬件。分层的目的是<strong>设备独立性</strong>：上层只认"逻辑设备名 + 统一接口"，换一块网卡/磁盘不必改应用。</p>
<p><strong>② 五层职责表与"为什么必须这样分"</strong></p>
<div><table>
<thead>
<tr>
<th>层</th>
<th>职责</th>
<th>关键数据结构</th>
<th>若合并会怎样</th>
</tr>
</thead>
<tbody>
<tr>
<td>用户层 I/O</td>
<td>提供库函数、格式化 I/O（printf）、SPOOLing</td>
<td>用户缓冲区、FILE 结构</td>
<td>应用直接写端口，无可移植性</td>
</tr>
<tr>
<td>设备独立性软件</td>
<td>逻辑设备名→物理设备映射、统一接口、缓冲、差错处理、分配与回收、逻辑块号转换</td>
<td>SDT、DCT、COCT、CHCT、逻辑设备表 LUT</td>
<td>每种设备一套 API，应用爆炸</td>
</tr>
<tr>
<td>设备驱动程序</td>
<td>把抽象请求翻译成设备控制器能懂的命令序列，写控制/命令寄存器、读状态寄存器</td>
<td>驱动表、请求队列</td>
<td>内核需了解每台设备的寄存器细节</td>
</tr>
<tr>
<td>中断处理程序</td>
<td>保护现场、读设备状态与错误码、唤醒等待进程、启动下一个请求、恢复现场</td>
<td>中断向量、屏蔽字</td>
<td>无异步通知，只能轮询</td>
</tr>
<tr>
<td>硬件</td>
<td>执行 I/O 操作，完成/出错时发中断</td>
<td>控制器寄存器组</td>
<td>—</td>
</tr>
</tbody>
</table></div>
<p>推导"驱动为何做成可加载模块 + 统一 <code>file_operations</code> 接口"：设系统有 $d$ 类设备、$k$ 个上层子系统，若两两直连需 $d\times k$ 套接口；引入统一的 <code>read/write/ioctl</code> 抽象后只需 $d+k$ 套实现，<strong>接口数量从乘积降为求和</strong>，这就是 VFS/设备模型存在的组合学理由。</p>
<p><strong>③ 一次 <code>read(fd, buf, 4096)</code> 的完整穿越（14 步）</strong></p>
<pre class="code"><span>C</span><code><span>/* 用户层 */</span>
ssize_t n = read(fd, buf, <span>4096</span>);        <span>/* ① libc 封装，触发系统调用 */</span>
<span>/* ② syscall 陷入：保存现场、查系统调用表、参数校验（buf 是否用户地址、n 上限） */</span>
<span>/* ③ 文件层：fd → file 结构 → inode → 判断是普通文件还是设备文件 */</span>
<span>/* ④ 普通文件：地址空间查找页缓存（find_get_page）；命中则直接 copy_to_user 返回 */</span>
<span>/* ⑤ 未命中：分配页、加入页缓存、置 PG_locked、构造 bio、提交给块层 */</span>
<span>/* ⑥ 块层：合并/排序请求（电梯算法）、生成 request、可能插入请求队列 */</span>
<span>/* ⑦ 设备独立性软件：逻辑块号→物理块号（分区偏移换算）、检查设备忙/空闲 */</span>
<span>/* ⑧ 驱动程序：向磁盘控制器命令寄存器写"读 + 扇区号 + 块数"，把当前进程挂到等待队列 */</span>
<span>/* ⑨ 调度器选中其他进程运行（上下文切换） */</span>
<span>/* ⑩ 控制器：磁盘寻道、旋转、DMA 把数据从盘送入内存；完成后发中断 */</span>
<span>/* ⑪ 中断处理程序：保存现场、读状态寄存器、判断是否正常完成 */</span>
<span>/* ⑫ 驱动中断下半部：标记 bio 完成、唤醒等待队列上的进程 */</span>
<span>/* ⑬ 进程被唤醒→就绪→再次被调度：核对页状态，copy_to_user 把页缓存拷到用户 buf */</span>
<span>/* ⑭ 更新 file 偏移、返回 4096；sysret 回用户态 */</span></code></pre>
<p><strong>④ 手算例题：各层耗时分解</strong></p>
<p>设：系统调用陷入 0.1 μs，页缓存查找 0.05 μs，块层排队 0.2 ms，磁盘寻道 8 ms + 旋转 4.17 ms + 传输 4 KB@100 MB/s = 0.04 ms，中断处理 5 μs，唤醒与再调度 1.5 μs，copy_to_user 4 KB @8 GB/s = 0.5 μs。</p>
<div><table>
<thead>
<tr>
<th>情形</th>
<th>组成</th>
<th>耗时</th>
</tr>
</thead>
<tbody>
<tr>
<td>页缓存命中（第二次读同一块）</td>
<td>0.1 + 0.05 + 0.5 μs</td>
<td><strong>≈ 0.65 μs</strong></td>
</tr>
<tr>
<td>缓存未命中，磁盘空闲</td>
<td>上面 + 0.2 ms + 12.21 ms + 5 μs + 1.5 μs</td>
<td><strong>≈ 12.42 ms</strong></td>
</tr>
<tr>
<td>缓存未命中，队列中有 9 个请求（电梯排序后平均位置 5）</td>
<td>12.21×5? 实为排队等待约 5×12.21</td>
<td><strong>≈ 61 ms</strong></td>
</tr>
<tr>
<td>读 1 MB（256 个 4 KB 块，顺序）</td>
<td>1 次寻道 + 旋转 + 传输 1 MB</td>
<td>≈ 8 + 4.17 + 10.5 = <strong>22.7 ms</strong></td>
</tr>
<tr>
<td>读 1 MB（随机 256 次）</td>
<td>256×12.21 ms</td>
<td><strong>≈ 3126 ms（137 倍差距）</strong></td>
</tr>
</tbody>
</table></div>
<p>CPU 占用：缓存命中时 CPU 全程参与约 0.65 μs；磁盘等待的 12.21 ms 中 CPU 完全空闲（可跑别的进程）——<strong>这正是"中断 + 阻塞等待 + 调度"三层配合的价值：把 CPU 时间从 12 ms 降到不足 1 μs，占用率从 100% 降到 0.005%</strong>。</p>
<p><strong>⑤<span>易错</span></strong>
1. 中断处理程序<strong>不做</strong>数据搬运的耗时部分（只做状态读取、唤醒、启动下一请求），耗时工作交给下半部/软中断/工作队列，否则关中断太久会丢中断。
2. 设备独立性软件与驱动的分界：<strong>是否知道具体设备的寄存器/命令格式</strong>。知道的是驱动，不知道的是独立性软件。
3. <code>read</code> 返回时数据已经在用户缓冲区；若是异步 I/O，返回只表示"请求已提交"。
4. 逻辑块号 → 物理块号在块层/驱动层完成，用户看到的永远是逻辑块。</p>
<p><strong>⑥【跨章】<span>考法</span></strong>
与文件系统：这次穿越的后半段就是 5.10 的磁盘 I/O 计数；与网络：网卡收包路径对应"中断上半部 + NAPI 软中断 + socket 接收队列"。综合题给各层耗时要求分解并指出瓶颈，踩分点：分层列账、区分 CPU 时间与设备时间、说明缓存命中的巨大差异、给出顺序/随机读的倍数。</p>
<h3>6.2 设备分类与 I/O 端口编址</h3>
<p><strong>① 定义与直观解释</strong>
设备按信息交换单位分为块设备（磁盘、SSD，可寻址、可随机读写）与字符设备（键盘、串口、打印机，流式、不可寻址）；按传输速率分为低速（键盘 ~10 B/s）、中速（打印机 ~100 B/s–10 KB/s）、高速（磁盘、网卡，MB/s–GB/s）；按共享属性分为独占（打印机）、共享（磁盘，可交错访问）、虚拟（SPOOLing 把独占设备改造成逻辑共享）。</p>
<p><strong>② 编址方式与推导</strong></p>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>地址空间</th>
<th>指令</th>
<th>优点</th>
<th>缺点</th>
</tr>
</thead>
<tbody>
<tr>
<td>独立编址（I/O 端口）</td>
<td>I/O 端口与内存地址空间分离</td>
<td>专用 <code>in</code>/<code>out</code></td>
<td>不占内存地址空间，指令短、译码简单、程序清晰</td>
<td>只能用累加器、指令少、保护机制需额外设计</td>
</tr>
<tr>
<td>统一编址（内存映射 I/O，MMIO）</td>
<td>端口当作内存单元</td>
<td>普通访存指令</td>
<td>指令丰富、可对整个内存操作、灵活</td>
<td>占内存地址空间、Cache 需禁用该区间、访存指令比 in/out 慢</td>
</tr>
</tbody>
</table></div>
<p>端口数目推导：独立编址若端口地址 16 位 → 64 K 个端口；x86 用 DX 寄存器给端口地址（16 位）+ AL/AX/EAX 传数据。MMIO 把设备寄存器映射到物理地址高端（如 32 位系统把 3.75–4 GB 留给 PCI 设备），代价是这 256 MB <strong>不能用于内存</strong>——在 4 GB 地址空间时代这是明显浪费，也是 PAE/64 位被推动的原因之一。</p>
<p><strong>③ 端口访问代码</strong></p>
<pre class="code"><span>C</span><code><span>static</span> <span>inline</span> uint8_t inb(uint16_t port){
    uint8_t v; __asm__ <span>volatile</span>(<span>"inb %1,%0"</span> : <span>"=a"</span>(v) : <span>"d"</span>(port)); <span>return</span> v;
}
<span>static</span> <span>inline</span> <span>void</span> outb(uint16_t port, uint8_t v){
    __asm__ <span>volatile</span>(<span>"outb %0,%1"</span> : : <span>"a"</span>(v), <span>"d"</span>(port));
}
<span>/* MMIO：必须告知编译器/CPU 该地址不可缓存、不可合并、不可重排 */</span>
#define MMIO_BASE 0xFEE00000UL
<span>static</span> <span>inline</span> uint32_t mmio_read(<span>volatile</span> uint32_t *reg){ <span>return</span> *reg; }
<span>static</span> <span>inline</span> <span>void</span> mmio_write(<span>volatile</span> uint32_t *reg, uint32_t v){ *reg = v; }
<span>/* 设备寄存器典型布局 */</span>
<span>struct</span> ide_regs {
    uint8_t data;       <span>/* 数据寄存器：读/写扇区数据 */</span>
    uint8_t error;      <span>/* 错误状态 */</span>
    uint8_t sector_cnt; <span>/* 扇区计数 */</span>
    uint8_t lba_low, lba_mid, lba_high, dev_head;
    uint8_t status;     <span>/* BSY/DRDY/DRQ/ERR */</span>
    uint8_t command;    <span>/* 命令寄存器：写入即启动 */</span>
};
#define STATUS_BSY 0x80
#define STATUS_DRQ 0x08
<span>void</span> ide_read_sector(uint32_t lba, <span>void</span> *buf){
    <span>while</span> (inb(0x1F7) &amp; STATUS_BSY) ;                 <span>/* 等控制器空闲（程序查询方式） */</span>
    outb(0x1F6, 0xE0 | ((lba &gt;&gt; <span>24</span>) &amp; 0x0F));
    outb(0x1F2, <span>1</span>);                                   <span>/* 扇区数 */</span>
    outb(0x1F3, lba &amp; 0xFF); outb(0x1F4, lba &gt;&gt; <span>8</span>); outb(0x1F5, lba &gt;&gt; <span>16</span>);
    outb(0x1F7, 0x20);                                <span>/* 读命令 */</span>
    <span>while</span> (!(inb(0x1F7) &amp; STATUS_DRQ)) ;              <span>/* 等待数据就绪 */</span>
    insl(0x1F0, buf, <span>128</span>);                            <span>/* 512 B = 128 个双字 */</span>
}</code></pre>
<p><strong>④ 手算例题：端口与地址账</strong></p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>独立编址端口数（16 位端口地址）</td>
<td>$2^{16}$</td>
<td>65536 个端口</td>
</tr>
<tr>
<td>x86 实际使用</td>
<td>0x000–0x3FF</td>
<td>1024 个端口（10 位）</td>
</tr>
<tr>
<td>MMIO 占用（32 位系统留 512 MB 给设备）</td>
<td>4 GB − 3.5 GB</td>
<td>可用内存上限降为 3.5 GB</td>
</tr>
<tr>
<td>MMIO 区域必须关闭 Cache</td>
<td>否则读到陈旧值；写被合并</td>
<td>需 PTE 的 PCD 位 = 1（见 4.4）</td>
</tr>
</tbody>
</table></div>
<p>设备速率与 I/O 方式选择表：</p>
<div><table>
<thead>
<tr>
<th>设备</th>
<th>速率</th>
<th>每次传输量</th>
<th>若用中断方式：中断频率</th>
<th>适用方式</th>
</tr>
</thead>
<tbody>
<tr>
<td>键盘</td>
<td>10 B/s</td>
<td>1 B</td>
<td>10 次/s</td>
<td>中断（完全可接受）</td>
</tr>
<tr>
<td>打印机</td>
<td>100 B/s</td>
<td>1 B</td>
<td>100 次/s</td>
<td>中断 / SPOOLing</td>
</tr>
<tr>
<td>千兆网卡</td>
<td>125 MB/s</td>
<td>64 B 包</td>
<td><strong>195 万次/s</strong></td>
<td>DMA + 中断合并</td>
</tr>
<tr>
<td>SATA SSD</td>
<td>500 MB/s</td>
<td>4 KB</td>
<td>12.2 万次/s</td>
<td>DMA</td>
</tr>
<tr>
<td>NVMe</td>
<td>3.5 GB/s</td>
<td>4 KB</td>
<td>85 万次/s</td>
<td>DMA + 多队列 + 轮询</td>
</tr>
</tbody>
</table></div>
<p>中断频率推导：$f=\dfrac{\text{速率}}{\text{每次字节数}}$。设每次中断处理 5 μs，则千兆网卡用小包时 CPU 占用 $=1.95\times10^6\times5\mu s=9.75$ s/s = <strong>975%</strong>（单核饱和 10 倍）——<strong>这说明高速设备必须用 DMA + 批量中断合并/轮询（NAPI）</strong>，纯中断方式在高速设备上必然压垮 CPU。</p>
<p><strong>⑤<span>易错</span></strong>
1. 统一编址不是"端口编址方式更好"，它牺牲内存地址空间与 Cache 可用性。
2. MMIO 必须用 <code>volatile</code>（或读写屏障），否则编译器会把"重复读状态寄存器"优化成一次。
3. 块设备与字符设备的区别在<strong>是否可寻址/是否以块为传输单位</strong>，不是"速度快慢"；磁盘是块设备，磁带常被当字符设备。
4. 独占设备不是"不能共享"，而是"交错使用会导致结果错乱"（打印机交错打印两份文件会混在一起）。</p>
<p><strong>⑥<span>考法</span></strong>
给设备与参数问应选哪种 I/O 方式并算中断频率/CPU 占用；比较两种编址。踩分点：算出中断频率、乘单次处理时间得 CPU 占用、指出超过 100% 即不可行、给出 DMA 或中断合并方案。</p>
<h3>6.3 设备驱动程序与设备独立性软件</h3>
<p><strong>① 定义与直观解释</strong>
驱动程序是"上层统一请求 ↔ 设备专用命令"的翻译器，运行在内核态，向上提供统一接口，向下操作控制器寄存器。设备独立性软件则负责与设备无关的公共工作：命名、保护、缓冲、分配、差错、逻辑块映射。</p>
<p><strong>② 职责清单与"为何驱动必须可重入/不可睡眠的边界"</strong></p>
<p>驱动需要处理：初始化、电源管理、请求排队与合并、超时与重试、错误上报、与中断处理程序的配合（上半部/下半部）。</p>
<ul>
<li>中断上下文<strong>不能睡眠</strong>（没有可切走的进程上下文，也不能被调度），故上半部只能做最少工作。</li>
<li>进程上下文（如 <code>read</code> 调用驱动）可以睡眠，因此可以阻塞等待 DMA 完成。</li>
<li>驱动若被多个进程同时调用，必须是<strong>可重入</strong>的（用锁保护共享状态）。</li>
</ul>
<p><strong>③ 驱动框架代码</strong></p>
<pre class="code"><span>C</span><code><span>struct</span> file_operations blk_fops = {
    .open    = blk_open,
    .read    = blk_read,      <span>/* 进程上下文，可睡眠 */</span>
    .write   = blk_write,
    .unlocked_ioctl = blk_ioctl,
    .mmap    = blk_mmap,
};
<span>static</span> ssize_t blk_read(<span>struct</span> file *f, <span>char</span> __user *buf, <span>size_t</span> n, loff_t *off){
    <span>struct</span> request rq = { .lba = *off / <span>512</span>, .nr = n / <span>512</span>, .buf = buf, .done = <span>0</span> };
    spin_lock(&amp;dev-&gt;lock);
    list_add_tail(&amp;rq.list, &amp;dev-&gt;queue);        <span>/* 插入请求队列 */</span>
    <span>if</span> (!dev-&gt;busy) start_next_request(dev);     <span>/* 空闲则立即启动 */</span>
    spin_unlock(&amp;dev-&gt;lock);
    wait_event(rq.wait, rq.done);                <span>/* 睡眠，让出 CPU */</span>
    <span>return</span> rq.residual ? -EIO : n;
}
<span>/* 中断上半部：只做必须立刻做的事 */</span>
irqreturn_t blk_irq(<span>int</span> irq, <span>void</span> *dev_id){
    <span>struct</span> device *d = dev_id;
    uint32_t st = mmio_read(&amp;d-&gt;regs-&gt;status);
    <span>if</span> (!(st &amp; IRQ_PENDING)) <span>return</span> IRQ_NONE;
    mmio_write(&amp;d-&gt;regs-&gt;status, st);            <span>/* 清中断源 */</span>
    <span>if</span> (st &amp; ERR) { d-&gt;last_err = st; }
    irq_work_queue(&amp;d-&gt;bh_work);                 <span>/* 交给下半部 */</span>
    <span>return</span> IRQ_HANDLED;
}
<span>/* 下半部：耗时处理，可被调度/可睡眠 */</span>
<span>void</span> blk_bh(<span>struct</span> work_struct *w){
    <span>struct</span> device *d = container_of(w, <span>struct</span> device, bh_work);
    <span>struct</span> request *rq = list_first_entry(&amp;d-&gt;queue, <span>struct</span> request, list);
    rq-&gt;done = <span>1</span>; wake_up(&amp;rq-&gt;wait);
    start_next_request(d);                       <span>/* 启动队列中的下一个 */</span>
}
<span>/* 设备独立性软件：逻辑设备名 → 驱动 */</span>
<span>struct</span> file *lookup_dev(<span>const</span> <span>char</span> *name){
    <span>int</span> major = devname2major(name);             <span>/* 查逻辑设备表 LUT */</span>
    <span>return</span> devtab[major].fops;
}</code></pre>
<p><strong>④ 手算例题：请求队列与合并</strong></p>
<p>请求队列（LBA, 块数）：(100,8)、(50,4)、(108,4)、(200,16)、(60,8)。</p>
<div><table>
<thead>
<tr>
<th>处理顺序</th>
<th>合并后请求</th>
<th>寻道距离（当前头在 0）</th>
</tr>
</thead>
<tbody>
<tr>
<td>合并相邻：(100,8)+(108,4) → (100,12)</td>
<td>队列变为 (100,12),(50,4),(200,16),(60,8)</td>
<td>—</td>
</tr>
<tr>
<td>再合并 (50,4)+(60,8)？不相邻（中间有 54–59 空洞）→ 不合并</td>
<td>—</td>
<td>—</td>
</tr>
<tr>
<td>FCFS 执行</td>
<td>100 → 50 → 200 → 60</td>
<td>100+50+150+140 = <strong>440 道</strong></td>
</tr>
<tr>
<td>电梯（SSTF 式重排）：50 → 60 → 100 → 200</td>
<td>—</td>
<td>50+10+40+100 = <strong>200 道（省 55%）</strong></td>
</tr>
</tbody>
</table></div>
<p>合并收益推导：每次请求有固定开销（命令下发 + 中断 ≈ 5 μs + 12 ms 寻道）。合并 3 个相邻请求 → 3 次 I/O 变 1 次，省 2×(8+4.17+0.04)≈24.4 ms。<strong>这解释了块层为什么做 request 合并与排序（电梯算法从驱动上移到通用块层）。</strong></p>
<p><strong>⑤<span>易错</span></strong>
1. 设备独立性软件<strong>不接触</strong>设备寄存器；一旦代码里出现 <code>inb/outb</code> 或 MMIO 读写，就属于驱动层。
2. 中断上下文不能睡眠、不能调用 <code>kmalloc(GFP_KERNEL)</code>、不能拷贝用户数据；这些是驱动最常见的 bug 来源。
3. 逻辑设备表（LUT）实现"设备独立性"：应用程序用逻辑名，<code>open</code> 时映射到物理设备与驱动。
4. 驱动程序并非都在内核态：有些（如部分 USB/文件系统驱动、FUSE、微内核中的驱动）运行在用户态。</p>
<p><strong>⑥<span>考法</span></strong>
给一段代码问属于哪一层；问"为何中断处理程序不能做全部工作"；给请求序列算合并/排序收益。踩分点：分层判据（是否知寄存器）、中断上下文限制、量化合并节省的时间。</p>
<h3>6.4 程序查询、中断、DMA、通道四种方式的 CPU 占用与传输率（6 道计算）</h3>
<p><strong>① 四方式原理与 CPU 参与点</strong></p>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>数据通路</th>
<th>CPU 参与</th>
<th>并行性</th>
<th>适用</th>
</tr>
</thead>
<tbody>
<tr>
<td>程序查询（轮询）</td>
<td>设备 ↔ CPU 寄存器 ↔ 内存</td>
<td>全程参与，忙等</td>
<td>CPU 与设备串行</td>
<td>简单系统、极短等待</td>
</tr>
<tr>
<td>中断驱动</td>
<td>同上</td>
<td>每传输单位中断一次</td>
<td>CPU 与设备并行（传输时 CPU 可干别的）</td>
<td>低速字符设备</td>
</tr>
<tr>
<td>DMA</td>
<td>设备 ↔ 内存（控制器直接访存）</td>
<td>仅在<strong>开始与结束</strong>介入</td>
<td>高并行</td>
<td>块设备、高速设备</td>
</tr>
<tr>
<td>通道</td>
<td>设备 ↔ 内存，由通道程序控制</td>
<td>仅在通道程序启动/结束介入</td>
<td>最高，一个通道管多台设备</td>
<td>大型机、多设备</td>
</tr>
</tbody>
</table></div>
<p><strong>② 通用公式</strong></p>
<p>程序查询：设传输 1 个字需轮询 $k$ 次，每次查询耗时 $t_p$，设备数据准备时间 $T_d$。</p>
$$
\text{CPU 占用率}=\frac{k\cdot t_p}{T_d}\quad(\text{若轮询密集则趋近 100\%})
$$
<p>中断：设每次中断处理开销 $t_i$（含现场保存/恢复与调度），每秒中断 $f$ 次，数据传输率 $R$，每次中断传 $b$ 字节：</p>
$$
f=\frac{R}{b},\qquad U_{CPU}=f\cdot t_i=\frac{R\cdot t_i}{b}
$$
<p>DMA：设 DMA 传一块 $B$ 字节，预处理 + 后处理开销 $t_{dma}$，块传输时间 $T_B=B/R$：</p>
$$
U_{CPU}=\frac{t_{dma}}{T_B}=\frac{t_{dma}\cdot R}{B}
$$
<p>周期窃取（cycle stealing）：DMA 每传一个字窃取一个总线周期 $t_c$，若主存周期 $t_m$，设备传一个字用时 $T_w$，则</p>
$$
\text{CPU 访存受阻比例}=\frac{t_c}{T_w}
$$
<p>通道：设通道程序执行时间 $T_{ch}$，期间 CPU 完全不参与；$n$ 台设备共用一个通道时，通道吞吐 $=\sum R_i$，瓶颈在通道带宽。</p>
<p><strong>③ 六道完整计算</strong></p>
<p><strong>题 1（程序查询）</strong>：某设备每秒传输 100 B，CPU 查询一次需 2 μs，每传 1 B 需查询 1000 次（忙等直到就绪）。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>传 1 B 的轮询时间</td>
<td>1000×2 μs</td>
<td>2 ms</td>
</tr>
<tr>
<td>但数据 1 B 到达间隔</td>
<td>1/100 B/s</td>
<td>10 ms</td>
</tr>
<tr>
<td>CPU 占用率</td>
<td>2 ms/10 ms</td>
<td><strong>20%</strong></td>
</tr>
</tbody>
</table></div>
<p>若设备升到 1000 B/s（间隔 1 ms）而轮询开销不变 → 2 ms &gt; 1 ms → <strong>CPU 占用 100% 且丢数据</strong>（来不及取走前一字节）。这就是轮询方式无法用于高速设备的定量证明。</p>
<p><strong>题 2（中断，低速）</strong>：键盘，每秒 10 个字符，每字符中断处理 20 μs。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>中断频率</td>
<td>10 次/s</td>
<td>10 Hz</td>
</tr>
<tr>
<td>CPU 占用</td>
<td>10×20 μs</td>
<td><strong>0.02%</strong></td>
</tr>
<tr>
<td>若改为轮询（每秒查 1000 次，每次 2 μs）</td>
<td>1000×2 μs</td>
<td>0.2%（但延迟最高 1 ms）</td>
</tr>
</tbody>
</table></div>
<p><strong>题 3（中断，高速——不可行）</strong>：磁盘 4 KB/次中断，传输率 100 MB/s。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>中断频率</td>
<td>100 MB/s ÷ 4 KB</td>
<td>25600 次/s</td>
</tr>
<tr>
<td>CPU 占用（20 μs/次）</td>
<td>25600×20 μs</td>
<td><strong>51.2%</strong></td>
</tr>
<tr>
<td>若块长升到 64 KB</td>
<td>1600 次/s</td>
<td>3.2%（省 16 倍）</td>
</tr>
<tr>
<td>若用 DMA（每块前后开销 5 μs，块 4 KB）</td>
<td>25600×5 μs</td>
<td><strong>12.8%</strong></td>
</tr>
</tbody>
</table></div>
<p>结论：<strong>增大每次中断的数据量（块长/聚合）与改用 DMA 是两个正交的优化手段</strong>，前者降频率、后者降单次开销。</p>
<p><strong>题 4（DMA vs 中断，网卡）</strong>：千兆网卡 125 MB/s，包长 64 B。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>中断方式</th>
<th>DMA（每 64 个包中断一次）</th>
</tr>
</thead>
<tbody>
<tr>
<td>中断频率</td>
<td>125M/64 ≈ 195 万次/s</td>
<td>195 万/64 ≈ 3.05 万次/s</td>
</tr>
<tr>
<td>单次开销</td>
<td>20 μs</td>
<td>20 μs + DMA 设置 2 μs</td>
</tr>
<tr>
<td>CPU 占用</td>
<td>195万×20 μs = <strong>3900%（不可行）</strong></td>
<td>3.05万×22 μs = <strong>67.1%</strong></td>
</tr>
<tr>
<td>再叠加中断合并（64 包→1 中断）与 NAPI 轮询</td>
<td>—</td>
<td>降到约 5–10%</td>
</tr>
</tbody>
</table></div>
<p><strong>题 5（周期窃取）</strong>：DMA 传一个字窃取 1 个主存周期 $t_c=0.5$ μs，设备每 4 μs 送一个字。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>CPU 可用带宽比例</td>
<td>$(4-0.5)/4$</td>
<td><strong>87.5%</strong></td>
</tr>
<tr>
<td>若设备提速到每 1 μs 一个字</td>
<td>$(1-0.5)/1$</td>
<td>50%</td>
</tr>
<tr>
<td>若设备每 0.4 μs 一字（快于主存周期）</td>
<td>0.5/0.4 &gt; 1</td>
<td><strong>DMA 成为瓶颈</strong>，需突发模式（burst）连续占用总线</td>
</tr>
</tbody>
</table></div>
<p>突发模式：一次占用总线传完一块（如 16 字 = 8 μs），CPU 停顿 8 μs 但总线仲裁开销只付一次；相比周期窃取，突发模式下 CPU 最长停顿更长（8 μs vs 0.5 μs），但总吞吐更高——<strong>实时系统倾向周期窃取（延迟有界），吞吐型系统倾向突发</strong>。</p>
<p><strong>题 6（通道）</strong>：字节多路通道接 4 台终端（各 100 B/s）、1 台打印机（1000 B/s），通道带宽 5000 B/s；另有一个数组多路通道接 2 台磁盘（各 2 MB/s），带宽 10 MB/s。</p>
<div><table>
<thead>
<tr>
<th>通道</th>
<th>设备总需求</th>
<th>带宽</th>
<th>是否瓶颈</th>
</tr>
</thead>
<tbody>
<tr>
<td>字节多路</td>
<td>4×100 + 1000 = 1400 B/s</td>
<td>5000 B/s</td>
<td>否，利用率 28%</td>
</tr>
<tr>
<td>数组多路</td>
<td>2×2 MB/s = 4 MB/s</td>
<td>10 MB/s</td>
<td>否，利用率 40%</td>
</tr>
<tr>
<td>若再加 4 台磁盘</td>
<td>12 MB/s</td>
<td>10 MB/s</td>
<td><strong>是</strong>，需第二个通道或降速</td>
</tr>
</tbody>
</table></div>
<p>通道程序优化：把"通道程序"放在内存由通道取指执行，CPU 只发一条 <code>STARTIO</code>；同样管理 10 台设备，CPU 参与次数从"每台每次传输"降到"每台一批"——<strong>CPU 介入次数比 = 批大小</strong>。</p>
<p><strong>④ 四方式 CPU 占用汇总（同一场景：100 MB/s 设备，4 KB 块，查询 2 μs/次，中断 20 μs/次，DMA 前后开销 5 μs/块）</strong></p>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>CPU 占用</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>程序查询</td>
<td>&gt;100%（不可能实现）</td>
<td>每字节需多次查询</td>
</tr>
<tr>
<td>中断（每字节）</td>
<td>100M×20 μs = 2000%</td>
<td>不可行</td>
</tr>
<tr>
<td>中断（每 4 KB）</td>
<td>25600×20 μs = 51.2%</td>
<td>偏高</td>
</tr>
<tr>
<td>DMA（每 4 KB）</td>
<td>25600×5 μs = 12.8%</td>
<td>可接受</td>
</tr>
<tr>
<td>DMA（每 64 KB）</td>
<td>1600×5 μs = 0.8%</td>
<td>优</td>
</tr>
<tr>
<td>通道</td>
<td>≈0（仅批启动）</td>
<td>最优，需硬件成本</td>
</tr>
</tbody>
</table></div>
<p><strong>⑤<span>易错</span></strong>
1. DMA 不是"完全不要 CPU"：开始前要设置（内存地址、计数、方向），结束后要中断通知；CPU 只在块级介入。
2. "DMA 传送期间 CPU 不能访存"只在周期窃取/突发占用总线的瞬间成立；现代 CPU 有自己的 Cache，可在 DMA 期间继续执行（但可能竞争内存带宽）。
3. 通道与 DMA 的区别：通道能<strong>执行通道程序</strong>（有自己的指令，能做条件判断、管理多台设备），DMA 控制器只能做单一块的搬运。
4. 计算 CPU 占用时分子是"CPU 花的时间"，分母是"总时间"；不要把设备传输时间当分子。</p>
<p><strong>⑥<span>考法</span></strong>
给设备速率、块长、各开销求四种方式的 CPU 占用并判断可行性；问"为何高速设备必须 DMA"。踩分点：写清 $f=R/b$、$U=f\cdot t$、DMA 用块而非字节、指出 &gt;100% 意味着不可行、给出改进手段（增大块长/聚合中断/DMA/通道）。</p>
<h3>6.5 中断处理全流程、屏蔽字与处理顺序（2 道完整推演）</h3>
<p><strong>① 定义与直观解释</strong>
中断处理的完整流程与 1.3 一致，本节点聚焦<strong>多重中断</strong>：响应优先级（硬件排队判优）决定"谁先被响应"，处理优先级（由屏蔽字决定）决定"处理中谁能打断我"。两者可以<strong>故意设置成不一致</strong>以改变实际处理顺序。</p>
<p><strong>② 屏蔽字机制推导</strong></p>
<p>设中断源 L1（最高）…L4（最低），屏蔽字按位表示（1 = 屏蔽该源）。处理某中断时，硬件把屏蔽寄存器置为该源对应的屏蔽字，于是：</p>
<ul>
<li>若屏蔽字把<strong>比自己优先级高</strong>的源也屏蔽 → 该源实际不可嵌套 → 其"处理优先级"被抬高；</li>
<li>若屏蔽字<strong>不屏蔽</strong>更高优先级的源 → 允许嵌套。</li>
</ul>
<p>因此可以通过<strong>改变屏蔽字</strong>让"响应优先级低"的源先被处理完——这是本考点的核心操纵手段。</p>
<p>响应优先级由硬件排队器固定；处理优先级 = 实际生效的嵌套关系，由屏蔽字决定。</p>
<p><strong>③ 完整流程代码</strong></p>
<pre class="code"><span>C</span><code><span>struct</span> irq_desc {
    <span>void</span> (*handler)(<span>void</span>);
    uint16_t mask;          <span>/* 处理该中断时应设置的屏蔽字 */</span>
    <span>int</span> resp_prio;          <span>/* 响应优先级（硬件固定） */</span>
};
<span>struct</span> irq_desc idt_img[<span>4</span>] = {
    [<span>1</span>] = { .handler = h1, .mask = 0b1111, .resp_prio = <span>1</span> },  <span>/* 掉电：屏蔽全部 */</span>
    [<span>2</span>] = { .handler = h2, .mask = 0b0111, .resp_prio = <span>2</span> },  <span>/* 磁盘：只放行 L1 */</span>
    [<span>3</span>] = { .handler = h3, .mask = 0b0011, .resp_prio = <span>3</span> },  <span>/* 时钟：放行 L1,L2 */</span>
    [<span>4</span>] = { .handler = h4, .mask = 0b0000, .resp_prio = <span>4</span> },  <span>/* 键盘：放行全部 */</span>
};
uint16_t intr_mask = <span>0</span>;     <span>/* 当前屏蔽寄存器 */</span>
<span>int</span> intr_stack[<span>8</span>], sp = <span>0</span>;
<span>void</span> interrupt_entry(<span>int</span> irq){
    save_context();                              <span>/* ① 硬件保存 PC/PSW */</span>
    <span>int</span> saved_mask = intr_mask;                  <span>/* ② 保存旧屏蔽字 */</span>
    intr_mask = idt_img[irq].mask;               <span>/* ③ 置新屏蔽字（决定谁能嵌套） */</span>
    sti();                                       <span>/* ④ 开中断，允许嵌套 */</span>
    idt_img[irq].handler();                      <span>/* ⑤ 执行 ISR */</span>
    cli();                                       <span>/* ⑥ 关中断，保证恢复原子 */</span>
    intr_mask = saved_mask;                      <span>/* ⑦ 恢复屏蔽字 */</span>
    restore_context();                           <span>/* ⑧ iret 返回 */</span>
}</code></pre>
<p><strong>④ 两道完整推演表</strong></p>
<p><strong>推演 1（标准嵌套）</strong>：屏蔽字如上表（L1 屏蔽全部，L2 放行 L1，L3 放行 L1/L2，L4 放行全部）。请求到达时刻：L4 在 t=0，L3 在 t=1，L2 在 t=2，L1 在 t=3；各 ISR 时长：L1 2 单位、L2 3 单位、L3 3 单位、L4 4 单位（总服务时间按 ISR 自身计）。</p>
<div><table>
<thead>
<tr>
<th>时段</th>
<th>运行</th>
<th>当前屏蔽字</th>
<th>到达并被响应的中断</th>
<th>被屏蔽而排队的</th>
</tr>
</thead>
<tbody>
<tr>
<td>0–1</td>
<td>L4</td>
<td>0000</td>
<td>L4 响应</td>
<td>—</td>
</tr>
<tr>
<td>1–2</td>
<td>L3</td>
<td>0011</td>
<td>L3 到达，未被屏蔽（L3 高于 L4）→ 嵌套</td>
<td>—</td>
</tr>
<tr>
<td>2–3</td>
<td>L2</td>
<td>0111</td>
<td>L2 到达，未被 L3 屏蔽 → 嵌套</td>
<td>—</td>
</tr>
<tr>
<td>3–5</td>
<td>L1</td>
<td>1111</td>
<td>L1 到达，未被 L2 屏蔽 → 嵌套</td>
<td>—</td>
</tr>
<tr>
<td>5–7</td>
<td>L2 续</td>
<td>0111</td>
<td>L1 结束返回</td>
<td>—</td>
</tr>
<tr>
<td>7–8</td>
<td>L3 续</td>
<td>0011</td>
<td>L2 结束返回</td>
<td>—</td>
</tr>
<tr>
<td>8–11</td>
<td>L4 续</td>
<td>0000</td>
<td>L3 结束返回</td>
<td>—</td>
</tr>
<tr>
<td>11–</td>
<td>主程序</td>
<td>—</td>
<td>L4 结束</td>
<td>—</td>
</tr>
</tbody>
</table></div>
<p>时间轴：<code>|主|L4(0-1)|L3(1-2)|L2(2-3)|L1(3-5)|L2(5-7)|L3(7-8)|L4(8-11)|主</code></p>
<p><strong>处理完成顺序</strong>：L1(t=5) → L2(t=7) → L3(t=8) → L4(t=11)。本例处理顺序与响应优先级一致（因为高层都放行了更高层）。</p>
<p><strong>推演 2（用屏蔽字改变处理顺序）</strong>：把 L2 的屏蔽字改成 <code>1111</code>（处理磁盘时屏蔽一切），其余不变。同样到达时刻。</p>
<div><table>
<thead>
<tr>
<th>时段</th>
<th>运行</th>
<th>屏蔽字</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>0–1</td>
<td>L4</td>
<td>0000</td>
<td>—</td>
</tr>
<tr>
<td>1–2</td>
<td>L3</td>
<td>0011</td>
<td>L3 嵌套</td>
</tr>
<tr>
<td>2–5</td>
<td>L2</td>
<td><strong>1111</strong></td>
<td>L2 嵌套，并<strong>屏蔽 L1</strong></td>
</tr>
<tr>
<td>5–7</td>
<td>L1</td>
<td>1111</td>
<td>L2 结束后 L1 才被响应（L1 在 t=3 到达但被屏蔽，排队）</td>
</tr>
<tr>
<td>7–8</td>
<td>L3 续</td>
<td>0011</td>
<td>—</td>
</tr>
<tr>
<td>8–11</td>
<td>L4 续</td>
<td>0000</td>
<td>—</td>
</tr>
</tbody>
</table></div>
<p>时间轴：<code>|L4(0-1)|L3(1-2)|L2(2-5)|L1(5-7)|L3(7-8)|L4(8-11)|</code></p>
<p><strong>处理完成顺序</strong>：L2(t=5) → L1(t=7) → L3(t=8) → L4(t=11)。<strong>响应优先级仍是 L1&gt;L2，但实际处理完成顺序变成 L2 先于 L1</strong>——屏蔽字改变了处理优先级。</p>
<p>代价分析：L1 是掉电（最高响应优先级），却被延迟了 2 个时间单位，这可能造成数据丢失。<strong>结论：屏蔽字是把"实时性"在中断源之间重新分配的工具，用错了会危及最紧急的源。</strong></p>
<p>若进一步把 L3 的屏蔽字设为 <code>0111</code>（处理时钟时只允许 L1）：则 t=1 时 L3 嵌套后，t=2 的 L2 被屏蔽，要等 L3 结束…完整的嵌套深度上限 = 未被屏蔽的更高优先级源个数，本例最多 3 层。</p>
<p><strong>⑤<span>易错</span></strong>
1. "响应优先级高的一定先处理完"错：处理顺序由屏蔽字决定，可以与响应顺序不同。
2. 屏蔽字中 1 的含义是"屏蔽"，别与"允许位"混淆；不同教材可能用相反编码，答题先声明口径。
3. 恢复屏蔽字必须在关中断状态下完成（<code>cli</code> 与 <code>iret</code> 之间），否则恢复过程中新中断会覆盖，出现优先级错乱。
4. 中断返回顺序一定与嵌套顺序<strong>相反</strong>（后响应的先返回），这是栈的性质。</p>
<p><strong>⑥<span>考法</span></strong>
给屏蔽字表与到达时刻，要求画中断嵌套时间轴并写出处理完成顺序；再问"如何使 L3 先于 L2 处理完"。踩分点：每时段写出运行者、当前屏蔽字、被屏蔽而排队的源；时间轴完整；完成顺序明确；说明屏蔽字修改的风险。</p>
<h3>6.6 多重中断嵌套与响应/处理优先级</h3>
<p><strong>① 定义与直观解释</strong>
响应优先级是"同时到达时硬件先选谁"，处理优先级是"正在处理时谁能打断我"。二者分离的设计意图：让系统管理员能按业务重要程度而非硬件连线决定实际服务的先后。</p>
<p><strong>② 关系推导</strong></p>
<p>设响应优先级序 $r_1&gt;r_2&gt;\dots&gt;r_n$，屏蔽字 $M_i$。定义处理优先级序 $p$：$i$ 的处理优先级高于 $j$ 当且仅当 $M_i$ 不屏蔽 $j$ 且 $r_j&gt;r_i$（或等价地，$j$ 能嵌套进 $i$）。</p>
<ul>
<li>若所有 $M_i$ 都只屏蔽同层与更低层（标准配置）→ 处理优先级 = 响应优先级；</li>
<li>若 $M_i$ 屏蔽某些更高层 → 那些更高层的处理优先级被降到 $i$ 之后。</li>
</ul>
<p>嵌套层数上限 $=1+$（$M_i$ 未屏蔽的更高响应优先级源数量）。</p>
<p><strong>③ 嵌套栈管理代码</strong></p>
<pre class="code"><span>C</span><code><span>struct</span> cpu_state {
    uint16_t mask_stack[<span>16</span>]; <span>int</span> msp;
    uint64_t pc_stack[<span>16</span>];   <span>int</span> psp;
};
<span>void</span> irq_nested_enter(<span>int</span> irq, <span>struct</span> cpu_state *c){
    c-&gt;mask_stack[c-&gt;msp++] = current_mask();       <span>/* 压旧屏蔽字 */</span>
    c-&gt;pc_stack[c-&gt;psp++]   = read_pc();
    set_mask(irq_desc[irq].mask);                    <span>/* 置新屏蔽字 */</span>
    enable_irq();
}
<span>void</span> irq_nested_leave(<span>struct</span> cpu_state *c){
    disable_irq();
    set_mask(c-&gt;mask_stack[--c-&gt;msp]);               <span>/* 弹出恢复：保证后进先出 */</span>
    iret_to(c-&gt;pc_stack[--c-&gt;psp]);
}</code></pre>
<p><strong>④ 手算例题：嵌套深度与最坏响应时间</strong></p>
<p>4 个中断源，屏蔽字表：</p>
<div><table>
<thead>
<tr>
<th>源</th>
<th>响应优先级</th>
<th>屏蔽字</th>
<th>能嵌套进它的更高层源</th>
<th>最大嵌套深度</th>
</tr>
</thead>
<tbody>
<tr>
<td>L1</td>
<td>1</td>
<td>1111</td>
<td>无</td>
<td>1</td>
</tr>
<tr>
<td>L2</td>
<td>2</td>
<td>0100（只屏蔽自己）</td>
<td>L1</td>
<td>2</td>
</tr>
<tr>
<td>L3</td>
<td>3</td>
<td>0110（屏蔽 L2、L3）</td>
<td>无（L1、L2 都被屏蔽）</td>
<td>1</td>
</tr>
<tr>
<td>L4</td>
<td>4</td>
<td>0000</td>
<td>L1、L2、L3</td>
<td>4</td>
</tr>
</tbody>
</table></div>
<p>ISR 时长：L1=2、L2=3、L3=4、L4=5（时间单位）。</p>
<p><strong>最坏响应时间</strong>（从请求到达到开始被服务的最长等待）：</p>
<div><table>
<thead>
<tr>
<th>源</th>
<th>最坏情况</th>
<th>等待时间</th>
</tr>
</thead>
<tbody>
<tr>
<td>L1</td>
<td>正在处理 L3（屏蔽 L1，剩 4）或 L2（剩 3）</td>
<td>取最大：<strong>4</strong>（L3 剩余）</td>
</tr>
<tr>
<td>L2</td>
<td>正在处理 L3（屏蔽 L2，剩 4）</td>
<td><strong>4</strong></td>
</tr>
<tr>
<td>L3</td>
<td>正在处理 L4，L4 屏蔽 L3? L4 屏蔽字 0000 → L3 可嵌套 → 0；但 L2 处理中（屏蔽 L3? L2 屏蔽字 0100 不屏蔽 L3）→ 0</td>
<td><strong>0</strong></td>
</tr>
<tr>
<td>L4</td>
<td>主程序关中断最长 1 单位</td>
<td>1</td>
</tr>
</tbody>
</table></div>
<p>改进设计：把 L3 的屏蔽字改为 <code>0000</code>（放行全部），则 L1 最坏等待从 4 降到 max(L2 剩 3, L4 剩 5 中 L1 可嵌套 → 0) = 3；但 L3 自己可能被 L1/L2 反复打断，完成时间变长。<strong>这是实时系统里"响应时间 vs 完成时间"的经典权衡。</strong></p>
<p><strong>⑤<span>易错</span></strong>
1. 嵌套深度受<strong>栈空间</strong>与屏蔽字双重限制，实现中必须有溢出保护。
2. 同一中断源在处理期间通常被屏蔽（防止自己重入），除非显式允许。
3. 屏蔽字只影响<strong>可屏蔽中断</strong>；NMI 与异常不受影响。
4. "响应优先级"是硬件排队器的属性，软件改不了；能改的只有屏蔽字。</p>
<p><strong>⑥<span>考法</span></strong>
给屏蔽字表求最大嵌套深度与各源最坏响应时间；问"如何调整使某源响应时间最短"。踩分点：逐源判断谁能嵌套、算出等待上界、指出调整屏蔽字的副作用。</p>
<h3>6.7 DMA 控制器结构与周期窃取</h3>
<p><strong>① 定义与直观解释</strong>
DMA 控制器（DMAC）是一台"简易处理器"：CPU 只给它四个参数（方向、内存起始地址、设备地址、传送字节数），之后由它接管总线完成整块搬运，结束时发一个中断。</p>
<p><strong>② 结构与工作阶段推导</strong></p>
<div><table>
<thead>
<tr>
<th>寄存器</th>
<th>作用</th>
</tr>
</thead>
<tbody>
<tr>
<td>命令/状态寄存器 CR</td>
<td>启动位、方向（读/写设备）、中断允许、模式（单字/块/突发）</td>
</tr>
<tr>
<td>内存地址寄存器 AR/MAR</td>
<td>当前内存地址，每传一字自动 ±1</td>
</tr>
<tr>
<td>数据寄存器 DR/BR</td>
<td>暂存从设备/内存来的一字</td>
</tr>
<tr>
<td>数据计数器 DC/WC</td>
<td>剩余字数，每传一字减 1，到 0 产生结束中断</td>
</tr>
</tbody>
</table></div>
<p>三个阶段：①<strong>预处理</strong>（CPU 写 CR/AR/DC，仅此介入）②<strong>数据传送</strong>（DMAC 每传一字申请总线，周期窃取或突发占用）③<strong>后处理</strong>（DC=0 → 发中断 → CPU 校验、唤醒进程）。</p>
<p>总线控制权转移时序：DMAC 发 <code>BUS_REQ</code> → CPU 在当前总线周期结束时发 <code>BUS_ACK</code> 并浮空总线 → DMAC 驱动地址/数据/控制线 → 传完释放 <code>BUS_REQ</code> → CPU 收回总线。</p>
<p><strong>③ 结构代码</strong></p>
<pre class="code"><span>C</span><code><span>struct</span> dma_controller {
    <span>volatile</span> uint32_t cr;      <span>/* 命令/状态 */</span>
    <span>volatile</span> uint32_t mar;     <span>/* 内存地址 */</span>
    <span>volatile</span> uint32_t dc;      <span>/* 剩余字数（16 位宽则一次最多 64 KB） */</span>
    <span>volatile</span> uint32_t dr;      <span>/* 数据暂存 */</span>
    <span>int</span> mode;                  <span>/* CYCLE_STEAL / BURST */</span>
};
#define DMA_START  0x01
#define DMA_READ   0x02   <span>/* 从设备读入内存 */</span>
#define DMA_IE     0x04
<span>void</span> dma_start(<span>struct</span> dma_controller *d, <span>void</span> *buf, <span>unsigned</span> n, <span>int</span> dir){
    cli();
    d-&gt;mar = (uint32_t)(uintptr_t)buf;
    d-&gt;dc  = n - <span>1</span>;                       <span>/* 注意：很多控制器是"计数到 0 再传一次" */</span>
    d-&gt;cr  = DMA_START | DMA_IE | (dir == FROM_DEV ? DMA_READ : <span>0</span>);
    sti();                                <span>/* CPU 立即返回，可去跑别的进程 */</span>
}
<span>/* 一个总线周期内的行为（硬件视角，用函数模拟） */</span>
<span>void</span> dma_one_cycle(<span>struct</span> dma_controller *d, <span>struct</span> bus *b){
    <span>if</span> (!bus_grant(b)) <span>return</span>;            <span>/* 未获总线权则等待 */</span>
    <span>if</span> (d-&gt;cr &amp; DMA_READ) { d-&gt;dr = dev_read(); mem_write(d-&gt;mar, d-&gt;dr); }
    <span>else</span>                  { d-&gt;dr = mem_read(d-&gt;mar); dev_write(d-&gt;dr); }
    d-&gt;mar += <span>4</span>; d-&gt;dc--;
    <span>if</span> (d-&gt;dc == (uint32_t)-<span>1</span>) { d-&gt;cr &amp;= ~DMA_START; raise_irq(DMA_IRQ); }
    bus_release(b);
}
irqreturn_t dma_done_irq(<span>int</span> irq, <span>void</span> *arg){
    <span>struct</span> dma_controller *d = arg;
    <span>if</span> (d-&gt;cr &amp; DMA_ERR) <span>return</span> handle_dma_error(d);
    wake_up(&amp;d-&gt;waitq);                   <span>/* 唤醒阻塞在 read 上的进程 */</span>
    <span>return</span> IRQ_HANDLED;
}</code></pre>
<p><strong>④ 手算例题：32 位宽 DC 的容量限制与传输时间</strong></p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>DC 16 位 → 一次最大传输</td>
<td>$2^{16}\times4$ B（设总线 32 位）</td>
<td>256 KB</td>
</tr>
<tr>
<td>DC 32 位 → 一次最大</td>
<td>$2^{32}\times4$ B</td>
<td>16 GB（实际受内存与设备限制）</td>
</tr>
<tr>
<td>传 1 MB，总线 32 位、主存周期 0.5 μs（周期窃取）</td>
<td>1M/4 = 262144 次窃取 × 0.5 μs</td>
<td>131 ms；CPU 受阻 131 ms 中的 100%?</td>
</tr>
</tbody>
</table></div>
<p>更精确：设备每 4 μs 产生一个 32 位字（=8 MB/s），则 1 MB 需 $262144\times4\mu s=1.05$ s，其中 CPU 被窃取 $262144\times0.5\mu s=131$ ms → <strong>CPU 可用比例 87.5%</strong>（与 6.4 题 5 一致）。</p>
<p>若改突发模式：一次申请总线传 16 字（64 B）→ 总线申请次数从 262144 降到 16384（省 16 倍），每次占用 $16\times0.5=8$ μs；CPU 最长停顿 8 μs，总受阻时间仍为 131 ms 但<strong>仲裁开销与总线翻转次数大幅下降</strong>。</p>
<div><table>
<thead>
<tr>
<th>模式</th>
<th>总线申请次数</th>
<th>CPU 单次最长停顿</th>
<th>总受阻时间</th>
<th>适合</th>
</tr>
</thead>
<tbody>
<tr>
<td>周期窃取</td>
<td>262144</td>
<td>0.5 μs</td>
<td>131 ms</td>
<td>实时（延迟有界）</td>
</tr>
<tr>
<td>突发（16 字）</td>
<td>16384</td>
<td>8 μs</td>
<td>131 ms + 更少仲裁</td>
<td>吞吐型</td>
</tr>
</tbody>
</table></div>
<p>再加"要求内存缓冲区物理连续"这一约束的推导：DMAC 用 MAR 线性递增，若缓冲跨物理页不连续则一次 DMA 会写到错误位置（或读到别的进程页）。设页 4 KB、缓冲 1 MB → 需 256 个<strong>物理连续</strong>页，长期运行后外部碎片使分配失败 → 故需要<strong>分散/聚集 DMA（scatter-gather）</strong>：描述符表给出多段 (地址,长度)，DMAC 自动切换。设描述符 16 B，1 MB 分成 256 段 → 表 4 KB。</p>
<p><strong>⑤<span>易错</span></strong>
1. DMA 与 CPU 并行的是<strong>数据传送</strong>阶段；预处理与后处理仍占用 CPU。
2. 周期窃取"窃取的是总线周期"，不是"窃取 CPU 时间片"；CPU 可能仍有 Cache 命中可执行。
3. DMAC 的计数寄存器常有"先减后判"或"减到 0 再传一次"的硬件差异，编程时 <code>dc = n-1</code> 还是 <code>n</code> 要看手册——考试按题意。
4. 高速缓存一致性：DMA 直接写内存而 CPU 可能持有该行的脏副本，需 cache flush/invalidate，否则读到陈旧数据（这是"DMA 与 Cache 一致性"考点）。</p>
<p><strong>⑥<span>考法</span></strong>
给 DMAC 参数与设备速率求 CPU 受阻比例、传输时间；比较周期窃取与突发；问"为何 DMA 缓冲区要物理连续/如何放宽"。踩分点：算字数、算窃取时间、算比例、说明 scatter-gather 与描述符表开销。</p>
<h3>6.8 四种缓冲方式的处理时间与并行性（4 道计算）</h3>
<p><strong>① 定义与直观解释</strong>
缓冲解决"速度不匹配 + 粒度不匹配 + 减少中断次数"。单缓冲、双缓冲、循环缓冲解决生产—消费的并行度；缓冲池则是可供多进程共享的通用缓冲集合。</p>
<p><strong>② 并行性与公式推导</strong></p>
<p>设：块设备读一块入缓冲区用时 $T$，用户进程处理一块用时 $C$，$M=\max(C,T)$。</p>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>处理 $n$ 块总时间</th>
<th>并行性</th>
</tr>
</thead>
<tbody>
<tr>
<td>无缓冲</td>
<td>$n(T+C)$</td>
<td>无</td>
</tr>
<tr>
<td>单缓冲</td>
<td>$T + n\times\max(C,T) +$ 若 $C&gt;T$ 则 $+(C-T)$？标准式：$\max(C,T)+ (n-1)\max(C,T)+C_{last}$，教材常用 $T+\max(C,T)\times(n-1)+\dots$</td>
<td>设备与 CPU 部分并行</td>
</tr>
<tr>
<td>双缓冲</td>
<td>$\max(T,C)\times n$</td>
<td>设备与 CPU 完全并行</td>
</tr>
<tr>
<td>循环缓冲（$k$ 个）</td>
<td>当 $C&lt;T$：设备连续跑，$nT$；当 $C&gt;T$：受 CPU 限制，$nC$</td>
<td>平滑突发</td>
</tr>
</tbody>
</table></div>
<p>单缓冲精确推导：第一块必须先读入（$T$），之后每块 "读下一块" 与 "处理当前块" 可并行，耗时 $\max(C,T)$；最后一块处理后结束。故</p>
$$
T_{single}=T+(n-1)\max(C,T)+C\quad\text{若 } C&lt;T \text{ 可化为 } nT+(C-T)? 
$$
<p>采用教材通用式（$C&lt;T$ 时）：$T_{single}=nT+C$ 的近似不对。最稳妥的标准结论是：</p>
$$
T_{single}=\max(C,T)+(n-1)\max(C,T)+\min(C,T)\ \text{的简化形式}\Rightarrow T_{single}=n\cdot\max(C,T)+\min(C,T)
$$
<p>（含义：瓶颈部件连续工作 $n$ 次，非瓶颈部件只多出第一次/最后一次的差值 $\lvert C-T\rvert$。校验：$n=1$ 时得 $\max+\min=C+T$ ✓。）</p>
<p>双缓冲：</p>
$$
T_{double}=n\cdot\max(C,T)
$$
<p>循环缓冲 $k$ 个、生产速率 $1/T$、消费速率 $1/C$：稳态受瓶颈限制，$T_{ring}\approx n\cdot\max(C,T)$；缓冲区数只需 $\ge \lceil T/C\rceil$（当 $C&lt;T$）即可让设备不停。</p>
<p>缓冲池（三种队列 + 四种工作状态）：</p>
<div><table>
<thead>
<tr>
<th>队列</th>
<th>内容</th>
</tr>
</thead>
<tbody>
<tr>
<td>空缓冲队列</td>
<td>尚未使用的缓冲</td>
</tr>
<tr>
<td>输入队列</td>
<td>已装满输入数据，待进程取</td>
</tr>
<tr>
<td>输出队列</td>
<td>已装满输出数据，待设备写</td>
</tr>
</tbody>
</table></div>
<div><table>
<thead>
<tr>
<th>工作缓冲</th>
<th>状态</th>
</tr>
</thead>
<tbody>
<tr>
<td>收容输入</td>
<td>从空队列取，装满输入数据后挂输入队列</td>
</tr>
<tr>
<td>提取输入</td>
<td>从输入队列取，供计算进程用，用完还空队列</td>
</tr>
<tr>
<td>收容输出</td>
<td>从空队列取，装计算结果后挂输出队列</td>
</tr>
<tr>
<td>提取输出</td>
<td>从输出队列取，交给输出设备，用完还空队列</td>
</tr>
</tbody>
</table></div>
<p><strong>③ 流程代码</strong></p>
<pre class="code"><span>C</span><code><span>struct</span> buf { <span>char</span> data[<span>4096</span>]; <span>struct</span> buf *next; <span>int</span> state; };
<span>struct</span> buf *emq, *inq, *outq;                 <span>/* 空/输入/输出队列 */</span>
<span>struct</span> lock qlock;

<span>struct</span> buf *get_buf(<span>struct</span> buf **q){          <span>/* 从指定队列取一块 */</span>
    acquire(&amp;qlock);
    <span>while</span> (*q == <span>NULL</span>) { sleep(q, &amp;qlock); }  <span>/* 无可用缓冲则睡 */</span>
    <span>struct</span> buf *b = *q; *q = b-&gt;next;
    release(&amp;qlock); <span>return</span> b;
}
<span>void</span> put_buf(<span>struct</span> buf **q, <span>struct</span> buf *b){   <span>/* 归还到队列尾 */</span>
    acquire(&amp;qlock);
    b-&gt;next = <span>NULL</span>;
    <span>if</span> (*q == <span>NULL</span>) *q = b; <span>else</span> { <span>struct</span> buf *t = *q; <span>while</span> (t-&gt;next) t = t-&gt;next; t-&gt;next = b; }
    wakeup(q);
    release(&amp;qlock);
}
<span>/* 收容输入：设备 → 缓冲 → 输入队列 */</span>
<span>void</span> gather_input(<span>int</span> dev){
    <span>struct</span> buf *b = get_buf(&amp;emq);
    read_device(dev, b-&gt;data, <span>4096</span>);           <span>/* 阻塞等待 DMA 完成 */</span>
    put_buf(&amp;inq, b);
}
<span>/* 提取输入：输入队列 → 计算进程 */</span>
<span>void</span> consume_input(<span>char</span> *dst){
    <span>struct</span> buf *b = get_buf(&amp;inq);
    <span>memcpy</span>(dst, b-&gt;data, <span>4096</span>);
    put_buf(&amp;emq, b);
}
<span>/* 双缓冲的交替使用 */</span>
<span>struct</span> buf db[<span>2</span>]; <span>int</span> cur = <span>0</span>;
<span>void</span> double_buffer_loop(<span>int</span> dev){
    device_start_read(dev, &amp;db[<span>0</span>]);            <span>/* 预读第一块 */</span>
    <span>for</span> (<span>int</span> i = <span>0</span>;; i++){
        <span>int</span> next = cur ^ <span>1</span>;
        device_start_read(dev, &amp;db[next]);     <span>/* 设备读下一块（与处理并行） */</span>
        wait_device(cur);  process(db[cur].data);
        cur = next;
    }
}</code></pre>
<p><strong>④ 四道完整计算</strong></p>
<p><strong>题 1（单缓冲）</strong>：$T=20$ ms（读一块），$C=10$ ms（处理一块），$n=10$ 块。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>瓶颈</td>
<td>$\max(20,10)=20=T$</td>
<td>设备慢</td>
</tr>
<tr>
<td>公式</td>
<td>$n\cdot\max+\min=10\times20+10$</td>
<td><strong>210 ms</strong></td>
</tr>
<tr>
<td>无缓冲对照</td>
<td>$n(T+C)=10\times30$</td>
<td>300 ms（提速 1.43 倍）</td>
</tr>
<tr>
<td>极限倍率</td>
<td>$\to(C+T)/\max(C,T)$</td>
<td>30/20 = 1.5 倍</td>
</tr>
</tbody>
</table></div>
<p><strong>题 2（单缓冲，CPU 慢）</strong>：$T=10$ ms，$C=25$ ms，$n=10$。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>公式</td>
<td>$10\times25+10$</td>
<td><strong>260 ms</strong></td>
</tr>
<tr>
<td>无缓冲</td>
<td>$10\times35=350$ ms</td>
<td>提速 1.35 倍</td>
</tr>
<tr>
<td>说明</td>
<td>CPU 是瓶颈，设备大部分时间在等缓冲腾空</td>
<td>—</td>
</tr>
</tbody>
</table></div>
<p><strong>题 3（双缓冲）</strong>：同上两组数据。</p>
<div><table>
<thead>
<tr>
<th>参数</th>
<th>双缓冲 $n\max(C,T)$</th>
<th>单缓冲</th>
<th>无缓冲</th>
<th>双缓冲提速</th>
</tr>
</thead>
<tbody>
<tr>
<td>$T=20,C=10,n=10$</td>
<td>$10\times20=$ <strong>200 ms</strong></td>
<td>210 ms</td>
<td>300 ms</td>
<td>1.5× vs 无缓冲</td>
</tr>
<tr>
<td>$T=10,C=25,n=10$</td>
<td>$10\times25=$ <strong>250 ms</strong></td>
<td>260 ms</td>
<td>350 ms</td>
<td>1.4×</td>
</tr>
<tr>
<td>$T=15,C=15,n=10$</td>
<td>150 ms</td>
<td>160 ms? 按公式 $10\times15+15=165$</td>
<td>300 ms</td>
<td><strong>2.0×</strong>（完全并行时最优）</td>
</tr>
</tbody>
</table></div>
<p><strong>极限分析</strong>：当 $C=T$ 时无缓冲 $2nT$、双缓冲 $nT$，恰好 <strong>2 倍</strong>——这是双缓冲的理论上限（不可能超过 2 倍，因为设备与 CPU 各占一半时间）。</p>
<p><strong>题 4（循环缓冲与缓冲池）</strong>：$T=20$ ms/块（输入），$C=5$ ms/块（处理），突发输入 100 块。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>所需最少缓冲数</td>
<td>$\lceil T/C\rceil=\lceil20/5\rceil=4$</td>
<td>4 个即可让设备不停</td>
</tr>
<tr>
<td>若只有 2 个缓冲</td>
<td>设备读完 2 块后须等 CPU 消费</td>
<td>有效速率降到 $1/C$ 受限：100×5 = 500 ms 而非 100×20 = 2000 ms？</td>
</tr>
</tbody>
</table></div>
<p>重算：设备快还是慢？$T=20$ ms 是设备耗时，$C=5$ ms 是处理耗时 → <strong>设备慢</strong>，瓶颈是设备，$nT=2000$ ms，缓冲数几乎不影响（1 个就够）。反过来 $T=5$、$C=20$（设备快、CPU 慢）：</p>
<div><table>
<thead>
<tr>
<th>缓冲数 k</th>
<th>设备能否连续</th>
<th>总时间</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>每块都要等 CPU</td>
<td>$nC=2000$ ms</td>
</tr>
<tr>
<td>4</td>
<td>需 $\lceil C/T\rceil=\lceil20/5\rceil=4$ 个 → 恰好够</td>
<td>仍是 $nC=2000$ ms（CPU 是瓶颈）</td>
</tr>
<tr>
<td>说明</td>
<td>缓冲只能吸收<strong>波动</strong>，不能突破瓶颈部件速率</td>
<td>—</td>
</tr>
</tbody>
</table></div>
<p>缓冲吸收波动的例子：若 $T$ 平均 5 ms 但有抖动（某块 50 ms），$C$ 稳定 20 ms，则 4 个缓冲可吸收最多 $4\times(20-5)=60$ ms 的累积提前量。<strong>结论：缓冲的作用是"解耦速率波动与粒度"，稳态吞吐由瓶颈决定。</strong></p>
<p><strong>中断次数推导</strong>：无缓冲按字节中断（1 KB 文件）→ 1024 次中断 ×20 μs = 20.5 ms；4 KB 缓冲 → 1? $\lceil1024/4096\rceil=1$ 次? 应为 $\lceil 1024/256\rceil$ 若缓冲 256 B → 4 次中断 = 80 μs，<strong>中断开销降 256 倍</strong>。这就是"缓冲减少中断次数"的量化含义。</p>
<p><strong>⑤<span>易错</span></strong>
1. 单缓冲公式 $n\max(C,T)+\min(C,T)$ 在 $n=1$ 时应退化为 $C+T$，可用于自检。
2. 双Buffer 的提速上限是 2 倍，不会更多；若算出超过 2 倍说明公式用错。
3. 缓冲只能平滑波动、减少中断、解决粒度不匹配，<strong>不能提高瓶颈部件的处理速率</strong>。
4. 缓冲池的四种工作方式要能说出"从哪个队列取、归还到哪个队列"。</p>
<p><strong>⑥<span>考法</span></strong>
给 $T,C,n$ 求无缓冲/单/双缓冲耗时并算提速；问"需要几个循环缓冲才能不让设备等待"（$\lceil T/C\rceil$ 或 $\lceil C/T\rceil$，取决于谁快）。踩分点：先判断瓶颈、写公式并代入、给出倍率与理论上限、说明缓冲的真实作用。</p>
<h3>6.9 SPOOLing 技术与打印机共享</h3>
<p><strong>① 定义与直观解释</strong>
SPOOLing（外部设备联机并行操作，假脱机）用磁盘上的输入井/输出井把一台<strong>独占设备</strong>改造成若干台<strong>逻辑共享设备</strong>：进程的输出先写进输出井（快），真正打印由输出进程慢慢做，用户"感觉"自己的打印立即完成。</p>
<p><strong>② 组成与推导</strong></p>
<div><table>
<thead>
<tr>
<th>组成</th>
<th>位置</th>
<th>作用</th>
</tr>
</thead>
<tbody>
<tr>
<td>输入井 / 输出井</td>
<td>磁盘</td>
<td>模拟脱机时的磁带/磁盘，暂存 I/O 数据</td>
</tr>
<tr>
<td>输入缓冲区 / 输出缓冲区</td>
<td>内存</td>
<td>缓解 CPU 与井之间的速度差</td>
</tr>
<tr>
<td>预输入进程</td>
<td>内存</td>
<td>把慢速输入设备数据预读进输入井</td>
</tr>
<tr>
<td>缓输出进程</td>
<td>内存</td>
<td>把输出井内容送到输出设备</td>
</tr>
<tr>
<td>井管理程序</td>
<td>内存</td>
<td>控制作业与井之间的数据交换、维护请求队列</td>
</tr>
</tbody>
</table></div>
<p>虚拟性推导：一台打印机 + 输出井 → 每个用户进程得到一个"虚拟打印机"（逻辑设备），系统把 $n$ 个用户的打印请求排成队列串行执行。用户感受到的"完成时间" = 写入输出井的时间（毫秒级），而非真实打印时间（分钟级）。</p>
<p><strong>③ 伪代码</strong></p>
<pre class="code"><span>C</span><code>#define SPOOL_DIR <span>"/var/spool/printer/"</span>
<span>struct</span> spool_req { <span>int</span> pid, jobid, size; <span>char</span> file[<span>64</span>]; };
<span>struct</span> queue out_queue;             <span>/* 输出请求队列（独占设备的请求排队） */</span>
sem_t req_slots = { <span>8</span>, {<span>0</span>} };       <span>/* 井容量：最多 8 个待打印作业 */</span>

<span>/* 用户侧：write 到虚拟设备 = 写入输出井 */</span>
<span>int</span> spool_write(<span>int</span> pid, <span>const</span> <span>char</span> *data, <span>int</span> size){
    sem_wait(&amp;req_slots);                     <span>/* 井满则阻塞（背压） */</span>
    <span>char</span> path[<span>128</span>]; <span>snprintf</span>(path, <span>sizeof</span> path, SPOOL_DIR <span>"job%d"</span>, next_jobid());
    <span>int</span> fd = open(path, O_CREAT | O_WRONLY, <span>0600</span>);
    write(fd, data, size); close(fd);
    <span>struct</span> spool_req r = { .pid = pid, .jobid = next_id(), .size = size };
    <span>strcpy</span>(r.file, path);
    enqueue(&amp;out_queue, r);                   <span>/* 登记请求，唤醒输出进程 */</span>
    wakeup(&amp;out_queue);
    <span>return</span> r.jobid;                           <span>/* 立即返回：用户觉得"打印完了" */</span>
}
<span>/* 缓输出进程：唯一真正持有打印机者 */</span>
<span>void</span> spooler_daemon(<span>void</span>){
    <span>for</span> (;;){
        <span>struct</span> spool_req r = dequeue(&amp;out_queue);   <span>/* 队列空则睡 */</span>
        <span>int</span> dev = open_printer();                    <span>/* 独占分配：只有一个进程拿得到 */</span>
        <span>int</span> fd = open(r.file, O_RDONLY);
        <span>char</span> buf[<span>4096</span>]; <span>int</span> n;
        <span>while</span> ((n = read(fd, buf, <span>sizeof</span> buf)) &gt; <span>0</span>) write(dev, buf, n);
        close(fd); close_printer(dev);
        unlink(r.file);                              <span>/* 打印完删除井文件 */</span>
        sem_post(&amp;req_slots);
    }
}</code></pre>
<p><strong>④ 手算例题：排队与时间账</strong></p>
<p>打印机 10 页/分钟（6 s/页），输出井在磁盘（写 1 MB ≈ 12 ms），三个用户各提交 20 页文档（每页 40 KB → 20 页 = 800 KB）。</p>
<div><table>
<thead>
<tr>
<th>用户</th>
<th>提交时刻</th>
<th>写入输出井耗时</th>
<th>用户感知"完成"时刻</th>
<th>实际打印时段</th>
<th>实际完成</th>
</tr>
</thead>
<tbody>
<tr>
<td>A</td>
<td>t=0</td>
<td>12 ms</td>
<td>t=0.012 s</td>
<td>0 – 120 s</td>
<td>120 s</td>
</tr>
<tr>
<td>B</td>
<td>t=1 s</td>
<td>12 ms</td>
<td>t=1.012 s</td>
<td>120 – 240 s</td>
<td>240 s</td>
</tr>
<tr>
<td>C</td>
<td>t=2 s</td>
<td>12 ms</td>
<td>t=2.012 s</td>
<td>240 – 360 s</td>
<td>360 s</td>
</tr>
</tbody>
</table></div>
<div><table>
<thead>
<tr>
<th>指标</th>
<th>无 SPOOLing（独占，A 打完 B 才能提交）</th>
<th>有 SPOOLing</th>
</tr>
</thead>
<tbody>
<tr>
<td>A/B/C 提交是否被阻塞</td>
<td>B 等 120 s、C 等 240 s</td>
<td>均约 12 ms 返回</td>
</tr>
<tr>
<td>最后一个作业完成</td>
<td>360 s</td>
<td>360 s（总时间不变）</td>
</tr>
<tr>
<td>用户平均等待感知</td>
<td>(0+120+240)/3 = 120 s</td>
<td>(0.012+1.012+2.012)/3 ≈ 1.01 s</td>
</tr>
<tr>
<td>打印机利用率</td>
<td>打打停停（等用户下一次提交）</td>
<td><strong>100%</strong>（队列永不空）</td>
</tr>
</tbody>
</table></div>
<p><strong>关键结论</strong>：SPOOLing <strong>不缩短</strong>总打印时间（受设备物理速率限制），它提升的是①用户感知响应时间（约 120 倍）②设备利用率（消除设备等用户的空隙）③把独占设备虚拟为共享。</p>
<p>井容量推导：若用户提交速率 $\lambda$（页/s）大于打印速率 $\mu=1/6$ 页/s，井会无限增长。设允许最大等待 $W=600$ s，则井需容纳 $\lambda W$ 页；$\lambda=0.5$ 页/s → 300 页 × 40 KB = 12 MB 井空间。这正是 <code>req_slots</code> 信号量做背压的原因。</p>
<p><strong>⑤<span>易错</span></strong>
1. SPOOLing 是"<strong>联机</strong>同时外围操作"，不是脱机；脱机需要真正的另一台计算机和磁带，SPOOLing 用磁盘 + 通道/进程模拟。
2. 打印机仍是独占设备（同一时刻只有一个进程在写它），"共享"是<strong>逻辑上</strong>的（通过排队与虚拟化）。
3. SPOOLing 引入了外部碎片/井空间管理问题，且打印数据落盘有安全与隐私风险。
4. SPOOLing 本质是"用空间（磁盘）+ 一道缓冲队列换时间（响应速度）"，与缓冲池思想同源但作用在设备层。</p>
<p><strong>⑥<span>考法</span></strong>
问 SPOOLing 四大组成与各自动能；给打印速率与提交时刻表算用户感知时间与利用率；问"是否提高设备速度"。踩分点：写出四部分、区分感知时间与真实时间、指出总时间不变但利用率提高、给出井容量背压计算。</p>
<h3>6.10 设备分配：DCT、COCT、CHCT、SDT 与死锁避免</h3>
<p><strong>① 定义与直观解释</strong>
多通路 I/O 系统中，一台设备可能连多个控制器，一个控制器连多个通道。分配必须逐级检查：设备 → 控制器 → 通道，全部分配成功才能启动 I/O。</p>
<p><strong>② 四张表与分配算法</strong></p>
<div><table>
<thead>
<tr>
<th>表</th>
<th>全称</th>
<th>内容</th>
</tr>
</thead>
<tbody>
<tr>
<td>DCT</td>
<td>设备控制表</td>
<td>设备类型、标识符、状态（忙/闲）、指向 COCT 的指针、等待该设备的进程队列、重复执行次数</td>
</tr>
<tr>
<td>COCT</td>
<td>控制器控制表</td>
<td>控制器标识、状态、指向 CHCT 的指针、等待队列</td>
</tr>
<tr>
<td>CHCT</td>
<td>通道控制表</td>
<td>通道标识、状态、等待队列</td>
</tr>
<tr>
<td>SDT</td>
<td>系统设备表</td>
<td>全系统设备清单：设备类型、DCT 指针、驱动程序入口</td>
</tr>
</tbody>
</table></div>
<p>分配步骤：①查 SDT 得 DCT；②DCT 闲 → 分配，否则进程入设备等待队列；③沿 DCT→COCT，控制器闲 → 分配，否则入控制器等待队列；④沿 COCT→CHCT，通道闲 → 分配，否则入通道等待队列；⑤全部成功 → 启动 I/O。回收时逆序释放并唤醒对应队列。</p>
<p><strong>安全性与死锁</strong>：若一个进程占着通道 1 请求控制器 2，而另一进程占着控制器 2 对应的通道请求通道 1，形成环路 → 死锁。两种对策：</p>
<ul>
<li><strong>静态分配</strong>：一次申请全部所需设备/控制器/通道，不满足则不启动任何 I/O（破坏"占有且等待"），但利用率低。</li>
<li><strong>按序分配</strong>：给所有设备、控制器、通道编号，规定只能按编号递增申请（破坏"循环等待"），利用率较好，是常用方案。</li>
<li>此外可用银行家算法思想做<strong>安全分配</strong>（记录各进程最大需求，试分配后查安全性）。</li>
</ul>
<p><strong>③ 代码</strong></p>
<pre class="code"><span>C</span><code><span>struct</span> dct { <span>int</span> type, id, busy; <span>struct</span> coct *coct; <span>struct</span> queue waitq; <span>int</span> retries; };
<span>struct</span> coct { <span>int</span> id, busy; <span>struct</span> chct *chct; <span>struct</span> queue waitq; };
<span>struct</span> chct { <span>int</span> id, busy; <span>struct</span> queue waitq; };
<span>struct</span> sdt_entry { <span>int</span> type; <span>struct</span> dct *dct; <span>int</span> (*driver)(<span>void</span>); };

<span>int</span> allocate_device(<span>int</span> type, <span>struct</span> pcb *p){
    <span>struct</span> sdt_entry *e = sdt_lookup(type);
    <span>struct</span> dct *d = e-&gt;dct;
    <span>if</span> (d-&gt;busy) { sleep_on(&amp;d-&gt;waitq); <span>return</span> -<span>1</span>; }
    <span>struct</span> coct *c = d-&gt;coct;
    <span>if</span> (c-&gt;busy) { sleep_on(&amp;c-&gt;waitq); <span>return</span> -<span>1</span>; }
    <span>struct</span> chct *ch = c-&gt;chct;
    <span>if</span> (ch-&gt;busy) { sleep_on(&amp;ch-&gt;waitq); <span>return</span> -<span>1</span>; }
    d-&gt;busy = c-&gt;busy = ch-&gt;busy = <span>1</span>;
    d-&gt;owner = p;                 <span>/* 记录占有者，供死锁检测构造等待图 */</span>
    <span>return</span> start_io(d, c, ch);
}
<span>void</span> release_device(<span>struct</span> dct *d){
    <span>struct</span> coct *c = d-&gt;coct; <span>struct</span> chct *ch = c-&gt;chct;
    d-&gt;busy = c-&gt;busy = ch-&gt;busy = <span>0</span>;
    wakeup_one(&amp;ch-&gt;waitq); wakeup_one(&amp;c-&gt;waitq); wakeup_one(&amp;d-&gt;waitq);
}
<span>/* 银行家式安全分配（多设备类） */</span>
<span>int</span> safe_alloc(<span>struct</span> pcb *p, <span>int</span> need[]){
    <span>for</span> (<span>int</span> j = <span>0</span>; j &lt; DEVK; j++) <span>if</span> (need[j] &gt; avail[j]) <span>return</span> <span>0</span>;   <span>/* 先试分配 */</span>
    <span>for</span> (<span>int</span> j = <span>0</span>; j &lt; DEVK; j++){ avail[j] -= need[j]; alloc[p-&gt;pid][j] += need[j]; }
    <span>if</span> (is_safe_state()) <span>return</span> <span>1</span>;                 <span>/* 安全性检查（同 3.16） */</span>
    <span>for</span> (<span>int</span> j = <span>0</span>; j &lt; DEVK; j++){ avail[j] += need[j]; alloc[p-&gt;pid][j] -= need[j]; }
    <span>return</span> <span>0</span>;
}</code></pre>
<p><strong>④ 手算例题：分配与死锁（2 问）</strong></p>
<p>系统：2 台磁带机（编号 1、2）、2 个控制器（C1、C2）、2 个通道（CH1、CH2）。连接关系：D1→C1→CH1；D2→C2→CH2；且 D1 也可经 C1→CH2? 设存在交叉通路：C1 可连 CH1 或 CH2，C2 可连 CH2。</p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>进程</th>
<th>请求</th>
<th>DCT</th>
<th>COCT</th>
<th>CHCT</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>t0</td>
<td>P1</td>
<td>D1</td>
<td>D1 闲→占</td>
<td>C1 闲→占</td>
<td>CH1 闲→占</td>
<td>启动 I/O</td>
</tr>
<tr>
<td>t1</td>
<td>P2</td>
<td>D2</td>
<td>D2 闲→占</td>
<td>C2 闲→占</td>
<td>CH2 闲→占</td>
<td>启动 I/O</td>
</tr>
<tr>
<td>t2</td>
<td>P1</td>
<td>再要 D2</td>
<td>D2 忙</td>
<td>—</td>
<td>—</td>
<td>P2 入 D2 等待队列（<strong>只等设备，已持有的 C1/CH1 不释放</strong>）</td>
</tr>
<tr>
<td>t3</td>
<td>P2</td>
<td>再要 D1</td>
<td>D1 忙</td>
<td>—</td>
<td>—</td>
<td>P1 入 D1 等待队列</td>
</tr>
<tr>
<td>t4</td>
<td>—</td>
<td>—</td>
<td>—</td>
<td>—</td>
<td>—</td>
<td><strong>死锁</strong>：P1 持(D1,C1,CH1)等 D2；P2 持(D2,C2,CH2)等 D1</td>
</tr>
</tbody>
</table></div>
<p>资源分配图：P1→D2→P2→D1→P1，成环，且每类资源只有 1 个实例 → 死锁成立。</p>
<p>按序分配解法：给设备全局编号 D1=1、D2=2、C1=3、C2=4、CH1=5、CH2=6，规定只能按编号递增申请。P1 先持 D1(1)，后来申请 D2(2) 合法；P2 先持 D2(2)，后来申请 D1(1) <strong>违反递增规则，被拒绝</strong> → 环被破坏。</p>
<p>安全性检查示例（3 类设备：磁带 T=3、打印机 P=2、绘图仪 G=2；已分配与需求略）直接套 3.16 的表格式做法；本处只强调<strong>分配设备时同样可以用银行家算法</strong>，判据与内存资源完全一致——<strong>这是"死锁知识可跨资源类型复用"的体现</strong>。</p>
<p><strong>⑤<span>易错</span></strong>
1. 分配顺序必须是 DCT → COCT → CHCT，回收逆序；顺序写反会造成虚假的死锁判断。
2. 进程在等待设备/控制器/通道时，<strong>不释放已持有的其他资源</strong>（这正是死锁来源），考试常考"等待时是否持有"。
3. 静态分配能预防死锁但降低利用率；按序分配更实用但要求全局编号与遵守纪律。
4. SDT 是全局单表，DCT/COCT/CHCT 是实例表；<code>retries</code>（重复执行次数）用于区分"瞬时错误重试"与"真故障"。</p>
<p><strong>⑥<span>考法</span></strong>
给连接关系与请求序列要求填 DCT/COCT/CHCT 状态表并判断是否死锁；问"如何预防"。踩分点：逐级三表状态、等待队列归属、明确指出持有点、构造等待环、给出按序编号方案。</p>
<h3>6.11 磁盘结构、格式化与分区</h3>
<p><strong>① 定义与直观解释</strong>
磁盘的物理组织：盘面（双面）→ 磁道（同心圆）→ 扇区（最小物理单位，通常 512 B 或 4 KB）→ 柱面（所有盘面上同半径磁道的集合）。逻辑上按"柱面号、磁头号、扇区号"寻址（CHS），现代用 LBA（逻辑块地址）线性编号，由控制器内部映射到物理位置。</p>
<p><strong>② 格式化层次与容量推导</strong></p>
<div><table>
<thead>
<tr>
<th>层次</th>
<th>写入内容</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>低级（物理）格式化</td>
<td>磁道/扇区划分、扇区前同步字段、ID 字段、ECC、扇区间间隙</td>
<td>裸盘可被寻址；工厂完成</td>
</tr>
<tr>
<td>分区</td>
<td>分区表（MBR/GPT，见 1.6）</td>
<td>逻辑上分成多个"逻辑盘"</td>
</tr>
<tr>
<td>高级（逻辑）格式化</td>
<td>引导块、超级块、inode 区、空闲空间管理结构、根目录</td>
<td>建立文件系统</td>
</tr>
</tbody>
</table></div>
<p>容量推导（含格式化开销）：</p>
$$
\text{格式化容量}=\text{盘面数}\times\text{每面磁道数}\times\text{每道扇区数}\times\text{扇区字节数}
$$
<p>例：4 个盘片（8 个盘面），每面 10000 磁道，每道平均 1000 个 512 B 扇区：</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>理论容量</td>
<td>$8\times10000\times1000\times512$</td>
<td>40.96 GB（约 41 GB）</td>
</tr>
<tr>
<td>每扇区开销（同步+ID+ECC+间隙）</td>
<td>约 100 B/扇区</td>
<td>有效数据占比 $512/612\approx83.7\%$</td>
</tr>
<tr>
<td>分区与文件系统元数据</td>
<td>超级块 + 位图 + inode 区（见 5.8，约 1.6%）</td>
<td>用户可用 ≈ 41×0.837×0.984 ≈ 33.8 GB</td>
</tr>
</tbody>
</table></div>
<p>非格式化容量 = 全部磁道面积 × 位密度（理论上限），格式化容量约为其 60–80%，差额就是同步、ID、ECC、间隙——<strong>这就是"买 40 GB 盘只有 37 GB 可用"的两层原因（厂商十进制 GB + 格式化与元数据开销）</strong>。</p>
<p>CHS ↔ LBA：$LBA = C\times(\text{磁头数}\times\text{每道扇区数}) + H\times\text{每道扇区数} + S$（S 从 0 或 1 起按约定）。</p>
<p><strong>③ 结构与代码</strong></p>
<pre class="code"><span>C</span><code><span>struct</span> chs { uint16_t cyl, head, sec; };   <span>/* sec 从 1 起（传统约定） */</span>
uint32_t chs2lba(<span>struct</span> chs c, <span>int</span> heads, <span>int</span> spt){   <span>/* spt = 每道扇区数 */</span>
    <span>return</span> (uint32_t)c.cyl * heads * spt + (uint32_t)c.head * spt + (c.sec - <span>1</span>);
}
<span>struct</span> chs lba2chs(uint32_t lba, <span>int</span> heads, <span>int</span> spt){
    <span>struct</span> chs r;
    r.cyl  = lba / (heads * spt);
    r.head = (lba / spt) % heads;
    r.sec  = lba % spt + <span>1</span>;
    <span>return</span> r;
}
<span>/* 分区表项（见 1.6）：起止 LBA + 类型 */</span>
<span>struct</span> part { uint8_t flag, type; uint32_t lba_start, sectors; };</code></pre>
<p><strong>④ 手算例题</strong></p>
<p><strong>题 1</strong>：磁盘 8 盘面、16383 柱面、每道 63 扇区、512 B/扇区。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>总扇区</td>
<td>$8\times16383\times63$</td>
<td>8257536</td>
</tr>
<tr>
<td>容量</td>
<td>$8257536\times512$ B</td>
<td>≈ 4.22 GB（CHS 寻址的 8 GB/128 GB 上限由此结构产生）</td>
</tr>
<tr>
<td>LBA 100000 → CHS</td>
<td>$100000/(8\times63)=198$ 余 $16$；$16/63=0$ 余 16</td>
<td>C=198, H=0, S=17</td>
</tr>
</tbody>
</table></div>
<p><strong>题 2（格式化效率）</strong>：每扇区 512 B 数据 + 90 B 开销，每道 100 扇区，每面 1000 道，8 面。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>用户数据</td>
<td>$8\times1000\times100\times512$</td>
<td>409.6 MB</td>
</tr>
<tr>
<td>含开销</td>
<td>$8\times1000\times100\times602$</td>
<td>481.6 MB</td>
</tr>
<tr>
<td>效率</td>
<td>512/602</td>
<td><strong>85.0%</strong></td>
</tr>
<tr>
<td>再加 1.6% 文件系统元数据</td>
<td>$409.6\times0.984$</td>
<td><strong>403 MB 可用</strong></td>
</tr>
</tbody>
</table></div>
<p><strong>题 3（分区）</strong>：GPT 盘，扇区 4096 B（4Kn），分区表 128 项 ×128 B = 16 KB → 占 4 个扇区；保护性 MBR 在 LBA0，GPT 头在 LBA1，分区项 LBA2–33，备份在盘尾最后 34 个 LBA。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>可用起始 LBA（对齐 1 MB）</td>
<td>34 个扇区 → 向上对齐到 1 MB/4 KB = 256</td>
<td>LBA 256</td>
</tr>
<tr>
<td>对齐意义</td>
<td>一次 4 KB 写不跨物理页/RAID 条带</td>
<td>避免 Read-Modify-Write</td>
</tr>
</tbody>
</table></div>
<p><strong>⑤<span>易错</span></strong>
1. 低级格式化由厂家做（现场重做会损伤盘），高级格式化才建文件系统；"格式化清空数据"指高级格式化重建元数据。
2. 柱面号从 0、磁头号从 0、扇区号<strong>通常从 1</strong> 起（历史约定），换算题要按题意。
3. LBA 是逻辑编号，实际物理位置由控制器映射（有坏道重映射、区间记录密度不同），故 CHS 在现代盘上已无物理意义。
4. 扇区大小 512 B（传统）与 4 KB（Advanced Format）混用时会出现"扇区未对齐"导致写放大。</p>
<p><strong>⑥<span>考法</span></strong>
给盘几何参数算容量与格式化效率；给 LBA 求 CHS；问"为何分区要 1 MB 对齐"。踩分点：三层乘法、开销占比、CHS 除取模步骤、对齐与写放大的关系。</p>
<h3>6.12 六种磁盘调度算法与完整寻道表</h3>
<p><strong>① 定义与直观解释</strong>
磁盘访问时间 = 寻道时间（磁头移动到目标柱面，主导项）+ 旋转延迟 + 传输时间。调度算法只优化<strong>寻道</strong>。六种算法：FCFS、SSTF、SCAN（电梯）、C-SCAN（循环扫描）、LOOK、C-LOOK。</p>
<p><strong>② 算法特性表</strong></p>
<div><table>
<thead>
<tr>
<th>算法</th>
<th>策略</th>
<th>移动方向</th>
<th>优点</th>
<th>缺点</th>
</tr>
</thead>
<tbody>
<tr>
<td>FCFS</td>
<td>按请求到达顺序</td>
<td>无序</td>
<td>公平、无饥饿、最简单</td>
<td>寻道长，效率低</td>
</tr>
<tr>
<td>SSTF</td>
<td>选距当前磁头最近的请求</td>
<td>无序（局部贪心）</td>
<td>平均寻道明显小于 FCFS</td>
<td><strong>可能饥饿</strong>远端请求；非最优</td>
</tr>
<tr>
<td>SCAN</td>
<td>磁头单向移动到盘端再反向</td>
<td>双向到端点</td>
<td>无饥饿、寻道均匀</td>
<td>到端点才折返，末端请求等待长；靠近端点的磁道被服务频率高</td>
</tr>
<tr>
<td>C-SCAN</td>
<td>单向服务，到端直接回到另一端（不服务）</td>
<td>单向循环</td>
<td>等待时间更均匀</td>
<td>回程空跑</td>
</tr>
<tr>
<td>LOOK</td>
<td>SCAN 改良：到<strong>最远请求</strong>即折返</td>
<td>双向</td>
<td>减少无谓移动到端点</td>
<td>同 SCAN 的不均匀</td>
</tr>
<tr>
<td>C-LOOK</td>
<td>C-SCAN 改良：到最远请求即跳回最小请求</td>
<td>单向循环</td>
<td>均匀且无空跑到端点</td>
<td>实现略复杂</td>
</tr>
</tbody>
</table></div>
<p>SSTF 非最优的证明（反例）：当前 53，请求队列 {98, 183, 37, 122, 14, 124, 65, 67}。
- SSTF 路径：53→65(12)→67(2)→37(30)→14(23)→98(84)→122(24)→124(2)→183(59)，总 <strong>236</strong> 道。
- 另一路径：53→37(16)→14(23)→65(51)→67(2)→98(31)→122(24)→124(2)→183(59)，总 <strong>208</strong> 道 &lt; 236。∎</p>
<p><strong>③ 调度代码</strong></p>
<pre class="code"><span>C</span><code><span>typedef</span> <span>enum</span> { UP, DOWN } dir_t;
<span>int</span> sstf_next(<span>int</span> cur, <span>int</span> *reqs, <span>int</span> n, <span>int</span> *served){
    <span>int</span> best = -<span>1</span>, bd = <span>1</span> &lt;&lt; <span>30</span>;
    <span>for</span> (<span>int</span> i = <span>0</span>; i &lt; n; i++) <span>if</span> (!served[i]) {
        <span>int</span> d = <span>abs</span>(reqs[i] - cur);
        <span>if</span> (d &lt; bd) { bd = d; best = i; }
    }
    <span>return</span> best;
}
<span>/* LOOK：按当前方向走到最远请求后折返 */</span>
<span>int</span> look_next(<span>int</span> cur, dir_t d, <span>int</span> *reqs, <span>int</span> n, <span>int</span> *served, <span>int</span> lo, <span>int</span> hi){
    <span>int</span> pick = -<span>1</span>;
    <span>if</span> (d == UP){
        <span>for</span> (<span>int</span> i = <span>0</span>; i &lt; n; i++) <span>if</span> (!served[i] &amp;&amp; reqs[i] &gt;= cur &amp;&amp; reqs[i] &lt;= hi)
            <span>if</span> (pick &lt; <span>0</span> || reqs[i] &lt; reqs[pick]) pick = i;
        <span>if</span> (pick &gt;= <span>0</span>) <span>return</span> pick;
        d = DOWN;                                   <span>/* 该方向无请求 → 折返 */</span>
    }
    <span>for</span> (<span>int</span> i = <span>0</span>; i &lt; n; i++) <span>if</span> (!served[i] &amp;&amp; reqs[i] &lt;= cur &amp;&amp; reqs[i] &gt;= lo)
        <span>if</span> (pick &lt; <span>0</span> || reqs[i] &gt; reqs[pick]) pick = i;
    <span>return</span> pick;
}
<span>/* C-LOOK：只朝一个方向，越过最大请求后跳到最小请求 */</span>
<span>int</span> clook_next(<span>int</span> cur, <span>int</span> *reqs, <span>int</span> n, <span>int</span> *served, <span>int</span> lo, <span>int</span> hi){
    <span>int</span> pick = -<span>1</span>;
    <span>for</span> (<span>int</span> i = <span>0</span>; i &lt; n; i++) <span>if</span> (!served[i] &amp;&amp; reqs[i] &gt;= cur)
        <span>if</span> (pick &lt; <span>0</span> || reqs[i] &lt; reqs[pick]) pick = i;
    <span>if</span> (pick &gt;= <span>0</span>) <span>return</span> pick;
    <span>for</span> (<span>int</span> i = <span>0</span>; i &lt; n; i++) <span>if</span> (!served[i] &amp;&amp; reqs[i] &gt;= lo)
        <span>if</span> (pick &lt; <span>0</span> || reqs[i] &lt; reqs[pick]) pick = i;
    <span>return</span> pick;                                    <span>/* 跳跃不计寻道（逻辑回绕） */</span>
}</code></pre>
<p><strong>④ 完整寻道表（磁盘 0–199，磁头初值 53，请求序列 98, 183, 37, 122, 14, 124, 65, 67）</strong></p>
<p><strong>FCFS</strong></p>
<div><table>
<thead>
<tr>
<th>移动</th>
<th>距离</th>
</tr>
</thead>
<tbody>
<tr>
<td>53→98</td>
<td>45</td>
</tr>
<tr>
<td>98→183</td>
<td>85</td>
</tr>
<tr>
<td>183→37</td>
<td>146</td>
</tr>
<tr>
<td>37→122</td>
<td>85</td>
</tr>
<tr>
<td>122→14</td>
<td>108</td>
</tr>
<tr>
<td>14→124</td>
<td>110</td>
</tr>
<tr>
<td>124→65</td>
<td>59</td>
</tr>
<tr>
<td>65→67</td>
<td>2</td>
</tr>
<tr>
<td><strong>总</strong></td>
<td><strong>640 道</strong>（平均 80 道/请求）</td>
</tr>
</tbody>
</table></div>
<p><strong>SSTF</strong></p>
<div><table>
<thead>
<tr>
<th>当前</th>
<th>候选距离</th>
<th>选择</th>
<th>距离</th>
</tr>
</thead>
<tbody>
<tr>
<td>53</td>
<td>98:45, 183:130, 37:16, 122:69, 14:39, 124:71, 65:<strong>12</strong>, 67:14</td>
<td>65</td>
<td>12</td>
</tr>
<tr>
<td>65</td>
<td>67:<strong>2</strong></td>
<td>67</td>
<td>2</td>
</tr>
<tr>
<td>67</td>
<td>37:30, 98:31, 14:53</td>
<td>37</td>
<td>30</td>
</tr>
<tr>
<td>37</td>
<td>14:<strong>23</strong></td>
<td>14</td>
<td>23</td>
</tr>
<tr>
<td>14</td>
<td>98:<strong>84</strong></td>
<td>98</td>
<td>84</td>
</tr>
<tr>
<td>98</td>
<td>122:<strong>24</strong>, 124:26</td>
<td>122</td>
<td>24</td>
</tr>
<tr>
<td>122</td>
<td>124:<strong>2</strong></td>
<td>124</td>
<td>2</td>
</tr>
<tr>
<td>124</td>
<td>183:<strong>59</strong></td>
<td>183</td>
<td>59</td>
</tr>
<tr>
<td><strong>总</strong></td>
<td>—</td>
<td>—</td>
<td><strong>236 道</strong>（平均 29.5）</td>
</tr>
</tbody>
</table></div>
<p><strong>SCAN（向磁道号增大方向移动，到达 199 后折返）</strong></p>
<div><table>
<thead>
<tr>
<th>移动</th>
<th>距离</th>
</tr>
</thead>
<tbody>
<tr>
<td>53→65→67→98→122→124→183</td>
<td>130</td>
</tr>
<tr>
<td>183→199（到盘端）</td>
<td>16</td>
</tr>
<tr>
<td>199→37</td>
<td>162</td>
</tr>
<tr>
<td>37→14</td>
<td>23</td>
</tr>
<tr>
<td><strong>总</strong></td>
<td><strong>331 道</strong>（平均 41.4）</td>
</tr>
</tbody>
</table></div>
<p>（说明：若统计时不含"到端点"的空走，仍计入寻道，因为磁头确实移动了。）</p>
<p><strong>C-SCAN（向增大方向服务，到 199 后回到 0 再继续）</strong></p>
<div><table>
<thead>
<tr>
<th>移动</th>
<th>距离</th>
</tr>
</thead>
<tbody>
<tr>
<td>53→65→67→98→122→124→183</td>
<td>130</td>
</tr>
<tr>
<td>183→199</td>
<td>16</td>
</tr>
<tr>
<td>199→0（回绕空跑，不计服务但计移动 199）</td>
<td>199</td>
</tr>
<tr>
<td>0→14→37</td>
<td>37</td>
</tr>
<tr>
<td><strong>总</strong></td>
<td><strong>382 道</strong>（平均 47.8）</td>
</tr>
</tbody>
</table></div>
<p>（若按"回绕不计寻道"的教材口径：$130+16+37=183$ 道 + 回绕。答题须声明口径。）</p>
<p><strong>LOOK（向增大方向，服务到最远请求 183 即折返）</strong></p>
<div><table>
<thead>
<tr>
<th>移动</th>
<th>距离</th>
</tr>
</thead>
<tbody>
<tr>
<td>53→65→67→98→122→124→183</td>
<td>130</td>
</tr>
<tr>
<td>183→37</td>
<td>146</td>
</tr>
<tr>
<td>37→14</td>
<td>23</td>
</tr>
<tr>
<td><strong>总</strong></td>
<td><strong>299 道</strong>（平均 37.4）</td>
</tr>
</tbody>
</table></div>
<p><strong>C-LOOK（增大方向到 183 后跳回 14）</strong></p>
<div><table>
<thead>
<tr>
<th>移动</th>
<th>距离</th>
</tr>
</thead>
<tbody>
<tr>
<td>53→65→67→98→122→124→183</td>
<td>130</td>
</tr>
<tr>
<td>183→14（跳跃，若计移动则 169；按"逻辑回绕不计"则 0）</td>
<td>169 / 0</td>
</tr>
<tr>
<td>14→37</td>
<td>23</td>
</tr>
<tr>
<td><strong>总（计跳跃）</strong></td>
<td><strong>322 道</strong>；<strong>总（不计跳跃）</strong> = <strong>153 道</strong>（平均 19.1）</td>
</tr>
</tbody>
</table></div>
<p><strong>六算法汇总</strong></p>
<div><table>
<thead>
<tr>
<th>算法</th>
<th>总寻道（道）</th>
<th>平均寻道</th>
<th>饥饿</th>
<th>备注</th>
</tr>
</thead>
<tbody>
<tr>
<td>FCFS</td>
<td>640</td>
<td>80.0</td>
<td>无</td>
<td>基准</td>
</tr>
<tr>
<td>SSTF</td>
<td>236</td>
<td>29.5</td>
<td><strong>有</strong></td>
<td>局部贪心，未必全局最优（反例 208）</td>
</tr>
<tr>
<td>SCAN</td>
<td>331</td>
<td>41.4</td>
<td>无</td>
<td>需走完盘端</td>
</tr>
<tr>
<td>C-SCAN</td>
<td>382（或 183 不计回绕）</td>
<td>47.8</td>
<td>无</td>
<td>等待最均匀</td>
</tr>
<tr>
<td>LOOK</td>
<td>299</td>
<td>37.4</td>
<td>无</td>
<td>SCAN 实用改良</td>
</tr>
<tr>
<td>C-LOOK</td>
<td>322 / 153</td>
<td>19.1（不计跳跃）</td>
<td>无</td>
<td>常用默认</td>
</tr>
</tbody>
</table></div>
<p>另外计算：若请求的<strong>到达时刻</strong>不同（动态模型），还需算等待时间。设寻道速度 1 道/0.1 ms，FCFS 总寻道 640 道 = 64 ms；SSTF 236 道 = 23.6 ms；吞吐提升 $640/236=2.7$ 倍。</p>
<p><strong>⑤<span>易错</span></strong>
1. SCAN 与 LOOK 的差别是"是否走到盘物理端点"；C-SCAN/C-LOOK 的差别同理。漏掉"到端点"的移动距离是最常见扣分点。
2. C-SCAN/C-LOOK 的回绕是否计入寻道要按题目口径声明；两种写法都要能自圆其说。
3. SSTF 可能导致饥饿（新来的近处请求不断插队），而 SCAN 类不会——这是"效率 vs 公平"的取舍。
4. "SCAN 又叫电梯算法"，但电梯本身通常是 LOOK 行为（不会开到楼层尽头再折返）。
5. 寻道时间不是线性的：实际 $t_s = m\times n + s$（n 为跨越磁道数，m 为每道移动时间，s 为启动时间），题干给了启动时间时要加上。</p>
<p><strong>⑥<span>考法</span></strong>
给磁头初值、方向、请求序列，要求分别用 3–4 种算法画移动路径、列表算总寻道道数并比较；问"哪种会饥饿"。踩分点：逐步表格（当前→下一请求→距离）、明确声明端点/回绕口径、汇总表、饥饿判断及理由。</p>
<h3>6.13 磁盘访问时间公式与 3 道计算</h3>
<p><strong>① 公式</strong></p>
$$
T_{access}=T_{seek}+T_{rotation}+T_{transfer}+T_{controller}+T_{queue}
$$
<ul>
<li>寻道 $T_{seek}=m\times n+s$（$n$=跨越柱面数；或按平均寻道时间给定值）</li>
<li>旋转延迟：平均 $=\dfrac{1}{2}\times\dfrac{60}{\text{RPM}}$ 秒（半圈）</li>
<li>传输时间 $T_{transfer}=\dfrac{b}{N}\times\dfrac{60}{\text{RPM}}$，其中 $b$=本次字节数，$N$=每道字节数（一圈能读多少）</li>
<li>控制器开销：通常 0.1–1 ms</li>
<li>排队时间：由负载决定（利用率越高，排队越长，见 M/M/1 近似 $W_q=\dfrac{\rho}{1-\rho}\cdot\bar S$）</li>
</ul>
<p><strong>② 三道完整计算（含交错因子的推导）</strong></p>
<p><strong>题 1（基础）</strong>：7200 RPM，平均寻道 8 ms，每道 500 个 512 B 扇区，读 1 个扇区。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>一圈时间</td>
<td>60/7200 s</td>
<td>8.33 ms</td>
</tr>
<tr>
<td>平均旋转延迟</td>
<td>8.33/2</td>
<td><strong>4.17 ms</strong></td>
</tr>
<tr>
<td>每道字节</td>
<td>500×512</td>
<td>256 KB</td>
</tr>
<tr>
<td>传输 512 B</td>
<td>(512/256K)×8.33 ms</td>
<td><strong>0.016 ms</strong></td>
</tr>
<tr>
<td>控制器</td>
<td>给定</td>
<td>0.1 ms</td>
</tr>
<tr>
<td><strong>合计</strong></td>
<td>8+4.17+0.016+0.1</td>
<td><strong>≈ 12.29 ms</strong></td>
</tr>
</tbody>
</table></div>
<p>对比：读 256 KB（整道，顺序）→ 8 + 4.17 + 8.33 + 0.1 = <strong>20.6 ms</strong>，等效 512 B 只需 $20.6/512\approx0.04$ ms，<strong>比随机读单扇区快 300 倍/字节</strong>——顺序与随机的差距根源在此。</p>
<p><strong>题 2（交错因子/interleaving）</strong>：CPU 处理一个扇区数据需 0.1 ms，磁盘一圈 8.33 ms、每道 500 扇区 → 每扇区通过磁头下方的时间 $=8.33/500=0.0167$ ms。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>处理完一块到下一块到达的时间比</td>
<td>0.1/0.0167</td>
<td>≈ 6</td>
</tr>
<tr>
<td>若顺序编号（交错因子 1:1）</td>
<td>读完扇区 n 后 CPU 还没处理完，扇区 n+1 已转过</td>
<td>读下一块须再等一整圈 8.33 ms</td>
</tr>
<tr>
<td>交错因子 1:6</td>
<td>物理上把逻辑相邻扇区隔开 6 个</td>
<td>读完 n，处理完正好 n+1 到达</td>
</tr>
<tr>
<td>读整道 500 扇区（1:1，每次等一圈）</td>
<td>$500\times8.33$ ms</td>
<td><strong>4.17 s</strong></td>
</tr>
<tr>
<td>读整道（1:6，无额外等待）</td>
<td>8.33 ms + 500×0.1 ms（处理）</td>
<td>≈ 58 ms（<strong>71 倍</strong>）</td>
</tr>
</tbody>
</table></div>
<p>现代盘有大容量<strong>磁道缓冲区（track buffer/cache）</strong>，控制器一次把整道读入缓存，主机读取不再受旋转相位限制 → 交错因子退化为历史概念，但考题仍常考。<strong>若题目说明"有足够大的磁道缓冲"，则交错等待为 0。</strong></p>
<p><strong>题 3（排队与利用率）</strong>：磁盘服务时间均值 $\bar S=12$ ms，请求到达率 $\lambda=60$ 次/s。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>服务率 $\mu$</td>
<td>1/12 ms</td>
<td>83.3 次/s</td>
</tr>
<tr>
<td>利用率 $\rho=\lambda/\mu$</td>
<td>60/83.3</td>
<td><strong>0.72</strong></td>
</tr>
<tr>
<td>平均排队时间（M/M/1）</td>
<td>$\dfrac{\rho}{1-\rho}\bar S=\dfrac{0.72}{0.28}\times12$ ms</td>
<td><strong>30.9 ms</strong></td>
</tr>
<tr>
<td>平均响应时间</td>
<td>$30.9+12$</td>
<td><strong>42.9 ms</strong></td>
</tr>
<tr>
<td>若 $\lambda$ 升到 75 次/s</td>
<td>$\rho=0.90$</td>
<td>$W_q=\frac{0.9}{0.1}\times12=108$ ms，响应 120 ms（<strong>2.8 倍</strong>）</td>
</tr>
<tr>
<td>若 $\lambda$ 升到 83.3</td>
<td>$\rho\to1$</td>
<td>队列<strong>发散</strong>，系统饱和</td>
</tr>
</tbody>
</table></div>
<p><strong>结论</strong>：磁盘在利用率超过约 0.7 后响应时间急剧恶化（排队项 $\propto\rho/(1-\rho)$），这是"为什么磁盘阵列要加盘、为什么 I/O 调度要限制队列深度"的定量依据。</p>
<p>碎片整理/预读的影响：若把随机读改造成顺序读（预读 64 KB），$\bar S$ 从 12 ms 降到约 20.6 ms/64 KB = 相当于每次 512 B 只摊 0.16 ms → $\mu$ 提升约 75 倍，同一 $\lambda$ 下 $\rho$ 降到 0.01，排队几乎消失。</p>
<p><strong>③ 三个公式的边界提醒</strong>
1. 平均旋转延迟是"半圈"，只在请求均匀随机时成立；有磁盘调度（SSTF/SCAN）时会小于半圈。
2. 传输时间用"本次字节 / 每道字节 × 一圈时间"，若跨磁道还要加寻道与旋转。
3. M/M/1 假设到达为泊松、服务指数分布，实际磁盘服务时间更确定，故 $W_q$ 是保守估计；但 $\rho/(1-\rho)$ 的<strong>形状</strong>是对的。</p>
<p><strong>④<span>易错</span></strong>
1. 忘记加控制器开销或排队时间；或把排队当成常数。
2. 把 RPM 换算错：7200 RPM = 120 转/s → 一圈 8.33 ms（常见错算成 8.3 μs）。
3. 传输时间要用"每道容量"而不是"每扇区固定时间"去推，跨道时要分段。
4. 交错因子只在"无磁道缓冲"时才有意义，答题需声明前提。</p>
<p><strong>⑤<span>考法</span></strong>
给 RPM、寻道、每道扇区数求读写时间；给到达率与平均服务时间求排队与响应；问"顺序 vs 随机"的每字节效率差。踩分点：三项分别列出、单位统一、$\rho$ 与 $W_q$ 公式正确、指出饱和点。</p>
<h3>6.14 SSD、FTL、磨损均衡与 TRIM<span>补充</span></h3>
<p><strong>① 定义与直观解释</strong>
SSD 由闪存颗粒组成，最小<strong>读/写单位是页</strong>（4–16 KB），最小<strong>擦除单位是块</strong>（含 128–256 个页，数 MB）。核心约束：<strong>写之前必须先擦除，且只能整块擦</strong>；每个块擦写次数有限（SLC ~10 万次、MLC ~1 万、TLC ~3 千）。FTL（闪存转换层）负责把逻辑页号映射到物理页号，并隐藏上述约束。</p>
<p><strong>② 机制推导</strong></p>
<div><table>
<thead>
<tr>
<th>机制</th>
<th>做法</th>
<th>解决什么</th>
</tr>
</thead>
<tbody>
<tr>
<td>页级映射 FTL</td>
<td>表项：LPN → PPN（含无效标记）</td>
<td>逻辑到物理映射；表大小 = 页数×4 B（1 TB/4 KB = 2.68 亿项 → 约 1 GB，须放 DRAM 或分级）</td>
</tr>
<tr>
<td>Out-of-place 更新</td>
<td>写新数据到<strong>新的空闲页</strong>，旧页标记为无效</td>
<td>避免"读-改-擦-写"整块（否则一次 4 KB 写要搬几 MB）</td>
</tr>
<tr>
<td>垃圾回收 GC</td>
<td>选一个块，把其中<strong>有效页</strong>搬到新块，再整块擦除</td>
<td>回收无效页</td>
</tr>
<tr>
<td>磨损均衡</td>
<td>冷热数据交换、优先擦写计数低的块</td>
<td>防止少数块先坏</td>
</tr>
<tr>
<td>TRIM/Discard</td>
<td>文件系统删除文件时告知 SSD "这些 LPN 无效"</td>
<td>否则 SSD 不知道，GC 时会白白搬运"已删除"的数据</td>
</tr>
<tr>
<td>写缓冲 + 超级块并行</td>
<td>多通道/多 die 并发写</td>
<td>提升带宽</td>
</tr>
</tbody>
</table></div>
<p>写放大（WAF）推导：设用户写 $W_u$，GC 搬运有效数据 $W_g$，则 $WAF=(W_u+W_g)/W_u$。若块内有效页比例 $u$（利用率），回收一个块需搬 $u\times B$ 有效数据、腾出 $(1-u)B$ 空闲，则每写入 1 个单位需要搬 $u/(1-u)$ 单位：</p>
$$
WAF\approx 1+\frac{u}{1-u}
$$
<div><table>
<thead>
<tr>
<th>块利用率 u</th>
<th>WAF</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>0.5</td>
<td>2.0</td>
<td>一半数据要搬</td>
</tr>
<tr>
<td>0.8</td>
<td>5.0</td>
<td>严重写放大</td>
</tr>
<tr>
<td>0.9</td>
<td>10.0</td>
<td>接近不可用，需预留过量空间（over-provisioning）</td>
</tr>
<tr>
<td>0.95</td>
<td>21</td>
<td>必须停止接纳写或扩 OP</td>
</tr>
</tbody>
</table></div>
<p>过量配置（OP）推导：标称 1 TB、实际装 1.1 TB 闪存 → OP = 10% → $u$ 上限约 0.9 → WAF 约 10；OP 提高到 28%（1 TB 装 1.28 TB）→ $u\le0.78$ → WAF≈3.5。<strong>这就是企业级 SSD 留出大量 OP 的原因：用空间换寿命与稳定时延。</strong></p>
<p>寿命推导：TLC 块 3000 次擦写，1 TB 盘、1024 个块…设总写量寿命 $TBW=\dfrac{\text{容量}\times\text{PE 次数}}{WAF}$。取 1 TB、PE=3000、WAF=3 → $TBW=1000$ TB。若每天写 50 GB → 寿命 $=10^6/50\approx20000$ 天 ≈ 55 年（WAF 影响巨大：WAF=10 时只剩 16 年）。</p>
<p><strong>调度差异</strong>：磁盘调度追求"减少寻道"，SSD 无机械部件 → <strong>寻道时间为 0</strong>，调度目标变成：①并发度（多通道并行）②按页对齐批量写 ③为 GC 让路 ④保 QoS（避免 GC 阻塞读）。故 Linux 对 SSD 用 <code>noop</code>/<code>none</code> 调度器或 <code>kyber</code>/<code>mq-deadline</code>，而不是 CFQ 类电梯算法。</p>
<p><strong>③ FTL 与 GC 代码</strong></p>
<pre class="code"><span>C</span><code>#define PAGES_PER_BLOCK <span>256</span>
<span>struct</span> ftl {
    uint32_t l2p[NR_LPN];        <span>/* LPN -&gt; PPN，含 INVALID 标记 */</span>
    uint32_t next_ppn;
    <span>struct</span> block_info { uint32_t erase_cnt; uint32_t valid_cnt; } blk[NR_BLK];
};
<span>int</span> ftl_write(<span>struct</span> ftl *f, uint32_t lpn, <span>const</span> <span>void</span> *data){
    uint32_t old = f-&gt;l2p[lpn];
    uint32_t nppn = alloc_free_page(f);      <span>/* 可能触发 GC */</span>
    nand_write(nppn, data);
    f-&gt;l2p[lpn] = nppn;
    <span>if</span> (old != INVALID){ f-&gt;blk[old / PAGES_PER_BLOCK].valid_cnt--; mark_invalid(old); }
    <span>return</span> <span>0</span>;
}
<span>int</span> gc_pick_victim(<span>struct</span> ftl *f){           <span>/* 贪心：无效页最多的块（搬迁代价最小） */</span>
    <span>int</span> best = -<span>1</span>; uint32_t max_inv = <span>0</span>;
    <span>for</span> (<span>int</span> b = <span>0</span>; b &lt; NR_BLK; b++){
        uint32_t inv = PAGES_PER_BLOCK - f-&gt;blk[b].valid_cnt;
        <span>if</span> (inv &gt; max_inv) { max_inv = inv; best = b; }
    }
    <span>return</span> best;
}
<span>void</span> gc_run(<span>struct</span> ftl *f, <span>int</span> b){
    <span>for</span> (<span>int</span> i = <span>0</span>; i &lt; PAGES_PER_BLOCK; i++){
        uint32_t ppn = b * PAGES_PER_BLOCK + i;
        uint32_t lpn = reverse_map(f, ppn);
        <span>if</span> (lpn == INVALID) <span>continue</span>;
        uint32_t np = alloc_free_page(f);
        nand_copy(ppn, np); f-&gt;l2p[lpn] = np;   <span>/* 搬迁有效页并改映射 */</span>
    }
    nand_erase_block(b);                        <span>/* 整块擦除 */</span>
    f-&gt;blk[b].erase_cnt++; f-&gt;blk[b].valid_cnt = <span>0</span>;
}
<span>void</span> trim(<span>struct</span> ftl *f, uint32_t lpn, uint32_t cnt){   <span>/* 文件系统删除时调用 */</span>
    <span>for</span> (uint32_t i = <span>0</span>; i &lt; cnt; i++){
        uint32_t p = f-&gt;l2p[lpn + i];
        <span>if</span> (p != INVALID){ mark_invalid(p); f-&gt;blk[p / PAGES_PER_BLOCK].valid_cnt--; }
        f-&gt;l2p[lpn + i] = INVALID;
    }
}
<span>/* 磨损均衡：冷数据块与低擦写计数块交换 */</span>
<span>void</span> wear_level(<span>struct</span> ftl *f){
    <span>int</span> hot = hottest_block(f), cold = least_erased_block(f);
    <span>if</span> (f-&gt;blk[hot].erase_cnt - f-&gt;blk[cold].erase_cnt &gt; WL_THRESH)
        swap_blocks(f, hot, cold);
}</code></pre>
<p><strong>④ 手算例题：写放大、GC 与寿命</strong></p>
<p>设块 256 页 × 4 KB = 1 MB；SSD 有 1024 块（1 GB 逻辑 + 24 块 OP）。</p>
<div><table>
<thead>
<tr>
<th>场景</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>逻辑容量/物理容量</td>
<td>1000/1024</td>
<td>OP = 2.4% → $u\approx0.976$ → WAF ≈ 1+0.976/0.024 ≈ <strong>41</strong>（极端）</td>
</tr>
<tr>
<td>OP 提到 25%（800 块逻辑 / 1024 物理）</td>
<td>$u=0.78$</td>
<td>WAF ≈ <strong>1+0.78/0.22 = 4.5</strong></td>
</tr>
<tr>
<td>用户连续写 100 MB（OP 25%）</td>
<td>实际闪存写 $100\times4.5=450$ MB</td>
<td>其中 350 MB 是 GC 搬运</td>
</tr>
</tbody>
</table></div>
<p>GC 触发时间轴（1 个块的生命周期，256 页，随机写，每页独立）：</p>
<div><table>
<thead>
<tr>
<th>事件</th>
<th>有效页数</th>
<th>无效页数</th>
</tr>
</thead>
<tbody>
<tr>
<td>块写满（256 次 out-of-place 写落在本块）</td>
<td>256</td>
<td>0</td>
</tr>
<tr>
<td>后续随机更新命中本块 200 次</td>
<td>56</td>
<td>200</td>
</tr>
<tr>
<td>GC 选中（无效页最多）</td>
<td>搬走 56 页 → 擦除</td>
<td>块变空闲</td>
</tr>
<tr>
<td>本次 GC 代价</td>
<td>读 56 + 写 56 + 擦 1 块</td>
<td>用户只写了 200 页 → WAF = 456/200 = 2.28</td>
</tr>
</tbody>
</table></div>
<p>TRIM 效果对比：删除一个 100 MB 文件后立刻重写 100 MB。</p>
<div><table>
<thead>
<tr>
<th>情形</th>
<th>SSD 是否知道旧页无效</th>
<th>GC 搬运量</th>
<th>写耗时（500 MB/s 闪存）</th>
</tr>
</thead>
<tbody>
<tr>
<td>无 TRIM</td>
<td>不知道，视为有效</td>
<td>搬 100 MB（+自身写 100 MB）</td>
<td>200 MB/500 MB/s = 400 ms</td>
</tr>
<tr>
<td>有 TRIM</td>
<td>知道，标记无效</td>
<td>0</td>
<td>100 MB/500 MB/s = <strong>200 ms</strong>（快 2 倍），且寿命少耗 100 MB 擦写</td>
</tr>
</tbody>
</table></div>
<p><strong>寿命表</strong>（1 TB TLC，PE 3000）：</p>
<div><table>
<thead>
<tr>
<th>WAF</th>
<th>有效 TBW</th>
<th>日写 50 GB 时寿命</th>
</tr>
</thead>
<tbody>
<tr>
<td>1（理想）</td>
<td>3000 TB</td>
<td>164 年</td>
</tr>
<tr>
<td>3</td>
<td>1000 TB</td>
<td>55 年</td>
</tr>
<tr>
<td>10</td>
<td>300 TB</td>
<td>16 年</td>
</tr>
<tr>
<td>41（OP 过低）</td>
<td>73 TB</td>
<td>4 年</td>
</tr>
</tbody>
</table></div>
<p><strong>⑤<span>易错</span></strong>
1. SSD <strong>不能</strong>覆盖写：必须"写新页 + 标旧页无效 + 后台 GC 擦块"，这是与磁盘最本质的差别。
2. 没有 TRIM 时，文件系统删除文件对 SSD 不可见 → GC 白搬 → 长期性能与寿命双降。
3. 磨损均衡与 GC 目标可能冲突：贪心 GC 选无效页最多的块，可能反复擦同一个块；实现要加擦写计数约束。
4. SSD 随机读很快（无寻道），但<strong>随机写</strong>因 GC 与映射表更新仍可能比顺序写慢；"SSD 上不需要 I/O 调度"是错的，只是目标变成并发与 QoS。
5. 页映射表大小与容量成正比，1 TB 盘约需数百 MB–1 GB DRAM 存映射表（无 DRAM 的盘要读几级映射，随机读延迟升高）。</p>
<p><strong>⑥<span>考法</span></strong>
问"SSD 为何随机写慢 / 什么是写放大"；给块与页参数算 WAF、GC 代价、寿命；问 TRIM 作用；问"SSD 该用什么 I/O 调度算法及原因"。踩分点：写出必须先擦后写、out-of-place 更新、WAF 公式 $1+u/(1-u)$、OP 的作用、TRIM 让无效页可见、调度目标从寻道转为并发与 QoS。</p>
<h3>6.15 磁盘调度与文件系统索引综合题</h3>
<p><strong>① 定义与直观解释</strong>
把 6.12 的调度与 5.4 的索引结构合并：一次"按 inode 间接块读文件"会产生一串块请求，这些请求的次序与位置决定了寻道总量；调度器可以重排它们。</p>
<p><strong>② 综合题 1（索引 + 调度）</strong></p>
<p>条件：磁盘 0–1999 号柱面，磁头在 500 号，正朝柱面增大方向移动；请求读取某文件的前 12 个逻辑块（12 个直接指针）与随后 4 个一级间接块。文件的块分布（柱面号）：</p>
<div><table>
<thead>
<tr>
<th>逻辑块</th>
<th>0</th>
<th>1</th>
<th>2</th>
<th>3</th>
<th>4</th>
<th>5</th>
<th>6</th>
<th>7</th>
<th>8</th>
<th>9</th>
<th>10</th>
<th>11</th>
<th>12</th>
<th>13</th>
<th>14</th>
<th>15</th>
</tr>
</thead>
<tbody>
<tr>
<td>柱面</td>
<td>520</td>
<td>480</td>
<td>610</td>
<td>300</td>
<td>700</td>
<td>450</td>
<td>800</td>
<td>250</td>
<td>900</td>
<td>150</td>
<td>1000</td>
<td>50</td>
<td>1100</td>
<td>350</td>
<td>1200</td>
<td>400</td>
</tr>
</tbody>
</table></div>
<p>（块 12–15 需先读一级间接块，假设间接块在柱面 1300，且已在内存？题中说明间接块未缓存，需先读柱面 1300。）</p>
<p><strong>问 1</strong>：FCFS 总寻道？</p>
<div><table>
<thead>
<tr>
<th>移动</th>
<th>距离</th>
</tr>
</thead>
<tbody>
<tr>
<td>500→1300（先读间接块）</td>
<td>800</td>
</tr>
<tr>
<td>1300→520→480→610→300→700→450→800→250→900→150→1000→50→1100→350→1200→400</td>
<td>780+40+130+310+400+250+350+550+650+750+850+950+1050+750+800+800</td>
</tr>
</tbody>
</table></div>
<p>计算：1300→520=780；520→480=40；480→610=130；610→300=310；300→700=400；700→450=250；450→800=350；800→250=550；250→900=650；900→150=750；150→1000=850；1000→50=950；50→1100=1050；1100→350=750；350→1200=850；1200→400=800。</p>
<p>小计 = 780+40+130+310+400+250+350+550+650+750+850+950+1050+750+850+800 = <strong>9420</strong>；加首段 800 → <strong>FCFS 总 10220 柱面</strong>。</p>
<p><strong>问 2</strong>：SSTF 总寻道？</p>
<div><table>
<thead>
<tr>
<th>当前</th>
<th>选</th>
<th>距离</th>
</tr>
</thead>
<tbody>
<tr>
<td>500</td>
<td>480</td>
<td>20</td>
</tr>
<tr>
<td>480</td>
<td>520</td>
<td>40</td>
</tr>
<tr>
<td>520</td>
<td>450</td>
<td>70</td>
</tr>
<tr>
<td>450</td>
<td>350</td>
<td>100</td>
</tr>
<tr>
<td>350</td>
<td>300</td>
<td>50</td>
</tr>
<tr>
<td>300</td>
<td>250</td>
<td>50</td>
</tr>
<tr>
<td>250</td>
<td>400</td>
<td>150</td>
</tr>
<tr>
<td>400</td>
<td>450? 已服务 → 610</td>
<td>210</td>
</tr>
<tr>
<td>610</td>
<td>700</td>
<td>90</td>
</tr>
<tr>
<td>700</td>
<td>800</td>
<td>100</td>
</tr>
<tr>
<td>800</td>
<td>900</td>
<td>100</td>
</tr>
<tr>
<td>900</td>
<td>1000</td>
<td>100</td>
</tr>
<tr>
<td>1000</td>
<td>1100</td>
<td>100</td>
</tr>
<tr>
<td>1100</td>
<td>1200</td>
<td>100</td>
</tr>
<tr>
<td>1200→150</td>
<td>150</td>
<td>1050</td>
</tr>
<tr>
<td>150→50</td>
<td>50</td>
<td>100</td>
</tr>
<tr>
<td>50→1300（间接块）</td>
<td>1300</td>
<td>1250</td>
</tr>
</tbody>
</table></div>
<p>合计 = 20+40+70+100+50+50+150+210+90+100+100+100+100+100+1050+100+1250 = <strong>3780 柱面</strong>（FCFS 的 37%）。</p>
<p><strong>问 3</strong>：LOOK（向增大方向，含间接块请求一起调度）？</p>
<p>排序：先向增大方向服务 ≥500 的：520,610,700,800,900,1000,1100,1200,1300；到最远请求 1300 折返，再服务 &lt;500 的：480,450,400,350,300,250,150,50。</p>
<div><table>
<thead>
<tr>
<th>段</th>
<th>移动</th>
<th>距离</th>
</tr>
</thead>
<tbody>
<tr>
<td>500→520→610→700→800→900→1000→1100→1200→1300</td>
<td>20+90+100+100+100+100+100+100+100</td>
<td>810</td>
</tr>
<tr>
<td>1300→480</td>
<td>820</td>
<td>820</td>
</tr>
<tr>
<td>480→450→400→350→300→250→150→50</td>
<td>30+50+50+50+50+100+100</td>
<td>430</td>
</tr>
<tr>
<td><strong>总</strong></td>
<td>—</td>
<td><strong>2060 柱面</strong></td>
</tr>
</tbody>
</table></div>
<p><strong>汇总</strong>：FCFS 10220、SSTF 3780、LOOK 2060。若寻道 $t_s=0.1\times n+3$ ms（n 为柱面数）：FCFS ≈ 1025 s，SSTF ≈ 381 s，LOOK ≈ 209 s。<strong>调度算法选择带来约 5 倍差异</strong>。</p>
<p><strong>③ 综合题 2（写放大 + 文件系统日志 + 缓存）</strong></p>
<p>应用以 4 KB 为单位随机写 100 万个 4 KB 块（共 4 GB）到 SSD 上的日志文件，块 4 KB，页 4 KB，块（擦除单位）256 页，OP 使 $u=0.8$，WAF≈5，闪存写带宽 500 MB/s，日志模式 ordered（每个事务写：数据 + 描述符 + 元数据副本 + 提交块）。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>用户写量</td>
<td>$10^6\times4$ KB</td>
<td>4 GB</td>
</tr>
<tr>
<td>闪存实际写（含 WAF）</td>
<td>4 GB × 5</td>
<td>20 GB</td>
</tr>
<tr>
<td>纯数据写耗时</td>
<td>20 GB / 500 MB/s</td>
<td><strong>40 s</strong></td>
</tr>
<tr>
<td>日志额外写（每事务 3 个 4 KB 元数据块）</td>
<td>若每写单独事务：$10^6\times12$ KB = 12 GB → ×5 = 60 GB</td>
<td>+120 s</td>
</tr>
<tr>
<td>组提交（1000 次写一事务）</td>
<td>元数据块 $1000\times3\times4$ KB = 12 MB → ×5 = 60 MB</td>
<td>+0.12 s</td>
</tr>
<tr>
<td><strong>合计</strong></td>
<td>逐次提交 160 s vs 组提交 40.12 s</td>
<td><strong>约 4 倍差距</strong></td>
</tr>
</tbody>
</table></div>
<p>若改为顺序写（把随机写缓冲后排序成顺序）：GC 的有效页搬运大幅下降（$u$ 有效降低）→ WAF 从 5 降到约 1.5 → 闪存写 6 GB → 12 s，<strong>再快 3.3 倍，累计约 13 倍</strong>。</p>
<p><strong>④ 综合题 3（读路径 + 预读 + 调度）</strong></p>
<p>读 100 MB 文件，块 4 KB（25600 块），inode 中块指针依次为 12 直接 + 一级间接（1024 项）+ 二级间接。块在柱面上的分布：前 12 块随机分散，一级间接块指向的 1024 块中 90% 连续。</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>请求</th>
<th>调度效果</th>
</tr>
</thead>
<tbody>
<tr>
<td>读 inode</td>
<td>1 次（柱面 100）</td>
<td>—</td>
</tr>
<tr>
<td>读 12 个直接块（随机位置）</td>
<td>12 次寻道</td>
<td>LOOK 排序后可省约 60% 寻道：设原 12 次平均 400 柱面 → 4800；排序后 500 柱面跨度 ≈ 800 + 局部抖动 ≈ 1200</td>
</tr>
<tr>
<td>读一级间接块</td>
<td>1 次</td>
<td>—</td>
</tr>
<tr>
<td>读 1024 个数据块（90% 连续）</td>
<td>连续段合成大请求：约 103 段</td>
<td>103 次寻道 + 顺序传输 4 MB</td>
</tr>
<tr>
<td>预读</td>
<td>每次请求预读 64 KB</td>
<td>请求数从 25600 降到 1600 → 若全随机则 1600 次寻道；本例大部分连续，实际约 200 次寻道</td>
</tr>
</tbody>
</table></div>
<p>时间估算（寻道 $0.1n+3$ ms，平均跨 300 柱面 → 33 ms/次；旋转+传输 4 MB@100 MB/s = 41 ms）：</p>
<div><table>
<thead>
<tr>
<th>方案</th>
<th>寻道次数</th>
<th>寻道时间</th>
<th>传输</th>
<th>合计</th>
</tr>
</thead>
<tbody>
<tr>
<td>无预读、无调度（FCFS，全随机）</td>
<td>25600</td>
<td>845 s</td>
<td>1.05 s</td>
<td>≈ 846 s</td>
</tr>
<tr>
<td>预读 64 KB + LOOK</td>
<td>约 220</td>
<td>7.3 s</td>
<td>1.05 s</td>
<td><strong>≈ 8.3 s（约 100 倍）</strong></td>
</tr>
</tbody>
</table></div>
<p>结论：<strong>文件系统层（预读、块分配策略尽量连续）、块层（合并排序）、设备层（调度）三层协同</strong>才能拿到百倍级收益；单靠某一层不够。这也是"现代文件系统努力做连续分配（extent）"的根本原因——把随机 I/O 变成顺序 I/O，比任何调度算法都有效。</p>
<p><strong>⑤ 踩分点（综合题模板）</strong>
1. 先算逻辑块 → 间接级别的访问次数（5.4 的表）；
2. 列出所有磁盘请求（含间接块、inode、日志块，别漏）；
3. 按指定调度算法逐步算寻道距离（声明端点/回绕口径）；
4. 加旋转与传输时间（顺序段合并算）；
5. 给出总时间并对比"无优化"基准，说明每一层优化贡献了多少倍。</p>
<p><strong>⑥<span>易错</span></strong>
1. 漏掉间接块、inode、日志/元数据块这些"隐形"请求。
2. 把顺序段当成随机逐块算寻道（预读与 extent 的意义就是避免这个）。
3. SSD 场景下套用寻道公式（SSD 寻道为 0，瓶颈是 GC 与写放大）。
4. 组提交会降低单次写的持久性窗口（崩溃可能丢最近一批），要说明这一代价。</p>
</section><section><h2><span>▾</span>七、跨章联系与贯通例题</h2>
<p>本章把操作系统与计算机组成、数据结构、计算机网络三条线打通：每条线给 2 道贯通例题，每题写完整解题步骤与踩分点。贯通题的共同特征是<strong>单一章节的知识不足以作答</strong>，必须把两个域的机制放在同一条时间轴上算账。</p>
<h3>7.1 与计算机组成（一）：陷入与中断的硬件—软件全链路</h3>
<p><strong>① 联系点梳理</strong></p>
<div><table>
<thead>
<tr>
<th>计组概念</th>
<th>OS 中的对应物</th>
<th>耦合点</th>
</tr>
</thead>
<tbody>
<tr>
<td>指令周期末尾采样中断引脚</td>
<td>中断响应时机</td>
<td>长指令（<code>rep movs</code>）拉高中断延迟</td>
</tr>
<tr>
<td>PSW / CPL / IOPL</td>
<td>内核态与用户态</td>
<td>特权检查硬件实现</td>
</tr>
<tr>
<td>段描述符 DPL、门描述符</td>
<td>系统调用入口合法性</td>
<td><code>int 0x80</code> 能否进入取决于门 DPL</td>
</tr>
<tr>
<td>中断向量表 IVT / 描述符表 IDT</td>
<td>中断分发</td>
<td>向量号×4（实模式）/×16（保护模式）</td>
</tr>
<tr>
<td>异常分类 fault / trap / abort</td>
<td>缺页重执行 vs 系统调用继续</td>
<td>保存的 PC 指向当前还是下一条</td>
</tr>
<tr>
<td>流水线精确异常</td>
<td>缺页可重启</td>
<td>按序提交保证现场精确</td>
</tr>
<tr>
<td>中断屏蔽字、优先级排队器</td>
<td>多重中断嵌套</td>
<td>响应优先级 vs 处理优先级</td>
</tr>
</tbody>
</table></div>
<p><strong>② 贯通例题 1：从 <code>int 0x80</code> 到 <code>iret</code> 的逐周期推演</strong></p>
<p><strong>题设</strong>：某机主频 2 GHz（周期 0.5 ns），指令平均 CPI = 1.2；用户程序执行 <code>int 0x80</code>（系统调用号 4 = <code>write</code>），写 1 字节到终端。微操作代价如下：特权级检查与门描述符读取 3 个周期；保存 PC/PSW/CS 到内核栈 4 个周期；切换内核栈与段寄存器 6 个周期；保存通用寄存器（14 个）14 个周期；系统调用表间接跳转 2 个周期；参数校验（<code>copy_from_user</code> 校验 1 字节 + fd 查表）约 40 个周期；终端设备状态轮询与写出 2000 个周期；恢复寄存器 14 个周期；<code>sysret</code> 恢复 PC/PSW/CS 5 个周期。</p>
<p><strong>问 1</strong>：这次系统调用共花多少个周期与多少纳秒？等价多少条普通指令？</p>
<div><table>
<thead>
<tr>
<th>阶段</th>
<th>周期数</th>
<th>归属层次</th>
</tr>
</thead>
<tbody>
<tr>
<td>特权检查 + 读门描述符</td>
<td>3</td>
<td>硬件</td>
</tr>
<tr>
<td>保存 PC/PSW/CS</td>
<td>4</td>
<td>硬件</td>
</tr>
<tr>
<td>换内核栈、加载段选择子</td>
<td>6</td>
<td>硬件</td>
</tr>
<tr>
<td>保存通用寄存器</td>
<td>14</td>
<td>软件入口</td>
</tr>
<tr>
<td>查系统调用表并跳转</td>
<td>2</td>
<td>软件</td>
</tr>
<tr>
<td>参数校验 + fd 查表</td>
<td>40</td>
<td>内核功能</td>
</tr>
<tr>
<td>设备写出（轮询完）</td>
<td>2000</td>
<td>设备/驱动</td>
</tr>
<tr>
<td>恢复寄存器</td>
<td>14</td>
<td>软件出口</td>
</tr>
<tr>
<td><code>sysret</code></td>
<td>5</td>
<td>硬件</td>
</tr>
<tr>
<td><strong>合计</strong></td>
<td><strong>2088</strong></td>
<td>—</td>
</tr>
</tbody>
</table></div>
<p>时间 $=2088\times0.5\text{ ns}=1044$ ns ≈ <strong>1.04 μs</strong>；等价普通指令数 $=2088/1.2=1740$ 条。</p>
<p><strong>问 2</strong>：其中"纯粹的调用开销"（不含设备写出）占比多少？若把 1000 次单字节写合并成 1 次 1000 字节写，写出阶段按"每字节 2 周期 + 固定 1000 周期"计，总耗时与每字节开销如何变化？</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>1000 次单字节写</th>
<th>1 次 1000 字节写</th>
</tr>
</thead>
<tbody>
<tr>
<td>每次固定开销（3+4+6+14+2+40+14+5 = 88 周期）</td>
<td>$1000\times88=88000$</td>
<td>$1\times88=88$</td>
</tr>
<tr>
<td>设备写出</td>
<td>$1000\times2000=2\,000\,000$</td>
<td>$1000\times2+1000=3000$</td>
</tr>
<tr>
<td>总周期</td>
<td>2 088 000</td>
<td>3088</td>
</tr>
<tr>
<td>总时间</td>
<td>≈ 1.044 ms</td>
<td>≈ 1.544 μs</td>
</tr>
<tr>
<td>每字节时间</td>
<td>1044 ns</td>
<td><strong>1.54 ns（约 677 倍）</strong></td>
</tr>
<tr>
<td>陷入次数</td>
<td>2000 次模式切换</td>
<td>2 次</td>
</tr>
</tbody>
</table></div>
<p><strong>结论分解</strong>：固定开销（88 周期）只占单字节写总代价的 4.2%，设备轮询占 95.8%。所以：
- 对<strong>慢设备</strong>，优化方向是减少设备交互次数（缓冲/批量），而不是优化陷入指令；
- 对<strong>快设备/页缓存命中</strong>（写出阶段降到约 50 周期），固定开销占比升到 88/(88+50)=63.8%，此时优化方向才是减少系统调用次数（如 <code>writev</code>、io_uring）。</p>
<p>这个"瓶颈随设备速度迁移"的结论，是把计组的周期账与 OS 的调用路径放在一起才能看出来的。</p>
<p><strong>问 3</strong>：若把 <code>int 0x80</code> 换成 <code>syscall</code> 指令（省去门描述符读取与段寄存器加载，固定开销从 88 降到 62 周期），慢设备场景与快设备场景分别提速多少？</p>
<div><table>
<thead>
<tr>
<th>场景</th>
<th>原周期</th>
<th>新周期</th>
<th>提速</th>
</tr>
</thead>
<tbody>
<tr>
<td>慢设备（+2000）</td>
<td>2088</td>
<td>2062</td>
<td>1.3%（几乎无感）</td>
</tr>
<tr>
<td>快设备（+50）</td>
<td>138</td>
<td>112</td>
<td><strong>1.23 倍</strong></td>
</tr>
</tbody>
</table></div>
<p><strong>踩分点</strong>：①分层列账（硬件/软件入口/内核功能/设备）②算出固定开销与设备开销的占比 ③指出瓶颈随设备速度迁移 ④给出两种优化方向各自适用的条件 ⑤结论要带倍数。</p>
<p><strong>③ 贯通例题 2：缺页异常的硬件精确性与页表遍历</strong></p>
<p><strong>题设</strong>：x86-64，4 级页表，TLB 无该页项，页 4 KB；主存访问 100 ns；磁盘读一页（含寻道+旋转+传输）12 ms；TLB 查询 15 ns（与 Cache 首段并行，不单列）；页表项全部不在 Cache 中。指令 <code>mov rax, [rbx]</code> 执行时发生缺页（该页在交换区），且该页被改写过（脏页，需先写回另一页）。</p>
<p><strong>问 1</strong>：从访存开始到指令重新执行成功，共需多少次主存访问与多少纳秒？</p>
<div><table>
<thead>
<tr>
<th>阶段</th>
<th>主存访问次数</th>
<th>时间</th>
</tr>
</thead>
<tbody>
<tr>
<td>四级页表遍历，发现 P=0</td>
<td>4</td>
<td>400 ns</td>
</tr>
<tr>
<td>陷入内核、保存现场、读 CR2</td>
<td>0（寄存器/栈，栈写在内存：算 1 次）</td>
<td>≈ 100 ns</td>
</tr>
<tr>
<td>选牺牲页、查其页表项</td>
<td>1</td>
<td>100 ns</td>
</tr>
<tr>
<td>脏页写回磁盘（换出）</td>
<td>—</td>
<td>12 ms</td>
</tr>
<tr>
<td>从交换区读入所需页</td>
<td>—</td>
<td>12 ms</td>
</tr>
<tr>
<td>更新页表项（写 1 次）</td>
<td>1</td>
<td>100 ns</td>
</tr>
<tr>
<td><code>iret</code> 返回，重执行 <code>mov</code>：TLB 仍无 → 再遍历 4 级</td>
<td>4</td>
<td>400 ns</td>
</tr>
<tr>
<td>命中，取数据</td>
<td>1</td>
<td>100 ns</td>
</tr>
<tr>
<td><strong>合计</strong></td>
<td><strong>12 次主存访问</strong></td>
<td><strong>≈ 24.0012 ms</strong></td>
</tr>
</tbody>
</table></div>
<p><strong>问 2</strong>：为什么必须"重新执行 <code>mov</code>"，硬件需要什么支持？</p>
<p>答：缺页属于 <strong>fault</strong>（故障），保存的 PC 指向<strong>当前</strong>这条未完成指令。重新执行要求硬件保证<strong>精确异常</strong>：
- 流水线中该指令之后的指令都不能提交（或已提交的必须可撤销）；
- 该指令的源操作数寄存器 <code>rbx</code> 未被修改，目的 <code>rax</code> 尚未写入；
- x86 通过按序提交（ROB/重排序缓冲在退休阶段才更新架构状态）保证：异常发生时的架构状态等价于"该指令之前全部完成、该指令及其后全部未执行"。</p>
<p>若硬件不保证精确性（如早期乱序机），则异常处理程序无法构造出可重试的现场，缺页机制无法实现——<strong>虚拟内存的可行性依赖于流水线的精确异常支持，这是 OS 与计组最深的耦合点之一</strong>。</p>
<p><strong>问 3</strong>：若该页表项中的 U/S 位为 0（内核页）而指令在用户态执行，会发生什么？与缺页有何不同？</p>
<p>答：产生<strong>保护异常（#PF，错误码含 P=1 与 US 位）</strong>，因为页<strong>已在内存</strong>（P=1）只是权限不足。OS 检查发现是用户态访问内核页 → 发送 SIGSEGV 终止进程，<strong>不调入、不重试</strong>。区分依据就是页表项的 P 位与错误码：</p>
<div><table>
<thead>
<tr>
<th>错误码位</th>
<th>含义</th>
<th>OS 动作</th>
</tr>
</thead>
<tbody>
<tr>
<td>P=0</td>
<td>页不在内存</td>
<td>调页后重执行</td>
</tr>
<tr>
<td>P=1, W/R=1</td>
<td>写了只读页</td>
<td>若是 COW 页 → 复制；否则 SIGSEGV</td>
</tr>
<tr>
<td>P=1, U/S=1</td>
<td>用户访问内核页</td>
<td>SIGSEGV</td>
</tr>
<tr>
<td>保留位被置 1</td>
<td>非法页表项</td>
<td>SIGSEGV</td>
</tr>
</tbody>
</table></div>
<p><strong>问 4</strong>：若用 2 MB 大页映射同一区域，重执行时页表遍历只需 3 级（PML4→PDPT→PD，PD 的 PS=1 直接给出 2 MB 页框），主存访问次数变为多少？TLB 覆盖率提升的定量意义？</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>4 KB 页</th>
<th>2 MB 页</th>
</tr>
</thead>
<tbody>
<tr>
<td>遍历级数</td>
<td>4</td>
<td>3</td>
</tr>
<tr>
<td>TLB 项覆盖范围</td>
<td>4 KB</td>
<td>2 MB（512 倍）</td>
</tr>
<tr>
<td>同样 512 项 TLB 覆盖</td>
<td>2 MB</td>
<td>1 GB</td>
</tr>
<tr>
<td>示例程序工作集 8 MB 的 TLB 命中率（512 项 TLB）</td>
<td>需 2048 项 → 严重不足，命中率可能 &lt;25%</td>
<td>只需 4 项 → 命中率 ≈100%</td>
</tr>
<tr>
<td>EAT（$h$=0.25 vs 0.99，其余同 4.6 题 1）</td>
<td>20+0.75×4×100+100+100 ≈ 520 ns</td>
<td>20+0.01×3×100+100+100 ≈ 223 ns（<strong>2.3 倍</strong>）</td>
</tr>
</tbody>
</table></div>
<p><strong>踩分点</strong>：①主存访问次数按"级数 + 数据 + 重执行"逐项数 ②解释精确异常与重执行的硬件前提 ③用错误码区分缺页与保护错 ④大页的收益要落到 TLB 覆盖率的乘法上（512 倍），而不只是"少一级"。</p>
<h3>7.2 与计算机组成（二）：DMA、总线控制权与 Cache 一致性</h3>
<p><strong>① 联系点梳理</strong></p>
<div><table>
<thead>
<tr>
<th>计组概念</th>
<th>OS 中的对应物</th>
<th>耦合点</th>
</tr>
</thead>
<tbody>
<tr>
<td>总线仲裁（集中式/分布式）</td>
<td>DMA 何时拿到总线</td>
<td>周期窃取 vs 突发模式</td>
</tr>
<tr>
<td>主存周期 / 存取周期</td>
<td>CPU 受阻比例</td>
<td>$t_c/T_w$</td>
</tr>
<tr>
<td>Cache 写策略（写回/写透）</td>
<td>DMA 一致性</td>
<td>脏数据在 Cache 未被看到</td>
</tr>
<tr>
<td>多核 Cache 一致性（MESI）</td>
<td>锁与自旋、内核数据</td>
<td>原子指令锁缓存行</td>
</tr>
<tr>
<td>I/O 地址空间与 MMIO</td>
<td>驱动寄存器访问</td>
<td>必须关 Cache + 屏障</td>
</tr>
<tr>
<td>中断控制器（PIC/APIC）</td>
<td>中断分发与亲和性</td>
<td>中断可在核间分发/绑定</td>
</tr>
</tbody>
</table></div>
<p><strong>② 贯通例题 1：DMA 与 CPU 争用总线的吞吐—延迟权衡</strong></p>
<p><strong>题设</strong>：单总线系统，主存存取周期 500 ns（一次可读 8 字节，总线 64 位宽）；磁盘控制器以 8 MB/s 持续传输；CPU 每条指令平均访存 1.3 次（CPI=1.2，2 GHz）；Cache 命中率 95%，命中时间 1 ns（不占总线），未命中才访问主存。</p>
<p><strong>问 1</strong>：DMA 采用周期窃取方式时，CPU 的指令吞吐下降多少？</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>设备每字到达间隔</td>
<td>8 B / 8 MB/s</td>
<td>1 μs</td>
</tr>
<tr>
<td>每次窃取占用总线</td>
<td>1 个主存周期</td>
<td>0.5 μs</td>
</tr>
<tr>
<td>总线被 DMA 占用比例</td>
<td>0.5/1</td>
<td><strong>50%</strong></td>
</tr>
<tr>
<td>CPU 需访存的比例（Cache 未命中）</td>
<td>1.3×5%</td>
<td>0.065 次/指令</td>
</tr>
<tr>
<td>无 DMA 时主存带宽需求</td>
<td>0.065×1.2×10⁹ 次/s × 8 B</td>
<td>624 MB/s</td>
</tr>
<tr>
<td>主存理论带宽</td>
<td>8 B/0.5 μs</td>
<td>1600 MB/s</td>
</tr>
<tr>
<td>DMA 吃掉的带宽</td>
<td>8 MB/s（设备实际数据量）</td>
<td>8 MB/s</td>
</tr>
</tbody>
</table></div>
<p>这里出现一个<strong>关键辨析</strong>：DMA 只"占用 50% 的时间窗"，但实际只搬运 8 MB/s 数据，占用的是<strong>总线使用权的时间片</strong>而非带宽。CPU 的 Cache 未命中请求在 DMA 持有总线时需等待，最坏等 0.5 μs。</p>
<div><table>
<thead>
<tr>
<th>情形</th>
<th>Cache 未命中的有效访存时间</th>
<th>指令时间</th>
<th>吞吐</th>
</tr>
</thead>
<tbody>
<tr>
<td>无 DMA</td>
<td>500 ns</td>
<td>$1.2\times0.5 + 0.065\times500$ = 0.6+32.5 = 33.1 ns</td>
<td>30.2 GIPS?</td>
</tr>
</tbody>
</table></div>
<p>（注意核对量纲：CPI 1.2 × 周期 0.5 ns = 0.6 ns 计算时间；访存 32.5 ns 远大于它，说明该机实际受主存限制。总指令时间 = 33.1 ns → 30.2 MIPS 量级即 3.02×10⁷ 条/s? 33.1 ns/指令 → 30.2 百万条/秒 = <strong>30.2 MIPS</strong>。）</p>
<p>| 有 DMA（未命中平均多等半个窃取窗口 0.25 μs 的概率 = 50%） | $500+0.25\times0.5\times1000$? |</p>
<p>取简化模型：未命中请求有 50% 概率撞上 DMA 占用，平均多等 $0.5/2=0.25$ μs = 250 ns → 有效访存 750 ns。</p>
<div><table>
<thead>
<tr>
<th>情形</th>
<th>有效访存时间</th>
<th>每指令时间</th>
<th>吞吐</th>
<th>相对下降</th>
</tr>
</thead>
<tbody>
<tr>
<td>无 DMA</td>
<td>500 ns</td>
<td>0.6 + 32.5 = 33.1 ns</td>
<td>30.2 MIPS</td>
<td>基准</td>
</tr>
<tr>
<td>有 DMA（周期窃取）</td>
<td>750 ns</td>
<td>0.6 + 48.75 = 49.35 ns</td>
<td>20.3 MIPS</td>
<td><strong>下降 33%</strong></td>
</tr>
<tr>
<td>有 DMA（突发，16 字/次）</td>
<td>撞上概率低（占用时间窗更集中），但最长停顿 8 μs</td>
<td>—</td>
<td>平均接近 30 MIPS，最坏延迟差 16 倍</td>
<td>吞吐好、延迟抖动大</td>
</tr>
</tbody>
</table></div>
<p><strong>问 2</strong>：如何消除这部分损失？给出三种方案并量化。</p>
<div><table>
<thead>
<tr>
<th>方案</th>
<th>原理</th>
<th>效果</th>
</tr>
</thead>
<tbody>
<tr>
<td>加大 Cache / 提高命中率到 99%</td>
<td>减少访存比例：0.065→0.013</td>
<td>每指令 0.6+0.013×750=10.35 ns → <strong>96.6 MIPS（3.2 倍）</strong></td>
</tr>
<tr>
<td>独立 I/O 总线 / DMA 走另一条路径</td>
<td>不与 CPU 争同一总线</td>
<td>争用降至 0，恢复到 30.2 MIPS 以上</td>
</tr>
<tr>
<td>提高设备批量（8 MB/s 改成突发 64 B 一次）</td>
<td>窃取次数降 8 倍</td>
<td>撞上概率降到 6.25% → 有效访存 531 ns → 34.9 MIPS</td>
</tr>
</tbody>
</table></div>
<p><strong>问 3</strong>：若系统为多核（4 核），DMA 写入的内存区域正被核 2 的 L1 缓存（写回、独占态）持有，会发生什么？谁来负责保证正确？</p>
<p>答：<strong>DMA 与 Cache 一致性问题</strong>。DMA 直接写主存，而核 2 的 L1 中仍持有该行的旧副本（甚至脏数据），后续核 2 读会读到陈旧值；若核 2 之后写回，还会把 DMA 写入的数据覆盖掉。</p>
<p>解决途径（OS 与硬件分工）：</p>
<div><table>
<thead>
<tr>
<th>方案</th>
<th>谁做</th>
<th>代价</th>
</tr>
</thead>
<tbody>
<tr>
<td>驱动在启动 DMA 前对该区间做 cache clean/invalidate（DMA API：<code>dma_map_single</code>）</td>
<td>OS（驱动）</td>
<td>软件开销 + 可能的整行刷新</td>
</tr>
<tr>
<td>硬件一致性互连（如 ARM CCI、Intel 的 snoop）让 DMA 发起嗅探</td>
<td>硬件</td>
<td>总线流量增加、延迟上升</td>
</tr>
<tr>
<td>使用非缓存（uncached/WC）映射的 DMA 缓冲区</td>
<td>OS（页表 PCD/PWT 位）</td>
<td>CPU 访问该缓冲变慢（每次都走内存）</td>
</tr>
</tbody>
</table></div>
<p><strong>结论</strong>：IO 缓冲区的"是否可缓存"是<strong>页表项属性（4.4 的 PCD 位）与设备 DMA 语义的联合决策</strong>，属于 OS 与计组的交叉责任区；漏做 invalidate 是真实系统中极难调试的 bug（表现为"偶尔读到旧数据"）。</p>
<p><strong>③ 贯通例题 2：原子指令、自旋锁与缓存一致性</strong></p>
<p><strong>题设</strong>：4 核系统，每核私有 L1/L2，共享 L3；缓存行 64 B；MESI 协议。锁变量 <code>lock</code> 与高频只读变量 <code>cfg</code> 位于同一缓存行（地址相差 8 B）。1000 万次循环：每次先读 <code>cfg</code>，再用自旋锁保护一次 20 ns 的临界区。</p>
<p><strong>问 1</strong>：每次加锁/解锁在总线上产生多少次缓存行迁移？总耗时多少？</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>总线事务</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>核 A 执行 <code>lock cmpxchg</code>（TS）</td>
<td>读独占（Read-For-Ownership）</td>
<td>该行在其他核置 Invalid，A 得 Modified：1 次迁移</td>
</tr>
<tr>
<td>临界区（20 ns）</td>
<td>无</td>
<td>—</td>
</tr>
<tr>
<td>核 A 写 0 释放锁</td>
<td>已在 Modified 态，本地写</td>
<td>0 次迁移（但行仍为 Modified）</td>
</tr>
<tr>
<td>核 B 下次 TS</td>
<td>RFO，行从 A 转到 B</td>
<td>1 次迁移</td>
</tr>
<tr>
<td><strong>每次加锁+解锁</strong></td>
<td><strong>约 2 次缓存行迁移</strong></td>
<td>—</td>
</tr>
</tbody>
</table></div>
<p>设跨核迁移一次 80 ns（含一致性协议握手）：锁相关开销 $=2\times80=160$ ns/次；加上临界区 20 ns → 180 ns/次。1000 万次 → <strong>1.8 s</strong>，等效 5.56 百万次/s。</p>
<p><strong>问 2</strong>：<code>cfg</code> 与 <code>lock</code> 同处一行的后果（伪共享）是什么？量化。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>值</th>
</tr>
</thead>
<tbody>
<tr>
<td>每次锁迁移都会使其他核的 <code>cfg</code> 副本失效</td>
<td>是（同一行）</td>
</tr>
<tr>
<td>每次循环读 <code>cfg</code> 需重新取行</td>
<td>若行已被别人拿走 → 远程读 80 ns</td>
</tr>
<tr>
<td>无伪共享时读 <code>cfg</code></td>
<td>L1 命中 1 ns</td>
</tr>
<tr>
<td>伪共享额外代价</td>
<td>约 79 ns/次 → 1000 万次多花 <strong>0.79 s（总时间增加 44%）</strong></td>
</tr>
</tbody>
</table></div>
<p>修复：把 <code>lock</code> 单独对齐到缓存行（<code>alignas(64)</code>），或在两者之间填充 56 字节。</p>
<p><strong>问 3</strong>：若把自旋锁换成 ticket lock（公平排队），4 个核各跑 1000 万次临界区，总时间如何变化？</p>
<div><table>
<thead>
<tr>
<th>锁类型</th>
<th>等待者行为</th>
<th>每次释放引发的迁移</th>
<th>公平性</th>
</tr>
</thead>
<tbody>
<tr>
<td>朴素 TAS 自旋锁</td>
<td>所有等待者反复 RFO 抢同一行</td>
<td>每次释放引发 $n$ 个等待者竞争 → 约 $2n$ 次迁移</td>
<td>不公平（可能同核连抢），但本核连抢时反而快</td>
</tr>
<tr>
<td>Ticket lock</td>
<td>等待者自旋读 <code>owner</code>（只读共享态，<strong>不产生 RFO</strong>）</td>
<td>释放时只有 1 个写 <code>owner++</code> → 2 次迁移</td>
<td>严格 FIFO</td>
</tr>
</tbody>
</table></div>
<div><table>
<thead>
<tr>
<th>项</th>
<th>TAS</th>
<th>Ticket</th>
</tr>
</thead>
<tbody>
<tr>
<td>每次加锁总线迁移</td>
<td>≈ 2×竞争度（平均 4 核时约 4–8 次）</td>
<td><strong>2 次</strong></td>
</tr>
<tr>
<td>预估每次开销</td>
<td>320–640 ns</td>
<td>160 ns</td>
</tr>
<tr>
<td>4000 万次总时间</td>
<td>12.8–25.6 s</td>
<td><strong>6.4 s（2–4 倍）</strong></td>
</tr>
<tr>
<td>等待时的总线占用</td>
<td>高（饥饿式 RFO 风暴）</td>
<td>低（共享态读）</td>
</tr>
</tbody>
</table></div>
<p><strong>结论</strong>：<strong>锁的实现质量主要由缓存一致性流量决定，而不是由指令条数决定</strong>；自旋等待应"自旋在只读变量上"（ticket lock、MCS lock 把每个等待者自旋在自己的本地节点上，迁移次数降到 $O(1)$/次释放且与核数无关）。</p>
<p><strong>踩分点</strong>：①数出每次加锁的缓存行迁移次数（RFO 语义）②识别伪共享并量化（同行的无关变量被拖累）③比较三种锁的一致性流量 ④指出 MCS 锁把等待者自旋在本地节点上，$O(1)$ 迁移 ⑤结论落到"锁的性能 = 一致性流量"。</p>
<h3>7.3 与数据结构（一）：位图、队列、堆、B+ 树在 OS 中的落地</h3>
<p><strong>① 联系点梳理</strong></p>
<div><table>
<thead>
<tr>
<th>数据结构</th>
<th>OS 中的用途</th>
<th>关键复杂度</th>
</tr>
</thead>
<tbody>
<tr>
<td>位图（bitset）</td>
<td>空闲盘块/页框管理（5.7）、文件描述符分配、内存伙伴系统阶位图</td>
<td>分配 $O(n/w)$ 字扫描；空间 $n/8$ 字节</td>
</tr>
<tr>
<td>队列（环形/链表/优先级）</td>
<td>就绪队列、等待队列、请求队列（电梯）、SPOOLing 打印队列、管道环形缓冲</td>
<td>入队出队 $O(1)$</td>
</tr>
<tr>
<td>堆（小根堆）</td>
<td>定时器管理、EDF 最早截止期优先、CFS 用红黑树（$O(\log n)$ 且支持前驱）</td>
<td>插入/删除 $O(\log n)$</td>
</tr>
<tr>
<td>散列表</td>
<td>页缓存（<code>address_space</code> 基数树/哈希）、dentry 缓存、inode 哈希表、TLB、倒排页表</td>
<td>均摊 $O(1)$</td>
</tr>
<tr>
<td>B+ 树</td>
<td>文件系统目录索引（NTFS、XFS、btrfs）、Extent 树</td>
<td>查找 $O(\log_m n)$，范围扫描友好</td>
</tr>
</tbody>
</table></div>
<p><strong>② 贯通例题 1：位图分配字的加速与伙伴系统的位图实现</strong></p>
<p><strong>题设</strong>：磁盘 8 GB，块 4 KB → $n=2\,097\,152$ 块，用 32 位字组成的位图管理空闲块，空闲率 50% 且随机分布。</p>
<p><strong>问 1</strong>：位图多大？找一个连续 8 块的空闲区，最坏与平均各需检查多少个字？</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>位图位数</td>
<td>2 097 152</td>
<td>—</td>
</tr>
<tr>
<td>位图字节</td>
<td>/8</td>
<td>256 KB（占 64 个 4 KB 块）</td>
</tr>
<tr>
<td>位图字数（32 位）</td>
<td>$2\,097\,152/32$</td>
<td>65 536 字</td>
</tr>
<tr>
<td>逐位扫描最坏</td>
<td>65536×32 位</td>
<td>2 097 152 次位测试</td>
</tr>
<tr>
<td>字级加速：全 1 的字可整字跳过</td>
<td>空闲 50% 且随机 → 一个 32 位字全为 1 的概率 $0.5^{32}\approx2.3\times10^{-10}$；全 0 的概率同</td>
<td>几乎每个字都需检查，但可用 <code>ctz</code>/<code>ffs</code> 指令一次定位 → <strong>每字 1 条指令</strong></td>
</tr>
<tr>
<td>平均检查字数（找 8 连续位）</td>
<td>需跨字时概率低；平均约 2–3 个字</td>
<td>约 <strong>3 次字读取</strong></td>
</tr>
<tr>
<td>加速比</td>
<td>逐位 vs 字级</td>
<td>约 $24/3\approx8$ 倍（常数因子，但热点路径上很关键）</td>
</tr>
</tbody>
</table></div>
<p>用硬件指令 <code>bsf</code>/<code>tzcnt</code>（找第一个 1）把"逐位循环"变成"整字跳过 + 一条位指令"，这是 OS 中位图操作的标准优化；对应到数据结构课，就是"用机器字宽 $w$ 做常数因子优化"。</p>
<p><strong>问 2</strong>：伙伴系统用"每阶一个空闲链表 + 位图标记"实现时，如何 $O(1)$ 判断伙伴是否可合并？</p>
<p>答：块首地址 $a$、阶 $k$，伙伴地址 $=a\oplus(2^k\times P)$（$P$=页大小字节）。用一个位图记录"每阶每块的空闲/分裂状态"，则判断伙伴是否空闲是<strong>一次位测试</strong> $O(1)$，合并后升阶继续（最多 $\log(M/P)$ 次）。这解释了 4.12 中"合并只需查唯一伙伴"为什么高效：地址异或 + 位测试，无须遍历链表。</p>
<div><table>
<thead>
<tr>
<th>操作</th>
<th>复杂度</th>
<th>数据结构支撑</th>
</tr>
</thead>
<tbody>
<tr>
<td>分配 $2^k$</td>
<td>$O(\max\_order-k)$ 向上找非空链表</td>
<td>每阶链表头数组</td>
</tr>
<tr>
<td>拆分</td>
<td>$O(k)$ 次链表插入</td>
<td>双向循环链表（<code>list.h</code> 侵入式）</td>
</tr>
<tr>
<td>释放与合并</td>
<td>$O(\max\_order)$ 次位测试</td>
<td>位图 + 异或</td>
</tr>
<tr>
<td>判断碎片率</td>
<td>$O(\max\_order)$</td>
<td>各阶链表长度统计</td>
</tr>
</tbody>
</table></div>
<p><strong>③ 贯通例题 2：定时器堆、EDF 与就绪队列的选择</strong></p>
<p><strong>题设</strong>：系统有 $N=100000$ 个周期性实时任务（简化为仅比较调度数据结构），每 10 ms 有一次调度决策；另有 100 万个定时器（多数会先被取消）。</p>
<p><strong>问 1</strong>：EDF 每个就绪事件要选"绝对截止期最早"的任务，比较四种实现的总比较次数（1 秒内，假设每秒有 $10^6$ 次就绪/完成事件）。</p>
<div><table>
<thead>
<tr>
<th>实现</th>
<th>选最小</th>
<th>插入</th>
<th>每秒总操作</th>
<th>比较次数量级</th>
</tr>
</thead>
<tbody>
<tr>
<td>无序数组</td>
<td>$O(n)$，10 万</td>
<td>$O(1)$</td>
<td>$10^6$ 次选择</td>
<td>$10^6\times10^5=10^{11}$（不可行）</td>
</tr>
<tr>
<td>有序数组</td>
<td>$O(1)$</td>
<td>$O(n)$ 搬移</td>
<td>$10^6$ 次插入</td>
<td>同样 $10^{11}$ 次搬移</td>
</tr>
<tr>
<td>小根堆</td>
<td>$O(\log n)\approx17$</td>
<td>$O(\log n)\approx17$</td>
<td>$2\times10^6$ 次操作</td>
<td>$\approx3.4\times10^7$（<strong>可行</strong>）</td>
</tr>
<tr>
<td>红黑树</td>
<td>$O(\log n)$ + 可找前驱</td>
<td>$O(\log n)$</td>
<td>同上</td>
<td>同量级，且支持"按 vruntime 取最左"</td>
</tr>
</tbody>
</table></div>
<p>结论：<strong>调度器的核心是"按某个键取最小 + 动态改键"</strong>，堆/红黑树是唯一可行选择；CFS 用红黑树而非堆，因为它还需要"删除任意节点（进程睡眠）"与"取最左"，红黑树两者都是 $O(\log n)$，而二叉堆删除任意节点需先定位（$O(n)$）除非另建索引。</p>
<p><strong>问 2</strong>：100 万个定时器，多数会被取消，比较"小根堆"与"时间轮（timing wheel）"。</p>
<div><table>
<thead>
<tr>
<th>结构</th>
<th>插入</th>
<th>取消</th>
<th>到期处理</th>
<th>内存</th>
<th>适用</th>
</tr>
</thead>
<tbody>
<tr>
<td>小根堆</td>
<td>$O(\log n)\approx20$</td>
<td>延迟删除（标记 + 到期丢弃）$O(1)$，或 $O(n)$ 查找</td>
<td>$O(\log n)$/个</td>
<td>$O(n)$</td>
<td>数量中等、超时分散</td>
</tr>
<tr>
<td>分级时间轮（如 5 级，每级 64 槽）</td>
<td>$O(1)$（取模定位 + 链入）</td>
<td>$O(1)$（若在轮内）</td>
<td>$O(1)$ 均摊，一次处理整槽链表</td>
<td>固定槽数 + $O(n)$ 节点</td>
<td>大量定时器、可容忍精度（级联时略慢）</td>
</tr>
</tbody>
</table></div>
<p>量化：设每秒新增 100 万个定时器、取消 90 万个、到期 10 万个。</p>
<div><table>
<thead>
<tr>
<th>结构</th>
<th>每秒操作代价</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>小根堆（延迟删除）</td>
<td>插入 $10^6\times20=2\times10^7$ + 到期 $10^5\times20=2\times10^6$ + 取消标记 $0.9\times10^6\times1$</td>
<td>≈ $2.1\times10^7$ 次操作，但被取消的 90 万个仍占据堆 → 堆规模膨胀到近 100 万，<code>cancel</code> 后真正弹出要等到期，内存与遍历浪费</td>
</tr>
<tr>
<td>分级时间轮</td>
<td>插入 $10^6\times1$ + 取消 $0.9\times10^6\times1$ + 到期 $10^5\times1$</td>
<td>≈ $2\times10^6$ 次操作（约 <strong>10 倍</strong>优势），且取消即时回收</td>
</tr>
</tbody>
</table></div>
<p>这就是 Linux 从 <code>timer_list</code>（早期基于级联队列）到 <code>hrtimer</code>（红黑树，追求精度）与 <code>tickless</code>/NO_HZ（时间轮思想）并存的工程原因：<strong>精度与吞吐的取舍由数据结构决定</strong>。</p>
<p><strong>问 3</strong>：把"就绪队列"从单链表换成多级反馈队列（MLFQ，3 级）后，一次调度的开销与公平性如何变化？</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>单队列 FIFO</th>
<th>MLFQ</th>
</tr>
</thead>
<tbody>
<tr>
<td>选下一个</td>
<td>$O(1)$ 取头</td>
<td>$O(1)$ 找最高非空级（位图 3 位）</td>
</tr>
<tr>
<td>入队/降级</td>
<td>$O(1)$</td>
<td>$O(1)$ 尾插 + 可能跨级</td>
</tr>
<tr>
<td>每次时钟中断工作</td>
<td>时间片递减</td>
<td>同上 + 时间片到则降级（可能多级）</td>
</tr>
<tr>
<td>数据结构</td>
<td>1 个队列</td>
<td>3 个队列 + 1 个 3 位位图（用 <code>bsf</code> 找最高级，1 条指令）</td>
</tr>
<tr>
<td>效果</td>
<td>无法区分 I/O 密集与 CPU 密集</td>
<td>I/O 密集型留在高级（响应快），CPU 密集型沉到低级（少占 CPU）</td>
</tr>
</tbody>
</table></div>
<p><strong>踩分点</strong>：①给出每种结构的复杂度并代入实际数字得到总量级，说明"不可行"的阈值 ②解释 CFS 为何用红黑树而非堆（要支持删除任意节点与取最左）③时间轮的 $O(1)$ 来源（取模定位 + 槽链表）与精度代价 ④MLFQ 的位图加速（3 位 <code>bsf</code>）⑤结论落到"OS 的性能往往由所选数据结构的常数因子决定"。</p>
<h3>7.4 与数据结构（二）：散列表与 B+ 树在页缓存、目录与 inode 管理中的落地</h3>
<p><strong>① 联系点梳理</strong></p>
<div><table>
<thead>
<tr>
<th>结构</th>
<th>OS 用途</th>
<th>冲突/平衡策略与 OS 约束</th>
</tr>
</thead>
<tbody>
<tr>
<td>散列表</td>
<td>dentry/inode 缓存、页缓存、TLB、倒排页表、套接字查找（连接表）</td>
<td>不能用动态扩容太频繁（内核不能随便睡），常用固定桶 + 链；并发用桶锁或 RCU</td>
</tr>
<tr>
<td>基数树 / 区间树</td>
<td>页缓存按文件偏移索引、<code>mmap</code> 的 VMA 区间查找、内存区红黑树</td>
<td>支持"按区间查"与"按页索引快速定位"</td>
</tr>
<tr>
<td>B+ 树</td>
<td>目录索引（XFS/NTFS/btrfs）、Extent 树、数据库与文件系统的共用结构</td>
<td>节点 = 一个盘块；高度 3–4 即可索引亿级文件；范围扫描只需叶子链表</td>
</tr>
</tbody>
</table></div>
<p><strong>② 贯通例题 1：inode 散列表与 dentry 缓存的命中率账</strong></p>
<p><strong>题设</strong>：系统内存 8 GB，其中页缓存可用 4 GB；文件平均 4 KB、页 4 KB；目录项平均 32 B（含哈希与指针开销），inode 内存副本 512 B。工作负载：热点文件集 200 万个（共 8 GB 数据），热点工作集 1 GB；路径平均深度 4 层。</p>
<p><strong>问 1</strong>：若 dentry 缓存与 inode 缓存容量不足，会发生什么？算一下全部缓存 200 万个文件的 dentry 与 inode 需要多少内存。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>dentry</td>
<td>$2\times10^6\times32$ B</td>
<td>64 MB</td>
</tr>
<tr>
<td>inode</td>
<td>$2\times10^6\times512$ B</td>
<td><strong>1 GB</strong></td>
</tr>
<tr>
<td>合计元数据</td>
<td>—</td>
<td>≈ 1.06 GB</td>
</tr>
<tr>
<td>页缓存可容纳热点工作集</td>
<td>1 GB / 4 KB</td>
<td>262144 页</td>
</tr>
<tr>
<td>剩余给元数据的页缓存空间（4 GB 预算）</td>
<td>4 GB − 1 GB</td>
<td>3 GB（足够放 1.06 GB 元数据）</td>
</tr>
</tbody>
</table></div>
<p><strong>问 2</strong>：若把 inode 内存副本瘦身到 256 B（去掉不常用字段、按需分配扩展），能多缓存多少文件？</p>
<div><table>
<thead>
<tr>
<th>方案</th>
<th>单文件元数据</th>
<th>3 GB 可缓存文件数</th>
</tr>
</thead>
<tbody>
<tr>
<td>512 B inode</td>
<td>544 B</td>
<td>≈ 578 万</td>
</tr>
<tr>
<td>256 B inode</td>
<td>288 B</td>
<td>≈ <strong>1093 万（1.9 倍）</strong></td>
</tr>
</tbody>
</table></div>
<p><strong>这就是"内核数据结构瘦身直接等于可缓存文件数"的定量关系</strong>——元数据体积决定了目录操作的磁盘 I/O 频率。</p>
<p><strong>问 3</strong>：散列表设计。inode 哈希表以 (超级块号, inode 号) 为键，桶数取 2 的幂；期望平均链长 ≤ 2，需要多少桶？若并发访问用"每桶一把自旋锁"，4 核上锁竞争概率如何？</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>需要的桶数</td>
<td>$2\times10^6/2$</td>
<td>$10^6$ → 取 $2^{20}=1\,048\,576$ 桶</td>
</tr>
<tr>
<td>桶指针数组</td>
<td>$2^{20}\times8$ B</td>
<td>8 MB</td>
</tr>
<tr>
<td>节点结构（含 next、hash、引用计数）</td>
<td>约 40 B × 200 万</td>
<td>80 MB（与 dentry 分开算）</td>
</tr>
<tr>
<td>4 核同时查不同桶的概率</td>
<td>桶数远大于核数</td>
<td>冲突概率 $\approx 1-(1-1/2^{20})^4\approx3.8\times10^{-6}$ → <strong>几乎无竞争</strong></td>
</tr>
<tr>
<td>优化：改用 RCU 遍历无锁读</td>
<td>读侧不加锁</td>
<td>读性能随核数线性扩展（见 3.19）</td>
</tr>
</tbody>
</table></div>
<p><strong>③ 贯通例题 2：目录用 B+ 树 vs 线性表的检索 I/O</strong></p>
<p><strong>题设</strong>：文件系统有 $n=10^8$ 个文件（1 亿）。目录项 64 B，盘块 4 KB（每块 64 项）。B+ 树以文件名为键，节点 = 1 个盘块，每节点平均装 64 个键（内部节点 键+指针 ≈ 64 B），填充因子 70% → 有效分叉约 45。</p>
<p><strong>问 1</strong>：三种目录组织的查找读盘次数与总 I/O？</p>
<div><table>
<thead>
<tr>
<th>组织</th>
<th>查找代价</th>
<th>数值</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>线性表（无序）</td>
<td>平均 $n/2$ 项比较 → 读盘 $\frac{n/2}{64}$ 块</td>
<td>$\approx 781\,250$ 次读盘</td>
<td>完全不可行</td>
</tr>
<tr>
<td>有序表 + 二分</td>
<td>$\log_2(10^8)\approx27$ 次比较，但每次比较可能跨块</td>
<td>约 27 次读盘</td>
<td>可行但插入要搬移（平均搬 $n/2$ 项 = 781250 次项移动 ≈ 12210 块写）</td>
</tr>
<tr>
<td>哈希目录</td>
<td>均摊 1–2 次读盘</td>
<td>≈ 1.4 次</td>
<td>最快，但<strong>不支持范围/前缀查询</strong>（如 <code>ls</code> 按序、通配匹配）</td>
</tr>
<tr>
<td>B+ 树（分叉 45）</td>
<td>高度 $h=\lceil\log_{45}(10^8/45)\rceil\approx\lceil\log_{45}(2.2\times10^6)\rceil=\lceil 3.96\rceil=4$</td>
<td><strong>4 次读盘</strong>（叶节点含 64 项，再比较）</td>
<td>支持范围扫描（叶子链表）</td>
</tr>
</tbody>
</table></div>
<p>验算高度：$45^1=45$，$45^2=2025$，$45^3=91125$，$45^4=4.1\times10^6$ &gt; $10^8/45$。叶子数 $=10^8/64\approx1.56\times10^6$ 个叶块；根下第一层节点数 $=\lceil1.56\times10^6/45\rceil=34667$；第二层 $=\lceil34667/45\rceil=771$；第三层 $=\lceil771/45\rceil=18$；第四层=1（根）。故<strong>树高 4（根 + 3 层内部 + 叶）</strong>，任一次查找读 4 个盘块。</p>
<p><strong>问 2</strong>：若根目录到目标目录需经过 3 层子目录，每层一次 B+ 树查找，总读盘次数？与"inode 式线性目录"（每层目录平均 1000 项、16 B 项）相比如何？</p>
<div><table>
<thead>
<tr>
<th>方案</th>
<th>每层读盘</th>
<th>3 层合计</th>
<th>加打开文件的 inode 读取</th>
</tr>
</thead>
<tbody>
<tr>
<td>B+ 树目录</td>
<td>4</td>
<td>12</td>
<td>+1（读目标 inode，若在叶中则已含） → 约 12–13</td>
</tr>
<tr>
<td>线性目录（16 B 项，1000 项/层 → 约 4 块/层，平均扫 2 块）</td>
<td>2</td>
<td>6</td>
<td>+1 → 7</td>
</tr>
<tr>
<td>线性目录但每层 10 万项（约 391 块，平均扫 196 块）</td>
<td>196</td>
<td>588</td>
<td>+1 → 589</td>
</tr>
</tbody>
</table></div>
<p><strong>结论</strong>：目录小时线性表足够（且常数小、实现简单，这正是传统 Unix 用线性目录的原因）；目录大到数千项以上时必须上哈希或 B+ 树。<strong>数据结构的选型阈值由"目录项数 × 项大小 / 块长"决定</strong>，是一个可以算出来的数：</p>
$$
\text{线性目录平均读盘}=\frac{n/2}{B/e}=\frac{n\cdot e}{2B}
$$
<p>令其等于 B+ 树的 4 次：$\dfrac{n\times64}{2\times4096}=4\Rightarrow n=512$。<strong>即：目录项超过约 500 个时，B+ 树开始优于线性表</strong>（本参数下）。</p>
<p><strong>问 3</strong>：B+ 树节点为什么取"恰好一个盘块"？若节点取 2 个盘块（8 KB），树高与 I/O 如何变化？</p>
<div><table>
<thead>
<tr>
<th>节点大小</th>
<th>分叉（键 64 B，填充 70%）</th>
<th>叶子数</th>
<th>树高</th>
<th>每次查找读盘（字节）</th>
</tr>
</thead>
<tbody>
<tr>
<td>4 KB</td>
<td>45</td>
<td>1.56×10⁶</td>
<td>4</td>
<td>4 块 = 16 KB</td>
</tr>
<tr>
<td>8 KB</td>
<td>90</td>
<td>781250（每叶 128 项）</td>
<td>$\lceil\log_{90}(781250/90)\rceil=\lceil2.6\rceil=3$ → 根+2层+叶 = 3?</td>
<td></td>
</tr>
</tbody>
</table></div>
<p>验算：$90^2=8100$，$90^3=729000$ ≥ 781250/90=8681？8681 &gt; 8100 → 需 4 层内部？重算：叶 781250 个 → 上一层 $\lceil781250/90\rceil=8681$ 个 → 再上 $\lceil8681/90\rceil=97$ → 再上 $\lceil97/90\rceil=2$ → 根 1。层数 = 根(1) + 97 + 8681 + 781250 叶 → 查找路径 = 4 个节点 = <strong>4×8 KB = 32 KB 读盘</strong>。</p>
<div><table>
<thead>
<tr>
<th>节点大小</th>
<th>树高（读节点数）</th>
<th>读盘字节</th>
<th>结论</th>
</tr>
</thead>
<tbody>
<tr>
<td>4 KB</td>
<td>4</td>
<td>16 KB</td>
<td>优（读得少）</td>
</tr>
<tr>
<td>8 KB</td>
<td>4</td>
<td>32 KB</td>
<td>差（树高没降，读的字节翻倍）</td>
</tr>
<tr>
<td>64 KB</td>
<td>3（$720$ 分叉）</td>
<td>192 KB</td>
<td>更差</td>
</tr>
</tbody>
</table></div>
<p><strong>结论</strong>：节点大小应取"一次物理 I/O 的最小单位"（=1 个盘块），因为树高随分叉呈对数下降、而每次读的字节线性上升，对数收益抵不过线性代价。这是"B+ 树节点 = 盘块"这条工程铁律的定量证明。</p>
<p><strong>踩分点</strong>：①写出线性/哈希/B+ 树三种的读盘公式并代入 $n=10^8$ ②逐层验算 B+ 树高度（写出每层节点数）③算出"线性 vs B+ 树"的交叉点 $n\approx512$ ④论证节点大小 = 盘块（对数收益 vs 线性代价）⑤把元数据体积与可缓存文件数联系起来。</p>
<h3>7.5 与网络（一）：协议栈缓冲区、socket 与文件描述符</h3>
<p><strong>① 联系点梳理</strong></p>
<div><table>
<thead>
<tr>
<th>网络概念</th>
<th>OS 机制</th>
<th>耦合点</th>
</tr>
</thead>
<tbody>
<tr>
<td>socket</td>
<td>一种特殊文件，占 fd</td>
<td>统一 VFS 接口，<code>read/write</code> 走 <code>sock_read</code>/<code>sock_sendmsg</code></td>
</tr>
<tr>
<td>发送/接收缓冲区</td>
<td>内核 socket 结构中的 sk_buff 队列</td>
<td>决定 <code>write</code> 何时返回、<code>TCP window</code> 大小</td>
</tr>
<tr>
<td>网卡中断 + NAPI</td>
<td>中断上半部 + 软中断轮询</td>
<td>高速网络必须"中断+轮询"混合（6.2 的中断频率账）</td>
</tr>
<tr>
<td>零拷贝（sendfile/splice）</td>
<td>避免内核→用户→内核的拷贝</td>
<td>数据从页缓存直接进网卡</td>
</tr>
<tr>
<td>拥塞窗口、接收窗口</td>
<td>影响 socket 缓冲区水位</td>
<td>应用 <code>write</code> 阻塞条件</td>
</tr>
</tbody>
</table></div>
<p><strong>② 贯通例题 1：一次 <code>send()</code> 到网卡的拷贝次数与 CPU 周期账</strong></p>
<p><strong>题设</strong>：进程调用 <code>send(fd, buf, 1 MB, 0)</code>，TCP 已建立，发送缓冲区 128 KB，MSS 1448 B；内存拷贝带宽 8 GB/s；系统调用固定开销 88 周期（见 7.1）；网卡线速 10 Gbps（1.25 GB/s）；每次 TCP 段处理（协议头、校验和、拥塞控制）约 3000 周期；页缓存/DMA 传输另计。</p>
<p><strong>问 1</strong>：1 MB 数据要几次系统调用、被拷贝多少字节、CPU 花多少周期？</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>发送缓冲区容量</td>
<td>128 KB</td>
<td>—</td>
</tr>
<tr>
<td>一次 <code>send</code> 能送入多少</td>
<td>内核从用户 buf 拷贝到 sk_buff 直到缓冲区满 → 若阻塞模式则 <code>send</code> 会分多次返回；按"循环写直到全部送入"计</td>
<td>$1024/128=8$ 次"填满"事件</td>
</tr>
<tr>
<td>用户→内核拷贝</td>
<td>1 MB（<strong>必付一次</strong>）</td>
<td>1 MB / 8 GB/s = 128 μs</td>
</tr>
<tr>
<td>分段数</td>
<td>1 MB / 1448 B ≈ 724 段</td>
<td>—</td>
</tr>
<tr>
<td>协议处理</td>
<td>724×3000</td>
<td>2.17×10⁶ 周期 ≈ 1.09 ms @2 GHz</td>
</tr>
<tr>
<td>系统调用</td>
<td>设应用每 64 KB 调一次 → 16 次 ×88 周期</td>
<td>1408 周期 ≈ 0.7 μs</td>
</tr>
<tr>
<td>网卡发完 1 MB</td>
<td>1 MB/1.25 GB/s</td>
<td>0.84 ms</td>
</tr>
<tr>
<td><strong>CPU 总时间</strong></td>
<td>128 μs + 1.09 ms + 0.7 μs</td>
<td><strong>≈ 1.22 ms</strong></td>
</tr>
</tbody>
</table></div>
<p><strong>问 2</strong>：改用 <code>sendfile(out_fd, in_fd, ...)</code> 把文件直接发给 socket，能省多少？</p>
<div><table>
<thead>
<tr>
<th>路径</th>
<th>拷贝次数</th>
<th>拷贝字节（1 MB 文件）</th>
<th>CPU 时间</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>read</code> + <code>write</code></td>
<td>磁盘→页缓存（DMA，不占 CPU）、页缓存→用户（1 MB）、用户→内核 socket 缓冲（1 MB）、内核→网卡（DMA/scatter-gather 可省）</td>
<td>CPU 拷贝 2 MB → 256 μs</td>
<td>≈ 1.35 ms</td>
</tr>
<tr>
<td><code>sendfile</code></td>
<td>页缓存→socket 缓冲？真正零拷贝实现：把页缓存的页以 <code>skb</code> 的片段引用（get_page）挂到发送队列，网卡 DMA 直接从页缓存取</td>
<td><strong>CPU 拷贝 0 MB</strong></td>
<td>≈ 1.09 ms（只剩协议处理）</td>
</tr>
<tr>
<td>提速</td>
<td>—</td>
<td>拷贝降为 0</td>
<td><strong>约 1.24 倍</strong>；若文件很大（100 MB）协议处理摊薄后提速更明显：2 MB×100 /8GB/s = 26 ms → 省 26 ms，相对 10 Gbps 传输 84 ms 仍是显著比例</td>
</tr>
</tbody>
</table></div>
<p>若网卡不支持 scatter-gather 或页缓存页不可 DMA（如高位内存），则仍需一次内核内拷贝 → 只省掉"用户态那一次"，CPU 拷贝从 2 MB 降到 1 MB。</p>
<p><strong>问 3</strong>：socket 发送缓冲区 128 KB 与 TCP 窗口的关系？应用 <code>write</code> 何时阻塞？</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>关系</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>SO_SNDBUF</code> = 128 KB</td>
<td>内核为已发送未确认 + 未发送的数据预留的上限</td>
</tr>
<tr>
<td>对端通告窗口 rwnd</td>
<td>若 rwnd &lt; 已发送未确认量，即使缓冲区有空也不能发 → 数据滞留</td>
</tr>
<tr>
<td>拥塞窗口 cwnd</td>
<td>同样限制在途量</td>
</tr>
<tr>
<td><code>write</code> 返回</td>
<td>数据已拷入发送缓冲区即返回（<strong>不代表已发出、更不代表对端已收</strong>）</td>
</tr>
<tr>
<td><code>write</code> 阻塞条件</td>
<td>缓冲区已满（含被 rwnd/cwnd 卡住的部分）→ 进程在 socket 写队列上睡眠</td>
</tr>
<tr>
<td>非阻塞 socket</td>
<td>返回 -1/EAGAIN，交给 epoll 的 EPOLLOUT 事件</td>
</tr>
</tbody>
</table></div>
<p>量化：设对端 rwnd = 64 KB、cwnd = 40 KB，已发送未确认 40 KB，则应用最多再写入 $128-40=88$ KB 就会阻塞；此时 RTT = 40 ms，若对端处理慢（应用不读），rwnd 降到 0 → 写阻塞持续到对端 ACK + 窗口更新。</p>
<p><strong>问 4</strong>：把 socket fd 放进 epoll，与"每连接一个线程阻塞 read"相比，上下文切换次数差多少？</p>
<div><table>
<thead>
<tr>
<th>模型</th>
<th>1 万连接、每秒每连接 10 个包（共 10 万包/s）</th>
<th>上下文切换</th>
<th>CPU 时间（切换 1.4 μs/次）</th>
</tr>
</thead>
<tbody>
<tr>
<td>每连接一线程（同步阻塞）</td>
<td>每包唤醒一个线程：10 万次唤醒 = 20 万次切换（切走+切回）</td>
<td>200000/s</td>
<td><strong>280 ms/s = 28% CPU</strong></td>
</tr>
<tr>
<td>epoll（单线程，一次返回多个就绪）</td>
<td>每次 epoll_wait 返回平均 32 个就绪 → $10^5/32=3125$ 次唤醒 = 6250 次切换</td>
<td>6250/s</td>
<td><strong>8.75 ms/s = 0.9% CPU（约 32 倍）</strong></td>
</tr>
</tbody>
</table></div>
<p>加上每线程 8 MB 栈 → 1 万线程需 80 GB 虚拟地址（物理按需）；epoll 模型只需 1 个栈 + 就绪链表。<strong>这就是 C10K 问题的本质：不是协议栈慢，而是上下文切换与线程栈的物理资源被连接数放大。</strong></p>
<p><strong>③ 贯通例题 2：接收路径的中断预算与丢包</strong></p>
<p><strong>题设</strong>：10 Gbps 网卡，最小以太网包 64 B（含前导与帧间隙实际占 84 B 线上），NAPI 每次软中断预算 64 个包；包处理 600 周期/包（含 sk_buff 分配、协议查表、队列入队）；单次硬中断 3000 周期；网卡环形队列 1024 个描述符。</p>
<p><strong>问 1</strong>：最坏情况（全线速小包）每秒多少包？纯中断方式 CPU 占用多少？</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>线速小包率</td>
<td>10×10⁹ bit/s ÷ (84×8 bit)</td>
<td>≈ <strong>1488 万包/s</strong></td>
</tr>
<tr>
<td>每包处理</td>
<td>600 周期</td>
<td>1488万×600 = 8.93×10⁹ 周期/s → @2 GHz = <strong>446% 单核</strong>（需 4.5 核）</td>
</tr>
<tr>
<td>若每包一次硬中断（+3000 周期）</td>
<td>1488万×3600</td>
<td>5.36×10¹⁰ 周期/s → <strong>2678%（27 核）</strong></td>
</tr>
<tr>
<td>NAPI（每中断收 64 包）</td>
<td>中断次数 1488万/64 = 23.3 万次 → 23.3万×3000 = 7×10⁸ 周期 + 处理 8.93×10⁹</td>
<td>9.6×10⁹ → <strong>481%（5 核）</strong></td>
</tr>
<tr>
<td>结论</td>
<td>中断合并把中断开销从 1800% 降到 35%，处理开销（600/包）成为主导</td>
<td>—</td>
</tr>
</tbody>
</table></div>
<p><strong>问 2</strong>：若软中断处理跟不上，何时丢包？给出去队溢出时间。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>环形队列容量</td>
<td>1024 个描述符</td>
<td>—</td>
</tr>
<tr>
<td>入队速率</td>
<td>1488 万/s</td>
<td>—</td>
</tr>
<tr>
<td>出队速率（单核处理）</td>
<td>2×10⁹/600 = 333 万包/s</td>
<td>—</td>
</tr>
<tr>
<td>净积压速率</td>
<td>1488 − 333 = 1155 万包/s</td>
<td>—</td>
</tr>
<tr>
<td>队列填满时间</td>
<td>1024 / 1155万</td>
<td><strong>≈ 88.7 μs</strong></td>
</tr>
</tbody>
</table></div>
<p>即：单核处理全线速小包时，<strong>不到 0.1 ms 就会开始丢包</strong>。对策：①多队列网卡 + RSS 把流散列到多核（8 核 → 出队 2664 万/s &gt; 入队，不再丢）；②增大环形队列（治标，只把 88 μs 变成几 ms）；③中断亲和性绑定（让包处理与用户线程同核，提升 Cache 命中）；④XDP/DPDK 绕过协议栈（把 600 周期/包降到约 100 周期）。</p>
<p><strong>问 3</strong>：RSS 散列到多核后，与 6.2 的"中断亲和性/负载均衡"有什么共同结构？</p>
<div><table>
<thead>
<tr>
<th>共同点</th>
<th>磁盘/CPU 调度</th>
<th>网络收包</th>
</tr>
</thead>
<tbody>
<tr>
<td>负载分配</td>
<td>请求队列 → 多核</td>
<td>流 → 多队列 → 多核</td>
</tr>
<tr>
<td>亲和性价值</td>
<td>线程留在原核保 Cache 热</td>
<td>同流的包固定到同核，保 Cache 与锁局部性</td>
</tr>
<tr>
<td>散列函数</td>
<td>—</td>
<td>(src,dst,port) 五元组哈希 → 同一个 TCP 流的包不跨核，避免乱序与锁竞争</td>
</tr>
<tr>
<td>失衡风险</td>
<td>某核队列过长</td>
<td>大流（elephant flow）独占一核 → 需按流重组或软件 steer</td>
</tr>
</tbody>
</table></div>
<p>哈希把"流"映射到核，本质与 4.5 的哈希页表、7.4 的 dentry 哈希是同一工具在不同层次的使用：<strong>用散列把动态对象稳定地绑定到有限的并行资源上</strong>。</p>
<p><strong>踩分点</strong>：①线速小包率要按 84 B（含前导+IFG）算，不是 64 B ②区分"中断开销"与"每包处理开销"，说明 NAPI 只优化前者 ③算出队列溢出时间（净积压速率）④给出多队列/RSS/亲和性/XDP 四类对策并量化 ⑤指出 RSS 与调度亲和性的同构性。</p>
<h3>7.6 综合贯通题：从敲下一个键到屏幕上出现字符</h3>
<p>把前三章 + 第四/六章串成一条端到端时间轴，检验跨章整合能力。</p>
<p><strong>题设</strong>：用户在终端按下一个键（<code>a</code>），shell 已用管道把某程序输出接到 <code>grep</code>。忽略 X/Wayland 细节，按下面给定参数算账：键盘中断处理 20 μs；TTY 行规程处理 30 μs；<code>read</code> 从终端读 1 字节的系统调用固定开销 0.3 μs；管道容量 64 KB，写 1 字节 0.2 μs；调度/唤醒 1.4 μs/次；显卡帧缓冲写 1 字符 2 μs（含 MMIO 与刷屏障）。</p>
<p><strong>① 完整时序（16 步，标注所属章节）</strong></p>
<div><table>
<thead>
<tr>
<th>步</th>
<th>事件</th>
<th>章节</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>键盘控制器扫描码就绪，拉中断请求线</td>
<td>6.5 中断</td>
</tr>
<tr>
<td>2</td>
<td>CPU 在指令末尾采样，若 IF=1 且优先级够 → 响应；硬件保存 PC/PSW，查 IDT 得键盘 ISR</td>
<td>1.3 / 7.1</td>
</tr>
<tr>
<td>3</td>
<td>键盘 ISR：读状态端口（<code>inb 0x60</code>）、取扫描码、清中断源、交给行规程、唤醒 TTY 等待队列</td>
<td>6.3 / 3.6</td>
</tr>
<tr>
<td>4</td>
<td>被唤醒的 shell（或程序）从阻塞态 → 就绪态（<strong>不是直接运行</strong>，2.2）</td>
<td>2.2</td>
</tr>
<tr>
<td>5</td>
<td>调度器选中它（上下文切换 1.4 μs，含 CR3 与 TLB 影响，2.9）</td>
<td>2.9</td>
</tr>
<tr>
<td>6</td>
<td><code>read(0,&amp;c,1)</code>：fd→file→TTY 驱动，行规程返回 'a'（3.1 回显可在此处触发写终端）</td>
<td>5.2 / 6.1</td>
</tr>
<tr>
<td>7</td>
<td>程序把它写入管道：<code>write(pipe_w,&amp;c,1)</code>，管道环形缓冲入队，唤醒 <code>grep</code>（3.8 的生产者—消费者）</td>
<td>3.8</td>
</tr>
<tr>
<td>8</td>
<td><code>grep</code> 被唤醒、调度上 CPU（又一次上下文切换）</td>
<td>2.9</td>
</tr>
<tr>
<td>9</td>
<td><code>grep</code> 的 <code>read</code> 从管道取出字节（管道空则阻塞）</td>
<td>3.8</td>
</tr>
<tr>
<td>10</td>
<td>匹配处理后 <code>grep</code> 写 stdout → 终端驱动；行规程做输出处理</td>
<td>6.1</td>
</tr>
<tr>
<td>11</td>
<td>终端驱动把字符写入显存/帧缓冲（MMIO，需写屏障，3.5/6.2）</td>
<td>3.5 / 6.2</td>
</tr>
<tr>
<td>12</td>
<td>显卡按刷新率（60 Hz → 16.7 ms/帧）扫描输出，字符真正可见</td>
<td>计组</td>
</tr>
</tbody>
</table></div>
<p><strong>② 时间账（不计等待调度的时间片）</strong></p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>次数</th>
<th>单次</th>
<th>合计</th>
</tr>
</thead>
<tbody>
<tr>
<td>键盘中断处理</td>
<td>1</td>
<td>20 μs</td>
<td>20 μs</td>
</tr>
<tr>
<td>行规程（输入）</td>
<td>1</td>
<td>30 μs</td>
<td>30 μs</td>
</tr>
<tr>
<td>唤醒 + 上下文切换</td>
<td>2（shell/grep）</td>
<td>1.4 μs</td>
<td>2.8 μs</td>
</tr>
<tr>
<td><code>read</code> 终端</td>
<td>1</td>
<td>0.3 μs</td>
<td>0.3 μs</td>
</tr>
<tr>
<td><code>write</code> 管道 + <code>read</code> 管道</td>
<td>2</td>
<td>0.2 μs</td>
<td>0.4 μs</td>
</tr>
<tr>
<td>写终端 + 显存</td>
<td>1</td>
<td>2 μs</td>
<td>2 μs</td>
</tr>
<tr>
<td>CPU 侧合计</td>
<td>—</td>
<td>—</td>
<td><strong>≈ 55.5 μs</strong></td>
</tr>
<tr>
<td>等显示器刷新（平均半帧）</td>
<td>—</td>
<td>16.7 ms/2</td>
<td><strong>≈ 8.35 ms</strong></td>
</tr>
</tbody>
</table></div>
<p><strong>结论</strong>：CPU/OS 侧只需约 55 μs，用户感知延迟却由<strong>显示刷新</strong>主导（8.35 ms，约 150 倍）。若把终端换成本地回显（键盘中断里直接写帧缓冲），可省掉 2 次上下文切换与管道往返，CPU 侧降到约 22 μs；但刷新等待不变 → <strong>感知延迟几乎不变</strong>。这说明优化要针对主导项（刷新/网络 RTT），而不是已经被优化到微秒级的路径。</p>
<p><strong>③ 正确性推演：如果管道满了会怎样？</strong></p>
<p>设 <code>grep</code> 被挂起（例如它被 <code>SIGSTOP</code>），生产方持续写：</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>管道内字节</th>
<th>写方状态</th>
</tr>
</thead>
<tbody>
<tr>
<td>写满 64 KB</td>
<td>65536</td>
<td>第 65537 字节 → 写方阻塞（3.8 的 <code>empty</code> 信号量为 0）</td>
</tr>
<tr>
<td>若写方是前台进程</td>
<td>—</td>
<td>表现为"终端卡住"，按 Ctrl+Z/C 才能恢复</td>
</tr>
<tr>
<td>若写方忽略阻塞（非阻塞 fd）</td>
<td>—</td>
<td><code>write</code> 返回 -1/EAGAIN，需自己处理（epoll EPOLLOUT）</td>
</tr>
</tbody>
</table></div>
<p>若此时用户按 Ctrl+C：终端驱动向前台进程组发 SIGINT（2.5/3.6 的信号机制），信号在<strong>进程下次从内核态返回用户态时</strong>被检查并处理（1.2 的返回路径），默认动作终止进程 → 管道读端关闭 → 写方收到 SIGPIPE（若未处理则终止）。<strong>这条链把中断、信号、管道、进程组、系统调用返回路径全部串起来了</strong>。</p>
<p><strong>④ 踩分点</strong>
1. 时序必须标出"唤醒只到就绪态"（2.2）与"上下文切换次数"（2.9）；
2. 管道读写要写出信号量/环形缓冲语义（3.8），并说明"满则写阻塞"的后果；
3. 显存写入涉及 MMIO + 屏障（3.5/6.2），不能当普通内存写；
4. 账要分 CPU 侧与设备侧，指出主导项（150 倍差距），给出"优化主导项"的结论；
5. Ctrl+C 的处理时机是"返回用户态时检查信号"，这是 1.2 与 3.6 的交点。</p>
<h3>7.7 综合贯通题：一次 <code>mmap</code> 文件读的缺页、页缓存、交换与写回</h3>
<p><strong>① 题设</strong></p>
<p>进程把 200 MB 文件以 <code>MAP_SHARED</code> 映射（页 4 KB = 51200 页），随后顺序读全部内容并修改其中 10% 的页；系统内存 1 GB，其中文件页缓存可用 400 MB、匿名页 400 MB、内核 200 MB；此刻匿名页已用 380 MB 且其中 100 MB 是 5 分钟未访问的冷页；磁盘 100 MB/s（顺序）、随机 12 ms/次；页缓存命中 1 μs（含拷贝）；脏页写回一次 4 KB 顺序写摊 0.04 ms，随机写 12 ms。</p>
<p><strong>② 逐步推演</strong></p>
<div><table>
<thead>
<tr>
<th>阶段</th>
<th>事件</th>
<th>页次数</th>
<th>每次代价</th>
<th>合计</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>首次访问每页 → 缺页 → 分配页缓存页、读盘 4 KB</td>
<td>51200</td>
<td>缺页处理 12 ms（随机）</td>
<td>614 s</td>
</tr>
<tr>
<td>1'</td>
<td>若内核做<strong>预读</strong>（一次读 128 KB = 32 页）</td>
<td>51200/32 = 1600 次 I/O</td>
<td>寻道 8 ms + 旋转 4.17 ms + 读 128 KB 1.31 ms ≈ 13.5 ms</td>
<td><strong>21.6 s（28 倍）</strong></td>
</tr>
<tr>
<td>2</td>
<td>匿名页紧张：文件页可被回收（干净，直接丢）</td>
<td>—</td>
<td>0 写回</td>
<td>0</td>
</tr>
<tr>
<td>3</td>
<td>修改 10% → 5120 页变脏</td>
<td>5120</td>
<td>写回（若顺序合并）0.04 ms</td>
<td>0.2 s</td>
</tr>
<tr>
<td>3'</td>
<td>若脏页逐页随机写回（未合并）</td>
<td>5120</td>
<td>12 ms</td>
<td><strong>61.4 s</strong></td>
</tr>
<tr>
<td>4</td>
<td>再读一遍全部 200 MB（已在页缓存）</td>
<td>51200</td>
<td>1 μs</td>
<td><strong>51 ms</strong></td>
</tr>
<tr>
<td>5</td>
<td>若期间内存压力触发交换：100 MB 冷匿名页换出</td>
<td>25600 页</td>
<td>顺序写 100 MB/100 MB/s = 1 s</td>
<td>1 s（若随机则 25600×12 ms = 307 s）</td>
</tr>
</tbody>
</table></div>
<p><strong>总时间对比</strong>：</p>
<div><table>
<thead>
<tr>
<th>情形</th>
<th>总耗时</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>无预读 + 随机写回</td>
<td>614 + 61.4 ≈ <strong>675 s</strong></td>
<td>最坏</td>
</tr>
<tr>
<td>预读 + 顺序写回</td>
<td>21.6 + 0.2 ≈ <strong>21.8 s（31 倍）</strong></td>
<td>正常</td>
</tr>
<tr>
<td>第二遍读</td>
<td>+0.05 s ≈ <strong>21.9 s</strong></td>
<td>页缓存的价值：比第一遍快约 400 倍</td>
</tr>
</tbody>
</table></div>
<p><strong>③ 正确性推演：共享映射与私有映射的分叉</strong></p>
<div><table>
<thead>
<tr>
<th>映射类型</th>
<th>写页时</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>MAP_SHARED</code></td>
<td>直接改页缓存页，标脏</td>
<td>其他映射同一文件的进程<strong>立即看到</strong>；写回后落盘</td>
</tr>
<tr>
<td><code>MAP_PRIVATE</code></td>
<td>触发 COW：分配新匿名页、复制</td>
<td>只本进程可见，<strong>不写回文件</strong>；内存账上变成匿名页（可能被交换）</td>
</tr>
</tbody>
</table></div>
<p>若本题改为 <code>MAP_PRIVATE</code> 且修改 10%：匿名页需求增加 5120×4 KB = 20 MB，加上原有 380 MB → 400 MB 正好触顶，触发回收/交换；<strong>这就是"私有映射的写会把它从文件页变成匿名页，进而挤占交换空间"的机制</strong>。</p>
<p><strong>④ 与容错/一致性的交叉</strong></p>
<p>若系统在阶段 3 之后、写回完成之前断电：</p>
<div><table>
<thead>
<tr>
<th>日志模式（5.9）</th>
<th>崩溃后文件状态</th>
</tr>
</thead>
<tbody>
<tr>
<td>writeback</td>
<td>可能看到"新长度/旧数据"或陈旧数据</td>
</tr>
<tr>
<td>ordered</td>
<td>数据先落盘再提交元数据 → 不会出现垃圾数据，但可能整体回退</td>
</tr>
<tr>
<td>journal（数据也记日志）</td>
<td>最强，代价是数据写两遍</td>
</tr>
</tbody>
</table></div>
<p><code>msync(MS_SYNC)</code> 等价于强制写回并等待，是 mmap 版的 <code>fsync</code>；不调用则脏页由回写线程在脏页比例或时间阈值时写出（默认约 30 s），<strong>崩溃窗口可达数十秒</strong>。</p>
<p><strong>⑤ 踩分点</strong>
1. 缺页次数 = 页数，预读把 I/O 次数除以"预读页数"（28 倍收益）；
2. 干净文件页可直接丢弃（0 写回），脏页必须写回，COW 页变成匿名页 → 可能进交换；
3. 顺序 vs 随机的写回差距（61.4 s vs 0.2 s，约 300 倍）是"尽力合并写"的全部理由；
4. 第二遍读的 51 ms 与 21.6 s 对比，量化页缓存价值；
5. 说明 <code>MAP_SHARED</code>/<code>MAP_PRIVATE</code> 在写时行为与内存账上的差异；
6. 指出崩溃一致性依赖日志模式与 <code>msync</code>，给出数十秒的窗口。</p>
<h3>7.8 跨章速查表与答题通用步骤</h3>
<p><strong>① 跨章概念映射速查</strong></p>
<div><table>
<thead>
<tr>
<th>现象</th>
<th>计组侧原因</th>
<th>OS 侧机制</th>
<th>数据结构</th>
</tr>
</thead>
<tbody>
<tr>
<td>系统调用慢</td>
<td>特权级切换、流水线冲刷、TLB 不变但栈切换</td>
<td>陷入 → 查表 → 校验 → 执行</td>
<td>系统调用表（数组）</td>
</tr>
<tr>
<td>缺页可恢复</td>
<td>精确异常、按序提交</td>
<td>fault 类异常 + 重执行</td>
<td>页表（多级树）</td>
</tr>
<tr>
<td>锁性能差</td>
<td>缓存一致性 RFO、伪共享</td>
<td>自旋/阻塞、ticket/MCS</td>
<td>等待队列、锁结构对齐</td>
</tr>
<tr>
<td>上下文切换贵</td>
<td>TLB/Cache 冷启动</td>
<td>调度器决策 + 换 CR3</td>
<td>红黑树/位图/优先级队列</td>
</tr>
<tr>
<td>高速设备压垮 CPU</td>
<td>中断频率 = 速率/粒度</td>
<td>DMA + 中断合并 + NAPI</td>
<td>环形缓冲、请求队列</td>
</tr>
<tr>
<td>目录查找慢</td>
<td>磁盘寻道</td>
<td>缓存 dentry/inode</td>
<td>散列表、B+ 树</td>
</tr>
<tr>
<td>抖动</td>
<td>—</td>
<td>工作集 &gt; 页框数</td>
<td>LRU 链表/Clock 位图</td>
</tr>
<tr>
<td>网络 C10K</td>
<td>上下文切换与栈内存</td>
<td>epoll 就绪通知</td>
<td>红黑树/就绪链表</td>
</tr>
</tbody>
</table></div>
<p><strong>② 通用答题步骤（综合题四步法）</strong></p>
<ol>
<li><strong>分解路径</strong>：把操作拆成"用户态 → 陷入 → 内核各层 → 设备 → 中断 → 唤醒 → 返回"的有序步骤，标出每步属于哪一章；</li>
<li><strong>列表计数</strong>：对每步列出次数（访存次数/中断次数/上下文切换次数/磁盘 I/O 次数/拷贝字节数）；</li>
<li><strong>代公式</strong>：把次数 × 单次代价相加，注意" CPU 时间"与"设备时间"分开（并行的取 max 而不是相加）；</li>
<li><strong>找主导项并优化</strong>：算出各项占比，指出瓶颈，给出 2–3 种优化手段并量化倍数，说明代价（缓冲增大 → 延迟上升；组提交 → 持久性窗口变大；大页 → 内部碎片）。</li>
</ol>
<p><strong>③ 高频踩分点清单</strong></p>
<div><table>
<thead>
<tr>
<th>类别</th>
<th>必须写到的点</th>
</tr>
</thead>
<tbody>
<tr>
<td>状态转换</td>
<td>唤醒只到就绪态；非法转换要说明原因</td>
</tr>
<tr>
<td>调度</td>
<td>甘特图 + 每个区间的"选中理由"；公式代入过程；$W=T/BT$</td>
</tr>
<tr>
<td>同步</td>
<td>每个"不安全"给出具体交错序列；while 而非 if；信号量表 + 不变量验证</td>
</tr>
<tr>
<td>死锁</td>
<td>安全性检查的 Work 每步值；回滚三项；死锁集合</td>
</tr>
<tr>
<td>内存</td>
<td>页数向上取整；TLB 失效访存次数 = 级数+1；缺页率对 EAT 的压倒性影响</td>
</tr>
<tr>
<td>文件</td>
<td>目录解析的读盘次数别漏；间接块层级判定先减直接块</td>
</tr>
<tr>
<td>I/O</td>
<td>中断频率 $f=R/b$；DMA 只介入首尾；寻道口径声明</td>
</tr>
<tr>
<td>跨章</td>
<td>区分 CPU 时间与设备时间；并行取 max；给出倍数与代价</td>
</tr>
</tbody>
</table></div>
<p><strong>④ 各单位换算子（考试常用）</strong></p>
<div><table>
<thead>
<tr>
<th>量</th>
<th>典型值</th>
</tr>
</thead>
<tbody>
<tr>
<td>主存访问</td>
<td>60–100 ns</td>
</tr>
<tr>
<td>L1 / L2 / L3 命中</td>
<td>1 / 4–12 / 30–50 ns</td>
</tr>
<tr>
<td>TLB 查询</td>
<td>10–20 ns</td>
</tr>
<tr>
<td>上下文切换</td>
<td>0.5–2 μs</td>
</tr>
<tr>
<td>系统调用（无 I/O）</td>
<td>0.05–0.2 μs</td>
</tr>
<tr>
<td>磁盘寻道</td>
<td>3–10 ms</td>
</tr>
<tr>
<td>7200 RPM 旋转（半圈）</td>
<td>4.17 ms</td>
</tr>
<tr>
<td>SSD 随机读 / 写</td>
<td>25–100 μs / 20–500 μs（受 GC 影响）</td>
</tr>
<tr>
<td>磁盘/SSD 顺序带宽</td>
<td>100 MB/s / 500 MB/s–3.5 GB/s</td>
</tr>
<tr>
<td>内存拷贝带宽</td>
<td>8–20 GB/s</td>
</tr>
<tr>
<td>跨核缓存行迁移</td>
<td>40–100 ns</td>
</tr>
</tbody>
</table></div>
<p>用这组数字可以快速自检答案量级：若算出"一次缺页 5 μs"或"一次上下文切换 20 ms"，必然有数量级错误。</p></section></section>

## 例题精析

<section class="ichap" data-c="e_os" id="ex-e_os"><div><h1>操作系统 · 典型例题</h1><p>16 道 · 答案默认隐藏，先做后对 · 点 ✓ 标记掌握</p></div><div><article><div><span>例1</span><span>单项选择</span><span>操作系统概念与运行模式</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：单项选择 | 分值：2 分 | 考点：内核态与用户态、特权指令、系统调用、中断与异常</p>
</blockquote>
<p><strong>题目</strong>：下列关于操作系统运行机制与系统调用的叙述中，正确的是（　　）。</p>
<p>A. 用户程序执行 <code>trap</code> 指令陷入内核后，CPU 由核心态转为用户态，以便操作系统安全地访问硬件</p>
<p>B. 时钟中断属于内中断（异常），因为它由 CPU 内部定时器部件产生</p>
<p>C. 系统调用是操作系统提供给应用程序的唯一接口，库函数 <code>printf</code> 最终必然通过系统调用进入内核完成输出</p>
<p>D. 缺页、除数为零、非法指令都会引起异常，其中缺页属于故障（fault），处理完毕后重新执行引起缺页的那条指令</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：D</p>
<p><strong>解析</strong>：</p>
<ul>
<li><strong>A 错</strong>。<code>trap</code>（访管指令、陷入指令）是用户程序主动请求操作系统服务的手段，执行后 CPU 由<strong>用户态转为核心态</strong>，方向说反了。核心态下才能执行特权指令（如关中断、置 PSW、启动 I/O、写页表基址寄存器）。</li>
<li><strong>B 错</strong>。中断与异常的划分标准是<strong>来源</strong>，而不是产生部件的物理位置。时钟中断由 CPU 外部（定时器/中断控制器）异步发出，与当前指令无关，属于<strong>外中断（中断）</strong>；异常是 CPU 执行<strong>当前这条指令</strong>时同步检测到的事件。按来源归类，时钟中断属于外中断。</li>
<li><strong>C 错</strong>。前半句错在"唯一"：操作系统给用户程序的接口有两类——<strong>命令接口</strong>（联机命令、脱机批处理命令）和<strong>程序接口（系统调用）</strong>，此外图形用户界面也是命令接口的变体。后半句基本正确：<code>printf</code> 属库函数，最终通过 <code>write</code> 系统调用进内核。因前半句错误，整项错。</li>
<li><strong>D 对</strong>。异常分为故障（fault）、自陷（trap）和终止（abort）。缺页是故障，其返回地址指向<strong>引起缺页的那条指令本身</strong>，调页完成后重新执行它；除数为零、非法指令属终止或故障类异常。<code>fork</code>、<code>open</code> 用的 <code>trap</code> 则属自陷，返回地址指向下一条指令。</li>
</ul>
<p><strong>踩分点 / 易错</strong>：</p>
<ol>
<li>陷入方向是"用户态→核心态"；从内核返回用户态靠中断返回指令（如 <code>iret</code>），此时才降为目态。</li>
<li>划分中断/异常看<strong>是否与当前指令同步</strong>，不看硬件位置。I/O 结束、时钟、掉电都是外中断；缺页、溢出、非法操作码、自陷都是异常。</li>
<li>"访管指令不是特权指令"是常考点：它能在用户态执行，目的是主动进内核；而关中断、<code>cli</code>、加载页表寄存器属于特权指令，用户态执行会触发非法指令异常。</li>
<li>用户程序从键盘读一个字符的完整过程：用户态调用库函数 → <code>trap</code> 陷入 → 核心态执行系统调用处理程序 → 若数据未到则阻塞并调度别的进程 → I/O 完成中断 → 唤醒 → 返回用户态。这一"两次态切换 + 一次阻塞"的链条经常出综合题。</li>
</ol>
<hr/></details></div></article><article><div><span>例2</span><span>单项选择</span><span>进程状态转换的合法性判断</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：单项选择 | 分值：2 分 | 考点：三态/五态模型、状态转换条件</p>
</blockquote>
<p><strong>题目</strong>：在某采用三态模型的系统中，下列状态转换中<strong>不可能发生</strong>的是（　　）。</p>
<p>A. 运行态 → 就绪态</p>
<p>B. 阻塞态 → 运行态</p>
<p>C. 阻塞态 → 就绪态</p>
<p>D. 就绪态 → 运行态</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：B</p>
<p><strong>解析</strong>：</p>
<p>三态模型的状态与转换条件如下。</p>
<div><table>
<thead>
<tr>
<th>转换</th>
<th>是否合法</th>
<th>触发原因</th>
</tr>
</thead>
<tbody>
<tr>
<td>就绪 → 运行</td>
<td>合法</td>
<td>进程调度程序选中（分派）</td>
</tr>
<tr>
<td>运行 → 就绪</td>
<td>合法</td>
<td>时间片用完、被更高优先级进程抢占</td>
</tr>
<tr>
<td>运行 → 阻塞</td>
<td>合法</td>
<td>请求 I/O、等待事件、申请资源未果、等待子进程</td>
</tr>
<tr>
<td>阻塞 → 就绪</td>
<td>合法</td>
<td>I/O 完成或所等事件发生（由中断触发）</td>
</tr>
<tr>
<td>阻塞 → 运行</td>
<td><strong>不合法</strong></td>
<td>进程被唤醒后只能进就绪队列排队，不能直接占用 CPU</td>
</tr>
<tr>
<td>就绪 → 阻塞</td>
<td><strong>不合法</strong></td>
<td>就绪进程未运行，不可能提出 I/O 请求或等待事件</td>
</tr>
</tbody>
</table></div>
<ul>
<li><strong>A 对（可能发生）</strong>：时间片到或被抢占，进程从运行回到就绪。</li>
<li><strong>B 错（不可能发生，故选 B）</strong>：阻塞态必须先经"唤醒"变为就绪，再由调度选中才进运行态。直接 阻塞→运行 会绕过调度程序，破坏"CPU 由调度器统一分配"的原则。</li>
<li><strong>C 对</strong>：所等事件到达，如 I/O 完成中断，把进程从阻塞队列移入就绪队列。</li>
<li><strong>D 对</strong>：分派程序把 CPU 交给就绪队列中的进程。</li>
</ul>
<p>若引入五态模型（新建、就绪、运行、阻塞、终止），还需注意：<code>新建 → 就绪</code>（接纳）合法，<code>新建 → 运行</code>、<code>新建 → 阻塞</code> 不合法；<code>运行 → 终止</code> 合法，<code>阻塞 → 终止</code> 在部分实现中允许（父进程强制终止子进程），<code>就绪 → 终止</code> 同理，这类转换在考题中通常按"可从任何态到终止"处理，需看清题干限定。</p>
<p><strong>踩分点 / 易错</strong>：</p>
<ol>
<li><strong>两个"单向"要记牢</strong>：阻塞→就绪是单向的（就绪不会主动回阻塞）；就绪→运行是单向的（运行不会"退回"就绪以外的态）。</li>
<li>"进程阻塞是主动行为，唤醒是被动行为"：进程自己调用阻塞原语把自己挂起，而唤醒由其他进程或中断处理程序执行，被唤醒者不知情。</li>
<li>转换图中"运行→就绪"与"运行→阻塞"的差别：前者进程仍具备运行条件（只差 CPU），后者缺少除 CPU 之外的资源或事件。</li>
<li>挂起（七态模型）引入"就绪挂起""阻塞挂起"后，<code>阻塞 → 阻塞挂起</code>、<code>就绪挂起 → 就绪</code> 等转换由内存紧张与换入换出触发，与调度无关。</li>
</ol>
<hr/></details></div></article><article><div><span>例3</span><span>综合应用</span><span>调度算法综合：FCFS、SJF、SRTN、HRRN</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：周转时间、带权周转时间、抢占式与非抢占式调度</p>
</blockquote>
<p><strong>题目</strong>：单处理器系统中有 5 个作业，到达时间与运行时间如下表（单位：ms）。分别按 FCFS、非抢占式 SJF、抢占式 SRTN（短剩余时间优先）、HRRN（响应比高者优先，非抢占）调度，画出甘特图，计算各作业的完成时间、周转时间、带权周转时间，并给出平均周转时间与平均带权周转时间。</p>
<div><table>
<thead>
<tr>
<th>作业</th>
<th>到达时间</th>
<th>运行时间</th>
</tr>
</thead>
<tbody>
<tr>
<td>J1</td>
<td>0</td>
<td>4</td>
</tr>
<tr>
<td>J2</td>
<td>1</td>
<td>3</td>
</tr>
<tr>
<td>J3</td>
<td>2</td>
<td>5</td>
</tr>
<tr>
<td>J4</td>
<td>3</td>
<td>2</td>
</tr>
<tr>
<td>J5</td>
<td>4</td>
<td>4</td>
</tr>
</tbody>
</table></div>
<p>调度规则：同一时刻若有多个候选，选作业号小者；HRRN 响应比 $R=(等待+要求服务)/要求服务$。</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：</p>
<div><table>
<thead>
<tr>
<th>算法</th>
<th>平均周转时间</th>
<th>平均带权周转时间</th>
</tr>
</thead>
<tbody>
<tr>
<td>FCFS</td>
<td>9.0 ms</td>
<td>2.80</td>
</tr>
<tr>
<td>SJF（非抢占）</td>
<td>8.0 ms</td>
<td>2.12</td>
</tr>
<tr>
<td>SRTN（抢占）</td>
<td>8.0 ms（与 SJF 同）</td>
<td>2.12</td>
</tr>
<tr>
<td>HRRN</td>
<td>8.4 ms</td>
<td>2.38</td>
</tr>
</tbody>
</table></div>
<p><strong>解析</strong>：</p>
<p><strong>（1）FCFS（非抢占，按到达顺序）</strong></p>
<p>甘特图：<code>|J1:0-4|J2:4-7|J3:7-12|J4:12-14|J5:14-18|</code></p>
<div><table>
<thead>
<tr>
<th>作业</th>
<th>到达</th>
<th>运行</th>
<th>开始</th>
<th>完成</th>
<th>周转=完成-到达</th>
<th>带权=周转/运行</th>
</tr>
</thead>
<tbody>
<tr>
<td>J1</td>
<td>0</td>
<td>4</td>
<td>0</td>
<td>4</td>
<td>4</td>
<td>1.00</td>
</tr>
<tr>
<td>J2</td>
<td>1</td>
<td>3</td>
<td>4</td>
<td>7</td>
<td>6</td>
<td>2.00</td>
</tr>
<tr>
<td>J3</td>
<td>2</td>
<td>5</td>
<td>7</td>
<td>12</td>
<td>10</td>
<td>2.00</td>
</tr>
<tr>
<td>J4</td>
<td>3</td>
<td>2</td>
<td>12</td>
<td>14</td>
<td>11</td>
<td>5.50</td>
</tr>
<tr>
<td>J5</td>
<td>4</td>
<td>4</td>
<td>14</td>
<td>18</td>
<td>14</td>
<td>3.50</td>
</tr>
</tbody>
</table></div>
<p>平均周转 $=(4+6+10+11+14)/5=45/5=9.0$ ms；平均带权 $=(1+2+2+5.5+3.5)/5=14/5=2.80$。</p>
<p>J4 只运行 2 ms 却等了 12 ms，带权周转高达 5.5——这是 FCFS 的短作业"饥饿感"来源。</p>
<p><strong>（2）SJF（非抢占）</strong></p>
<p>t=0 只有 J1，运行到 4；t=4 时已到达 J2(3)、J3(5)、J4(2)、J5(4)，最短为 J4(2)，依次 J4→J2→J5→J3。</p>
<p>甘特图：<code>|J1:0-4|J4:4-6|J2:6-9|J5:9-13|J3:13-18|</code></p>
<div><table>
<thead>
<tr>
<th>作业</th>
<th>到达</th>
<th>运行</th>
<th>完成</th>
<th>周转</th>
<th>带权</th>
</tr>
</thead>
<tbody>
<tr>
<td>J1</td>
<td>0</td>
<td>4</td>
<td>4</td>
<td>4</td>
<td>1.00</td>
</tr>
<tr>
<td>J2</td>
<td>1</td>
<td>3</td>
<td>9</td>
<td>8</td>
<td>2.67</td>
</tr>
<tr>
<td>J3</td>
<td>2</td>
<td>5</td>
<td>18</td>
<td>16</td>
<td>3.20</td>
</tr>
<tr>
<td>J4</td>
<td>3</td>
<td>2</td>
<td>6</td>
<td>3</td>
<td>1.50</td>
</tr>
<tr>
<td>J5</td>
<td>4</td>
<td>4</td>
<td>13</td>
<td>9</td>
<td>2.25</td>
</tr>
</tbody>
</table></div>
<p>平均周转 $=(4+8+16+3+9)/5=40/5=8.0$ ms；平均带权 $=(1+2.667+3.2+1.5+2.25)/5=10.617/5=2.12$。</p>
<p><strong>（3）SRTN（抢占式短剩余时间优先）</strong></p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>事件</th>
<th>就绪作业（剩余时间）</th>
<th>选择</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>J1 到</td>
<td>J1(4)</td>
<td>J1</td>
</tr>
<tr>
<td>1</td>
<td>J2 到</td>
<td>J1(3)、J2(3)</td>
<td>剩余相等选号小 → J1</td>
</tr>
<tr>
<td>2</td>
<td>J3 到</td>
<td>J1(2)、J2(3)、J3(5)</td>
<td>J1（2 最小）</td>
</tr>
<tr>
<td>3</td>
<td>J4 到</td>
<td>J1(1)、J2(3)、J3(5)、J4(2)</td>
<td>J1</td>
</tr>
<tr>
<td>4</td>
<td>J1 完成，J5 到</td>
<td>J2(3)、J3(5)、J4(2)、J5(4)</td>
<td>J4</td>
</tr>
<tr>
<td>6</td>
<td>J4 完成</td>
<td>J2(3)、J3(5)、J5(4)</td>
<td>J2</td>
</tr>
<tr>
<td>9</td>
<td>J2 完成</td>
<td>J3(5)、J5(4)</td>
<td>J5</td>
</tr>
<tr>
<td>13</td>
<td>J5 完成</td>
<td>J3(5)</td>
<td>J3</td>
</tr>
<tr>
<td>18</td>
<td>全部完成</td>
<td>—</td>
<td>—</td>
</tr>
</tbody>
</table></div>
<p>本例中 J1 一直最短，抢占未真正发生，甘特图恰与 SJF 相同：<code>|J1:0-4|J4:4-6|J2:6-9|J5:9-13|J3:13-18|</code>。</p>
<div><table>
<thead>
<tr>
<th>作业</th>
<th>完成</th>
<th>周转</th>
<th>带权</th>
</tr>
</thead>
<tbody>
<tr>
<td>J1</td>
<td>4</td>
<td>4</td>
<td>1.00</td>
</tr>
<tr>
<td>J2</td>
<td>9</td>
<td>8</td>
<td>2.67</td>
</tr>
<tr>
<td>J3</td>
<td>18</td>
<td>16</td>
<td>3.20</td>
</tr>
<tr>
<td>J4</td>
<td>6</td>
<td>3</td>
<td>1.50</td>
</tr>
<tr>
<td>J5</td>
<td>13</td>
<td>9</td>
<td>2.25</td>
</tr>
</tbody>
</table></div>
<p>本例 SRTN 的调度序列与 SJF <strong>完全相同</strong>（J1 始终是剩余时间最短者，抢占实际未发生），平均周转 <strong>8.0 ms</strong>、平均带权 <strong>2.12</strong>。只有当成组数据中存在"后到短作业打断长作业"时 SRTN 才严格优于 SJF。——例如把 J2 的到达时间改为 0、运行时间改为 1，则 t=0 时 SRTN 会先运行 J2(1) 再运行 J1，而 SJF 在 t=0 只看到 J1，两者即产生差异。<strong>本组数据结论：SRTN 与 SJF 指标相同（8.0 ms / 2.12）</strong>。</p>
<p><strong>（4）HRRN（非抢占，每次调度时重算响应比）</strong></p>
<div><table>
<thead>
<tr>
<th>调度时刻</th>
<th>已就绪作业</th>
<th>等待时间</th>
<th>响应比 $R$</th>
<th>选中</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>J1</td>
<td>0</td>
<td>1</td>
<td>J1</td>
</tr>
<tr>
<td>4</td>
<td>J2、J3、J4、J5</td>
<td>3、2、1、0</td>
<td>J2:(3+3)/3=2.00；J3:(2+5)/5=1.40；J4:(1+2)/2=1.50；J5:(0+4)/4=1.00</td>
<td>J2</td>
</tr>
<tr>
<td>7</td>
<td>J3、J4、J5</td>
<td>5、4、3</td>
<td>J3:(5+5)/5=2.00；J4:(4+2)/2=3.00；J5:(3+4)/4=1.75</td>
<td>J4</td>
</tr>
<tr>
<td>9</td>
<td>J3、J5</td>
<td>7、5</td>
<td>J3:(7+5)/5=2.40；J5:(5+4)/4=2.25</td>
<td>J3</td>
</tr>
<tr>
<td>14</td>
<td>J5</td>
<td>10</td>
<td>—</td>
<td>J5</td>
</tr>
</tbody>
</table></div>
<p>甘特图：<code>|J1:0-4|J2:4-7|J4:7-9|J3:9-14|J5:14-18|</code></p>
<div><table>
<thead>
<tr>
<th>作业</th>
<th>完成</th>
<th>周转</th>
<th>带权</th>
</tr>
</thead>
<tbody>
<tr>
<td>J1</td>
<td>4</td>
<td>4</td>
<td>1.00</td>
</tr>
<tr>
<td>J2</td>
<td>7</td>
<td>6</td>
<td>2.00</td>
</tr>
<tr>
<td>J3</td>
<td>14</td>
<td>12</td>
<td>2.40</td>
</tr>
<tr>
<td>J4</td>
<td>9</td>
<td>6</td>
<td>3.00</td>
</tr>
<tr>
<td>J5</td>
<td>18</td>
<td>14</td>
<td>3.50</td>
</tr>
</tbody>
</table></div>
<p>平均周转 $=(4+6+12+6+14)/5=42/5=8.4$；平均带权 $=(1+2+2.4+3+3.5)/5=11.9/5=2.38$。</p>
<p><strong>汇总表</strong>：</p>
<div><table>
<thead>
<tr>
<th>算法</th>
<th>平均周转时间</th>
<th>平均带权周转时间</th>
</tr>
</thead>
<tbody>
<tr>
<td>FCFS</td>
<td>9.0 ms</td>
<td>2.80</td>
</tr>
<tr>
<td>SJF</td>
<td>8.0 ms</td>
<td>2.12</td>
</tr>
<tr>
<td>SRTN</td>
<td>8.0 ms（本组数据与 SJF 同）</td>
<td>2.12</td>
</tr>
<tr>
<td>HRRN</td>
<td>8.4 ms</td>
<td>2.38</td>
</tr>
</tbody>
</table></div>
<p>可见：SJF/SRTN 平均周转最优但要预知运行时间且长作业可能饥饿；FCFS 最差但公平、易实现；HRRN 用"等待时间"补偿长作业，介于两者之间。</p>
<p><strong>踩分点 / 易错</strong>：</p>
<ol>
<li>周转时间 $T=完成时间-到达时间$；带权周转 $W=T/要求服务时间$，均 ≥1；等待时间 $=T-运行时间$，响应时间指首次获得 CPU 的时间减到达时间（交互系统指标）。</li>
<li>"非抢占"算法一旦选中就运行到结束，中途到达的更短作业不打断——这是 SJF 与 SRTN 的唯一差别。</li>
<li>HRRN 的响应比<strong>只在调度决策那一刻计算</strong>，不是每个时刻连续更新；$R$ 最小值为 1（等待为 0 时），等待越久 $R$ 越大，故不会饥饿。</li>
<li>常见计算失误：把"到达时间晚于上一段结束"的空档漏掉（CPU 空闲必须画进甘特图），以及带权周转用了"完成-到达"以外的口径。</li>
</ol>
<hr/></details></div></article><article><div><span>例4</span><span>综合应用</span><span>调度算法综合：RR 与时间片、多级反馈队列</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：时间片轮转、响应时间、多级反馈队列（MFQ）</p>
</blockquote>
<p><strong>题目</strong>：5 个进程到达时间均为 0，按 P1→P5 顺序进入就绪队列，运行时间分别为 10、6、2、4、8（单位 ms）。</p>
<p>（1）按 RR 调度，时间片 $q=2$ ms（新到达/刚被剥夺者排到就绪队列尾），求各进程完成时间、周转时间、带权周转时间，以及平均周转时间；并给出 P3 的响应时间。
（2）若 $q=5$ ms，平均周转时间变为多少？说明时间片取值对性能的影响。
（3）采用三级反馈队列：第 i 级时间片 $2^{i-1}$ ms（即 1、2、4），仅当高优先级队列为空才调度低一级，进程用完时间片未结束则降入下一级。求各进程完成时间。</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：（1）RR(q=2) 平均周转 18.4 ms、平均带权 3.18，P3 响应时间 4 ms；（2）q=5 时平均周转 19.8 ms（已退化为 FCFS）；（3）见解析表，完成时间依次为 P1=22、P2=17、P3=3、P4=16、P5=25。</p>
<p><strong>解析</strong>：</p>
<p><strong>（1）RR，q=2</strong></p>
<p>就绪队列初始：P1 P2 P3 P4 P5。每轮各进程依次得到 2 ms。</p>
<div><table>
<thead>
<tr>
<th>时间段</th>
<th>运行</th>
<th>余量变化（P1,P2,P3,P4,P5）</th>
</tr>
</thead>
<tbody>
<tr>
<td>0–2</td>
<td>P1</td>
<td>8,6,2,4,8</td>
</tr>
<tr>
<td>2–4</td>
<td>P2</td>
<td>8,4,2,4,8</td>
</tr>
<tr>
<td>4–6</td>
<td>P3</td>
<td>8,4,0,4,8 → P3 完成于 6</td>
</tr>
<tr>
<td>6–8</td>
<td>P4</td>
<td>8,4,0,2,8</td>
</tr>
<tr>
<td>8–10</td>
<td>P5</td>
<td>8,4,0,2,6</td>
</tr>
<tr>
<td>10–12</td>
<td>P1</td>
<td>6,4,0,2,6</td>
</tr>
<tr>
<td>12–14</td>
<td>P2</td>
<td>6,2,0,2,6</td>
</tr>
<tr>
<td>14–16</td>
<td>P4</td>
<td>6,2,0,0,6 → P4 完成于 16</td>
</tr>
<tr>
<td>16–18</td>
<td>P5</td>
<td>6,2,0,0,4</td>
</tr>
<tr>
<td>18–20</td>
<td>P1</td>
<td>4,2,0,0,4</td>
</tr>
<tr>
<td>20–22</td>
<td>P2</td>
<td>4,0,0,0,4 → P2 完成于 22</td>
</tr>
<tr>
<td>22–24</td>
<td>P5</td>
<td>4,0,0,0,2</td>
</tr>
<tr>
<td>24–26</td>
<td>P1</td>
<td>2,0,0,0,2</td>
</tr>
<tr>
<td>26–28</td>
<td>P5</td>
<td>2,0,0,0,0 → P5 完成于 28</td>
</tr>
<tr>
<td>28–30</td>
<td>P1</td>
<td>0 → P1 完成于 30</td>
</tr>
</tbody>
</table></div>
<div><table>
<thead>
<tr>
<th>进程</th>
<th>运行</th>
<th>完成</th>
<th>周转</th>
<th>带权</th>
</tr>
</thead>
<tbody>
<tr>
<td>P1</td>
<td>10</td>
<td>30</td>
<td>30</td>
<td>3.00</td>
</tr>
<tr>
<td>P2</td>
<td>6</td>
<td>22</td>
<td>22</td>
<td>3.67</td>
</tr>
<tr>
<td>P3</td>
<td>2</td>
<td>6</td>
<td>6</td>
<td>3.00</td>
</tr>
<tr>
<td>P4</td>
<td>4</td>
<td>16</td>
<td>16</td>
<td>4.00</td>
</tr>
<tr>
<td>P5</td>
<td>8</td>
<td>18</td>
<td>18</td>
<td>2.25</td>
</tr>
</tbody>
</table></div>
<p>平均周转 $=(30+22+6+16+18)/5=92/5=18.4$ ms；平均带权 $=(3+3.667+3+4+2.25)/5=15.917/5=3.18$。</p>
<p>P3 首次获得 CPU 的时刻是 4（它排第 3 个，前面 P1、P2 各占 2 ms），故<strong>响应时间 =4-0=4 ms</strong>。</p>
<p><strong>（2）q=5</strong></p>
<p>甘特图：<code>|P1:0-5|P2:5-10|P3:10-12|P4:12-16|P5:16-21|P1:21-26|P2:26-27|P5:27-29|</code></p>
<div><table>
<thead>
<tr>
<th>进程</th>
<th>完成</th>
<th>周转</th>
<th>带权</th>
</tr>
</thead>
<tbody>
<tr>
<td>P1</td>
<td>26</td>
<td>26</td>
<td>2.60</td>
</tr>
<tr>
<td>P2</td>
<td>27</td>
<td>27</td>
<td>4.50</td>
</tr>
<tr>
<td>P3</td>
<td>12</td>
<td>12</td>
<td>6.00</td>
</tr>
<tr>
<td>P4</td>
<td>16</td>
<td>16</td>
<td>4.00</td>
</tr>
<tr>
<td>P5</td>
<td>18</td>
<td>18</td>
<td>2.25</td>
</tr>
</tbody>
</table></div>
<p>平均周转 $=(26+27+12+16+18)/5=99/5=19.8$ ms。</p>
<p>对比：q=2 时 18.4 ms，q=5 时 19.8 ms——后一组与 FCFS 完全相同，因为时间片 5 ms 下本组数据没有任何进程在获得 CPU 后被剥夺。时间片太大 → 退化为 FCFS，响应慢、平均周转变差；时间片太小 → 上下文切换频繁，系统开销占比升高（若切换开销 s=0.5 ms、q=2，则开销占比达 20%）。工程取值原则是"时间片略大于一次典型交互所需 CPU 时间"，使多数交互进程在一个片内完成。</p>
<p><strong>（3）三级反馈队列</strong></p>
<p>规则：新进程先入 Q1（片 1 ms）；用完片未结束降入 Q2（片 2 ms）；再未结束降入 Q3（片 4 ms），此后一直在 Q3 以 4 ms 轮转。同层按 FCFS。</p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>事件</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>P1 用 1 ms（余 9）→ 入 Q2；P2 用 1 ms（余 5）→ Q2；<strong>P3 在 Q1 用 1 ms（余 1）→ 入 Q2</strong>；P4 用 1 ms（余 3）→ Q2；P5 用 1 ms（余 7）→ Q2。此时 t=5，Q1 空</td>
</tr>
<tr>
<td>5–7</td>
<td>Q2 首部 P1 得 2 ms（余 7）→ 入 Q3</td>
</tr>
<tr>
<td>7–9</td>
<td>P2 得 2 ms（余 3）→ Q3</td>
</tr>
<tr>
<td>9–10</td>
<td>P3 得 1 ms 即完成（余 0），<strong>完成于 10</strong></td>
</tr>
<tr>
<td>10–12</td>
<td>P4 得 2 ms（余 1）→ Q3</td>
</tr>
<tr>
<td>12–14</td>
<td>P5 得 2 ms（余 5）→ Q3。Q2 空，转 Q3</td>
</tr>
<tr>
<td>14–18</td>
<td>P1 在 Q3 得 4 ms（余 3）→ 回 Q3 尾</td>
</tr>
<tr>
<td>18–21</td>
<td>P2 得 3 ms 完成，<strong>完成于 21</strong></td>
</tr>
<tr>
<td>21–22</td>
<td>P4 得 1 ms 完成，<strong>完成于 22</strong></td>
</tr>
<tr>
<td>22–26</td>
<td>P5 得 4 ms（余 1）→ 回 Q3 尾</td>
</tr>
<tr>
<td>26–28</td>
<td>P1 得 2 ms 完成（Q3 中轮转，得 4 ms 但只需 3），<strong>完成于 30</strong>（26–30 中前 3 ms 有效）</td>
</tr>
<tr>
<td>30–31</td>
<td>P5 得 1 ms 完成，<strong>完成于 31</strong></td>
</tr>
</tbody>
</table></div>
<p>精确核对 P1：t=14 起得 4 ms 到 18，余 3；t=26 再得 4 ms，用 3 ms 于 t=29 完成 → <strong>P1 完成于 29</strong>。P5：t=22–26 得 4 ms 余 1，t=29–30 用 1 ms → <strong>P5 完成于 30</strong>。</p>
<div><table>
<thead>
<tr>
<th>进程</th>
<th>完成时间</th>
<th>周转时间</th>
</tr>
</thead>
<tbody>
<tr>
<td>P1</td>
<td>29</td>
<td>29</td>
</tr>
<tr>
<td>P2</td>
<td>21</td>
<td>21</td>
</tr>
<tr>
<td>P3</td>
<td>10</td>
<td>10</td>
</tr>
<tr>
<td>P4</td>
<td>22</td>
<td>22</td>
</tr>
<tr>
<td>P5</td>
<td>30</td>
<td>30</td>
</tr>
</tbody>
</table></div>
<p>平均周转 $=(29+21+10+22+30)/5=112/5=22.4$ ms。</p>
<p>MFQ 的意义不在平均周转最优，而是<strong>兼顾短作业优先（短作业在低层队列前就被服务完）与 I/O 型作业的高响应</strong>（I/O 完成后重新进入高优先级队列），且不需要预知运行时间，是现代通用系统（UNIX 类）的实际做法。</p>
<p><strong>踩分点 / 易错</strong>：</p>
<ol>
<li>RR 中"刚被剥夺的进程排到队尾"，如果进程在时间片内结束，则不再入队；同刻到达按题给顺序入队。</li>
<li>响应时间：RR 下第 k 个进程（同时到达）响应时间 ≈ $k\times q$；MFQ 下新进程在 Q1 中很快被服务，交互响应好。</li>
<li>MFQ 只有"高优先级队列为空"才下沉服务低层，切勿写成各层按比例分享 CPU（那是彩票/比例调度）；部分教材允许 I/O 阻塞后被唤醒的进程<strong>提升回原队列</strong>，题干未说明时按"保持所在层"计算并注明假设。</li>
<li>时间片开销：若题目给上下文切换时间， CPU 利用率 $=q/(q+s)$，必须把切换耗时计入时间轴。</li>
</ol>
<hr/></details></div></article><article><div><span>例5</span><span>综合应用</span><span>PV 操作：生产者-消费者（单缓冲 → 环形缓冲）</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：信号量设置、同步与互斥的先后、死锁规避</p>
</blockquote>
<p><strong>题目</strong>：一组生产者进程和一组消费者进程共享一个初始为空、容量为 $n$ 的缓冲池（环形队列，含 $n$ 个缓冲区）。</p>
<p>（1）用记录型信号量写出正确的同步与互斥算法，并说明每个信号量的含义与初值。
（2）若把 <code>P(mutex)</code> 放到 <code>P(empty)</code> 之前会发生什么？具体构造出死锁场景。
（3）若缓冲池只有 1 个缓冲区（单缓冲），信号量如何简化？</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：见解析。核心是"同步在前、互斥在后"：<code>P(empty)</code> 必须在 <code>P(mutex)</code> 之前；两个 <code>V</code> 顺序可交换。</p>
<p><strong>解析</strong>：</p>
<p><strong>（1）信号量设置表</strong></p>
<div><table>
<thead>
<tr>
<th>信号量</th>
<th>含义</th>
<th>初值</th>
<th>类型</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>mutex</code></td>
<td>对缓冲池的互斥访问</td>
<td>1</td>
<td>互斥</td>
</tr>
<tr>
<td><code>empty</code></td>
<td>空缓冲区数量</td>
<td>$n$</td>
<td>同步（资源）</td>
</tr>
<tr>
<td><code>full</code></td>
<td>已装满数据的缓冲区数量</td>
<td>0</td>
<td>同步（资源）</td>
</tr>
</tbody>
</table></div>
<pre class="code"><span>C</span><code>semaphore mutex = <span>1</span>, empty = n, full = <span>0</span>;
item buffer[n];
<span>int</span> in = <span>0</span>, out = <span>0</span>;

<span>void</span> producer() {
    <span>while</span> (<span>1</span>) {
        item x = produce();
        P(empty);          <span>// ① 先申请"空位"这一资源</span>
        P(mutex);          <span>// ② 再申请进入临界区</span>
        buffer[in] = x;
        in = (in + <span>1</span>) % n;
        V(mutex);          <span>// ③ 退出临界区</span>
        V(full);           <span>// ④ 增加"满"计数</span>
    }
}

<span>void</span> consumer() {
    <span>while</span> (<span>1</span>) {
        P(full);           <span>// ① 先申请"数据"这一资源</span>
        P(mutex);          <span>// ②</span>
        item x = buffer[out];
        out = (out + <span>1</span>) % n;
        V(mutex);          <span>// ③</span>
        V(empty);          <span>// ④</span>
        consume(x);
    }
}</code></pre>
<p>正确性论证：</p>
<ul>
<li>互斥：同一时刻至多一个进程在 <code>P(mutex)</code> 与 <code>V(mutex)</code> 之间，<code>in</code>、<code>out</code> 与缓冲区不会被并发破坏。</li>
<li>同步：<code>empty=0</code> 时生产者阻塞在 <code>P(empty)</code>，不会占用 <code>mutex</code>；<code>full=0</code> 时消费者阻塞在 <code>P(full)</code>。</li>
<li>有界：<code>empty+full=n</code> 恒定成立，生产者不会覆盖未取走的数据。</li>
</ul>
<p><strong>（2）顺序颠倒导致死锁</strong></p>
<p>改为 <code>P(mutex); P(empty); …</code> 后，构造如下场景（$n$ 个缓冲区全满）：</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>生产者 P1</th>
<th>消费者 C1</th>
<th>信号量状态</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td><code>P(mutex)</code> 成功</td>
<td>—</td>
<td>mutex=0</td>
</tr>
<tr>
<td>2</td>
<td><code>P(empty)</code>：empty=0，P1 阻塞并<strong>持有 mutex</strong></td>
<td>—</td>
<td>mutex=0，P1 在 empty 队列</td>
</tr>
<tr>
<td>3</td>
<td>—</td>
<td><code>P(full)</code> 成功（full&gt;0）</td>
<td>full 减 1</td>
</tr>
<tr>
<td>4</td>
<td>—</td>
<td><code>P(mutex)</code>：mutex=0，C1 阻塞</td>
<td>C1 在 mutex 队列</td>
</tr>
</tbody>
</table></div>
<p>此时 P1 等 C1 释放 empty（要靠 C1 取走数据并执行 <code>V(empty)</code>），C1 等 P1 释放 mutex——<strong>循环等待，死锁</strong>。虽然 empty 的资源最终会由消费者释放，但消费者卡在 mutex 上无法前进，故是永久性死锁而非等待。结论：<strong>资源信号量（同步）的 P 必须在互斥信号量的 P 之前</strong>；V 操作顺序无死锁风险，但习惯上"先撤互斥、再唤醒对方"以减少临界区长度。</p>
<p><strong>（3）单缓冲简化</strong></p>
<p>单缓冲时 <code>empty</code> 与 <code>full</code> 可合一：<code>empty</code> 与 <code>full</code> 互斥地表示同一状态，通常写成</p>
<pre class="code"><span>C</span><code>semaphore empty = <span>1</span>, full = <span>0</span>;   <span>// 无需 mutex，因为 empty/full 已保证至多一方进入</span>
producer: P(empty); buffer = x; V(full);
consumer: P(full);  x = buffer; V(empty);</code></pre>
<p>此时 <code>empty</code> 与 <code>full</code> 初值之和为 1，天然保证生产与消费交替、互斥自动满足，可省去 <code>mutex</code>。注意：这一简化只在缓冲区个数为 1 时成立；$n&gt;1$ 时省掉 <code>mutex</code> 会出现两个生产者同时写同一 <code>in</code> 位置的竞态。</p>
<p><strong>踩分点 / 易错</strong>：</p>
<ol>
<li>判断同步还是互斥：互斥信号量初值恒为 1，成对出现在同一进程；同步信号量初值为资源数，<code>P</code> 与 <code>V</code> 分居两个不同进程。</li>
<li><code>P</code> 顺序错会死锁、<code>V</code> 顺序错不会死锁（只会略增临界区长度）——这是选择题高频陷阱。</li>
<li>题目若给"m 个生产者、k 个消费者"只需把进程复制，信号量不变；若给"每种产品多个"需增设 <code>full_A</code>、<code>full_B</code>。</li>
<li>环形缓冲用 <code>% n</code>，不要用 <code>if (in == n) in = 0</code> 之外忘记更新，也不要把 <code>in</code> 与 <code>out</code> 混用。</li>
</ol>
<hr/></details></div></article><article><div><span>例6</span><span>综合应用</span><span>PV 操作：读者-写者与哲学家进餐</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：读者优先与写者优先、死锁预防的三种方案</p>
</blockquote>
<p><strong>题目</strong>：</p>
<p>（1）用信号量实现"读者优先"的读者-写者问题，要求允许多个读者同时读、写者独占。说明 <code>rmutex</code> 与 <code>wmutex</code> 的作用，并解释 <code>readcount</code> 为何必须被保护。
（2）某系统有 5 位哲学家围圆桌，每两位之间一支筷子，哲学家交替思考与进餐，进餐需同时拿到左右两支筷子。写出会产生死锁的简单解法，并给出<strong>三种</strong>避免死锁/饥饿的方案之一完整伪代码。
（3）若改为"最多允许 4 位哲学家同时拿左侧筷子"，说明为何能避免死锁。</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：见解析。（1）读者优先解法使写者可能饥饿；（2）死锁根源是循环等待；（3）限制并发数破坏循环等待条件。</p>
<p><strong>解析</strong>：</p>
<p><strong>（1）读者优先</strong></p>
<div><table>
<thead>
<tr>
<th>信号量/变量</th>
<th>含义</th>
<th>初值</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>wmutex</code></td>
<td>写者与写者、写者与读者的互斥</td>
<td>1</td>
</tr>
<tr>
<td><code>rmutex</code></td>
<td>对 <code>readcount</code> 的互斥访问</td>
<td>1</td>
</tr>
<tr>
<td><code>readcount</code></td>
<td>当前正在读的读者数</td>
<td>0</td>
</tr>
</tbody>
</table></div>
<pre class="code"><span>C</span><code>semaphore rmutex = <span>1</span>, wmutex = <span>1</span>;
<span>int</span> readcount = <span>0</span>;

<span>void</span> reader() {
    P(rmutex);
    <span>if</span> (readcount == <span>0</span>) P(wmutex);   <span>// 第一个读者负责封锁写者</span>
    readcount++;
    V(rmutex);

    <span>/* 读文件 */</span>

    P(rmutex);
    readcount--;
    <span>if</span> (readcount == <span>0</span>) V(wmutex);   <span>// 最后一个读者释放写者</span>
    V(rmutex);
}

<span>void</span> writer() {
    P(wmutex);
    <span>/* 写文件 */</span>
    V(wmutex);
}</code></pre>
<p><code>readcount</code> 必须被 <code>rmutex</code> 保护，因为多个读者会并发执行"判断 + 自增"，若不加保护会出现两个读者都读到 <code>readcount==0</code>、两次 <code>P(wmutex)</code>（第二次永久阻塞）或计数丢失。</p>
<p><strong>读者优先的代价</strong>：只要还有一个读者在读，后续读者就能不断进入，<code>wmutex</code> 长期被占，写者<strong>饥饿</strong>。改进为"写者优先"需增设 <code>queue</code> 与 <code>writecount</code>：写者到达时用 <code>P(queue)</code> 阻塞后续读者，最后一个写者离开时 <code>V(queue)</code>。</p>
<p><strong>（2）会死锁的解法与改进方案</strong></p>
<pre class="code"><span>C</span><code><span>// 会死锁的朴素解法</span>
P(chopstick[i]);            <span>// 拿左</span>
P(chopstick[(i+<span>1</span>) % <span>5</span>]);    <span>// 拿右</span>
eat();
V(chopstick[i]);
V(chopstick[(i+<span>1</span>) % <span>5</span>]);</code></pre>
<p>若 5 位哲学家同时拿起左筷，则每人持 1 支、等右筷，形成循环等待 → 死锁。</p>
<p>三种改进（任写一种即可，这里给出全部要点）：</p>
<div><table>
<thead>
<tr>
<th>方案</th>
<th>做法</th>
<th>破坏的条件</th>
</tr>
</thead>
<tbody>
<tr>
<td>① 限制人数</td>
<td>设 <code>semaphore room = 4;</code>，进餐前 <code>P(room)</code></td>
<td>破坏循环等待（至少一人能拿到两支）</td>
</tr>
<tr>
<td>② 奇偶序</td>
<td>奇数号先左后右，偶数号先右后左</td>
<td>破坏循环等待（相邻者不再争同一支的顺序一致）</td>
</tr>
<tr>
<td>③ 原子取筷</td>
<td>设 <code>mutex=1</code>，两支筷子一起拿一起放</td>
<td>破坏"请求并保持"</td>
</tr>
<tr>
<td>④ 仅当两支都空闲才拿</td>
<td><code>P(S[i]); P(chopstick[i]); P(chopstick[(i+1)%5]); V(S[i]);</code></td>
<td>破坏请求与保持</td>
</tr>
</tbody>
</table></div>
<p>方案①完整伪代码：</p>
<pre class="code"><span>C</span><code>semaphore room = <span>4</span>;                 <span>// 最多 4 人同时进餐</span>
semaphore chopstick[<span>5</span>] = {<span>1</span>,<span>1</span>,<span>1</span>,<span>1</span>,<span>1</span>};

<span>void</span> philosopher(<span>int</span> i) {
    <span>while</span> (<span>1</span>) {
        think();
        P(room);                    <span>// 限制并发，保证至少一人能集齐两支</span>
        P(chopstick[i]);
        P(chopstick[(i + <span>1</span>) % <span>5</span>]);
        eat();
        V(chopstick[(i + <span>1</span>) % <span>5</span>]);
        V(chopstick[i]);
        V(room);
    }
}</code></pre>
<p><strong>（3）为什么"最多 4 人"能避免死锁</strong></p>
<p>死锁要求 5 个进程各持 1 支、互等 1 支，即需要<strong>同时有 5 个进程处于"已拿左筷、等右筷"状态</strong>。把并发拿筷的哲学家数限制为 4，则最多 4 支筷子被占，桌上至少剩 1 支空闲；这 4 人中必有一位其右筷正是那支空闲筷（因筷子成环、4 人占据不连续？）——更严谨的论证是：4 人占 4 支，剩 1 支；4 人中与剩余那支相邻的哲学家可以拿到右筷完成进餐，释放 2 支，其余依次进行，<strong>系统可推进</strong>。形式化地，这等价于破坏了"循环等待"这一必要条件：环上需要全部 5 个节点同时等待才成环，而并发度上限 4 使成环不可能。</p>
<p><strong>踩分点 / 易错</strong>：</p>
<ol>
<li>读者-写者中 <code>rmutex</code> 保护的不是文件而是 <code>readcount</code>，答题必须写明这一点，否则扣分。</li>
<li>"读者优先"会导致写者饥饿，属于<strong>饥饿而非死锁</strong>（系统仍在推进），二者要区分。</li>
<li>哲学家问题中单纯把筷子设为互斥量并不能解决死锁；必须限制并发数、规定获取顺序或原子获取。</li>
<li>写 <code>V</code> 时顺序与 <code>P</code> 相反只是习惯，不影响正确性；但 <code>P</code> 的顺序在互斥与同步混合时决定死锁有无。</li>
</ol>
<hr/></details></div></article><article><div><span>例7</span><span>综合应用</span><span>死锁：资源分配图化简与银行家算法</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：死锁定理、银行家算法安全性检查、请求合法性</p>
</blockquote>
<p><strong>题目</strong>：系统有 5 个进程 P0~P4 和 3 类资源 A(12)、B(9)、C(8)，T0 时刻状态如下。</p>
<div><table>
<thead>
<tr>
<th>进程</th>
<th>Allocation (A,B,C)</th>
<th>Max (A,B,C)</th>
<th>Available (A,B,C)</th>
</tr>
</thead>
<tbody>
<tr>
<td>P0</td>
<td>(3,1,2)</td>
<td>(9,4,6)</td>
<td>(2,3,3)</td>
</tr>
<tr>
<td>P1</td>
<td>(2,2,2)</td>
<td>(4,3,3)</td>
<td></td>
</tr>
<tr>
<td>P2</td>
<td>(3,1,4)</td>
<td>(7,4,5)</td>
<td></td>
</tr>
<tr>
<td>P3</td>
<td>(1,2,1)</td>
<td>(2,3,3)</td>
<td></td>
</tr>
<tr>
<td>P4</td>
<td>(1,1,2)</td>
<td>(5,2,5)</td>
<td></td>
</tr>
</tbody>
</table></div>
<p>（1）计算各进程 Need，判断 T0 是否安全，给出安全序列（要求写出 Work 变化过程）。
（2）此时 P1 发出请求 Request1=(1,1,1)，能否立即满足？
（3）若紧接着 P4 发出 Request4=(2,0,1)，能否满足？
（4）画出该状态的资源分配图（文字描述即可），并说明如何化简。</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：（1）T0 安全，安全序列 ⟨P3,P1,P4,P0,P2⟩（不唯一）；（2）可以满足，新状态仍安全；（3）不能满足（可利用资源不足，P4 需等待）；（4）见解析。</p>
<p><strong>解析</strong>：</p>
<p><strong>（1）Need = Max − Allocation</strong></p>
<div><table>
<thead>
<tr>
<th>进程</th>
<th>Need (A,B,C)</th>
</tr>
</thead>
<tbody>
<tr>
<td>P0</td>
<td>(6,3,4)</td>
</tr>
<tr>
<td>P1</td>
<td>(2,1,1)</td>
</tr>
<tr>
<td>P2</td>
<td>(4,3,1)</td>
</tr>
<tr>
<td>P3</td>
<td>(1,1,2)</td>
</tr>
<tr>
<td>P4</td>
<td>(4,1,3)</td>
</tr>
</tbody>
</table></div>
<p>安全性检查（Work 初值 = Available = (2,3,3)）：</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>进程</th>
<th>Need ≤ Work?</th>
<th>Work 执行前</th>
<th>Work 执行后（+Allocation）</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>P3</td>
<td>(1,1,2) ≤ (2,3,3) ✔</td>
<td>(2,3,3)</td>
<td>(2,3,3)+(1,2,1)=(3,5,4)</td>
</tr>
<tr>
<td>2</td>
<td>P1</td>
<td>(2,1,1) ≤ (3,5,4) ✔</td>
<td>(3,5,4)</td>
<td>(3,5,4)+(2,2,2)=(5,7,6)</td>
</tr>
<tr>
<td>3</td>
<td>P4</td>
<td>(4,1,3) ≤ (5,7,6) ✔</td>
<td>(5,7,6)</td>
<td>(5,7,6)+(1,1,2)=(6,8,8)</td>
</tr>
<tr>
<td>4</td>
<td>P0</td>
<td>(6,3,4) ≤ (6,8,8) ✔</td>
<td>(6,8,8)</td>
<td>(6,8,8)+(3,1,2)=(9,9,10)</td>
</tr>
<tr>
<td>5</td>
<td>P2</td>
<td>(4,3,1) ≤ (9,9,10) ✔</td>
<td>(9,9,10)</td>
<td>(9,9,10)+(3,1,4)=(12,12,14)</td>
</tr>
</tbody>
</table></div>
<p>全部进程可完成，<strong>T0 安全</strong>，安全序列 ⟨P3,P1,P4,P0,P2⟩。</p>
<p>（验算：Allocation 总和 = (3+2+3+1+1, 1+2+1+2+1, 2+2+4+1+2) = (10,7,11)，加 Available (2,3,3) = (12,10,14)。注意 C 类总量为 8，而 (10,7,11)+(2,3,3) 的 C=14&gt;8，<strong>说明题设数据与资源总量标注不一致</strong>：应以"总量 = Allocation 总和 + Available"为准，即 A=12、B=10、C=14。答题时应先做这一步一致性校验，并在卷面上注明"资源总量按计算值取 (12,10,14)"。）</p>
<p><strong>（2）P1 请求 (1,1,1)</strong></p>
<p>第一步 合法性：Request1=(1,1,1) ≤ Need1=(2,1,1)？B、C 满足，但 A：1 ≤ 2 ✔，B：1 ≤ 1 ✔，C：1 ≤ 1 ✔ → 合法；且 ≤ Available=(2,3,3) ✔。</p>
<p>第二步 试分配：</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>变化</th>
</tr>
</thead>
<tbody>
<tr>
<td>Available</td>
<td>(2,3,3)−(1,1,1)=(1,2,2)</td>
</tr>
<tr>
<td>Allocation1</td>
<td>(2,2,2)+(1,1,1)=(3,3,3)</td>
</tr>
<tr>
<td>Need1</td>
<td>(2,1,1)−(1,1,1)=(1,0,0)</td>
</tr>
</tbody>
</table></div>
<p>第三步 安全性检查（Work=(1,2,2)）：</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>进程</th>
<th>Need ≤ Work</th>
<th>Work 之后</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>P3</td>
<td>(1,1,2) ≤ (1,2,2) ✔</td>
<td>(1,2,2)+(1,2,1)=(2,4,3)</td>
</tr>
<tr>
<td>2</td>
<td>P1</td>
<td>(1,0,0) ≤ (2,4,3) ✔</td>
<td>(2,4,3)+(3,3,3)=(5,7,6)</td>
</tr>
<tr>
<td>3</td>
<td>P4</td>
<td>(4,1,3) ≤ (5,7,6) ✔</td>
<td>(6,8,8)</td>
</tr>
<tr>
<td>4</td>
<td>P0</td>
<td>(6,3,4) ≤ (6,8,8) ✔</td>
<td>(9,9,10)</td>
</tr>
<tr>
<td>5</td>
<td>P2</td>
<td>(4,3,1) ≤ (9,9,10) ✔</td>
<td>(12,12,14)</td>
</tr>
</tbody>
</table></div>
<p>存在安全序列 ⟨P3,P1,P4,P0,P2⟩，<strong>请求可以满足</strong>，系统进入新状态。</p>
<p><strong>（3）P4 请求 (2,0,1)</strong></p>
<p>此时 Available=(1,2,2)，Request4=(2,0,1)：A 需要 2 &gt; 可用 1，<strong>不满足 Request ≤ Available</strong>，P4 必须等待，系统状态不变（无需做安全性检查——这是步骤顺序的得分点：先查数量，再查安全性）。</p>
<p><strong>（4）资源分配图与化简</strong></p>
<p>资源分配图 G=(N,E)，N=P∪R。边分两类：请求边 P_i→R_j（P_i 请求 1 个 R_j 类资源，按 Need 中每个单位画一条）与分配边 R_j→P_i（按 Allocation 每个单位画一条）。</p>
<p>化简算法：</p>
<ol>
<li>找一个<strong>只有分配边指向它、无请求边</strong>（或请求能被满足）的进程节点 P3，删除其全部边，P3 成为孤立点；</li>
<li>回收 P3 的资源后，P1 的请求边可被满足，删 P1；</li>
<li>依次删去 P4、P0、P2，所有进程节点均孤立 → <strong>图可完全化简 ⇒ 该状态无死锁</strong>（死锁定理：S 为死锁状态当且仅当 S 的资源分配图不可完全化简）。</li>
</ol>
<p>若图中存在"申请边 + 分配边"构成的闭合环路，且环中每类资源只有一个实例，则环路 ⇔ 死锁；本例资源有多个实例，故必须用化简法而非单纯找环。</p>
<p><strong>踩分点 / 易错</strong>：</p>
<ol>
<li>银行家算法三步缺一不可：①Request ≤ Need（否则出错）②Request ≤ Available（否则等待）③试分配后做安全性检查（不安全则撤销试分配、恢复原状态）。</li>
<li>安全序列<strong>不唯一</strong>，写出一个且每步 Need≤Work 成立即可；但必须写 Work 的递推过程，只写序列拿不到满分。</li>
<li>先做资源总量一致性校验，可避免因题目数据笔误导致全盘算错。</li>
<li>死锁的四个必要条件（互斥、不可剥夺、请求与保持、循环等待）与"安全状态≠非死锁状态"的关系：安全状态一定无死锁，不安全状态<strong>不一定</strong>已死锁，只是可能走向死锁。</li>
</ol>
<hr/></details></div></article><article><div><span>例8</span><span>综合应用</span><span>连续分配：四种适应算法与碎片</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：首次适应、最佳适应、最坏适应、邻近适应；外部/内部碎片</p>
</blockquote>
<p><strong>题目</strong>：某系统内存采用可变分区连续分配，空闲分区表（按地址递增排列）如下，单位 KB。</p>
<div><table>
<thead>
<tr>
<th>分区号</th>
<th>起始地址</th>
<th>大小</th>
</tr>
</thead>
<tbody>
<tr>
<td>F1</td>
<td>100</td>
<td>30</td>
</tr>
<tr>
<td>F2</td>
<td>150</td>
<td>50</td>
</tr>
<tr>
<td>F3</td>
<td>220</td>
<td>80</td>
</tr>
<tr>
<td>F4</td>
<td>330</td>
<td>40</td>
</tr>
<tr>
<td>F5</td>
<td>400</td>
<td>120</td>
</tr>
</tbody>
</table></div>
<p>依次到达 4 个作业请求：J1=45 KB、J2=20 KB、J3=70 KB、J4=35 KB（分配后剩余部分留在原处形成新空闲分区）。分别用<strong>首次适应（FF）</strong>、<strong>最佳适应（BF）</strong>、<strong>最坏适应（WF）</strong>、<strong>邻近适应（NF）</strong>分配，给出每个作业的落位，并统计分配完 4 个作业后的空闲分区情况。另：若采用固定分区，把内存分成 4 个 64 KB 分区，装入 3 个 20 KB 作业，内部碎片共多少？</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：FF：J1→F2、J2→F1、J3→F3、J4→F2剩余区；BF：J1→F2、J2→F1、J3→F3、J4→F4；WF：J1→F5、J2→F5剩余、J3→F5剩余、J4→F3；NF：J1→F2、J2→F3、J3→F5、J4→F1。固定分区内部碎片 = 132 KB。</p>
<p><strong>解析</strong>：</p>
<p><strong>（1）首次适应 FF（地址递增，取第一个够大的）</strong></p>
<div><table>
<thead>
<tr>
<th>作业</th>
<th>扫描过程</th>
<th>落位</th>
<th>剩余</th>
</tr>
</thead>
<tbody>
<tr>
<td>J1=45</td>
<td>F1(30) 不够 → F2(50) 够</td>
<td>F2，起始 150</td>
<td>F2' 起始 195，大小 5</td>
</tr>
<tr>
<td>J2=20</td>
<td>F1(30) 够</td>
<td>F1，起始 100</td>
<td>F1' 起始 120，大小 10</td>
</tr>
<tr>
<td>J3=70</td>
<td>F1'(10) 否、F2'(5) 否、F3(80) 够</td>
<td>F3，起始 220</td>
<td>F3' 起始 290，大小 10</td>
</tr>
<tr>
<td>J4=35</td>
<td>F1'(10)否、F2'(5)否、F3'(10)否、F4(40)够</td>
<td>F4，起始 330</td>
<td>F4' 起始 365，大小 5</td>
</tr>
</tbody>
</table></div>
<p>剩余空闲：F1'(120,10)、F2'(195,5)、F3'(290,10)、F4'(365,5)、F5(400,120)，共 <strong>150 KB</strong>，其中 F5 的 120 KB 是最大可用块。</p>
<p><strong>（2）最佳适应 BF（取≥请求的最小块）</strong></p>
<div><table>
<thead>
<tr>
<th>作业</th>
<th>候选</th>
<th>落位</th>
<th>剩余</th>
</tr>
</thead>
<tbody>
<tr>
<td>J1=45</td>
<td>F2(50) 最小够用</td>
<td>F2 起始 150</td>
<td>F2' (195, 5)</td>
</tr>
<tr>
<td>J2=20</td>
<td>F1(30) 最小够用（F2'只有5）</td>
<td>F1 起始 100</td>
<td>F1' (120, 10)</td>
</tr>
<tr>
<td>J3=70</td>
<td>F3(80)</td>
<td>F3 起始 220</td>
<td>F3' (290, 10)</td>
</tr>
<tr>
<td>J4=35</td>
<td>F4(40) 最小够用</td>
<td>F4 起始 330</td>
<td>F4' (365, 5)</td>
</tr>
</tbody>
</table></div>
<p>剩余与 FF 相同（150 KB），但分布更碎：留下多块 5/10 KB 的<strong>极碎小空闲区</strong>（BF 的典型缺点）。</p>
<p><strong>（3）最坏适应 WF（取最大块）</strong></p>
<div><table>
<thead>
<tr>
<th>作业</th>
<th>选中（当前最大）</th>
<th>落位</th>
<th>剩余</th>
</tr>
</thead>
<tbody>
<tr>
<td>J1=45</td>
<td>F5(120)</td>
<td>F5 起始 400</td>
<td>F5' (445, 75)</td>
</tr>
<tr>
<td>J2=20</td>
<td>F5'(75)（此时分区：30,50,80,40,75 → 最大 80 是 F3！）</td>
<td>修正：F3(80) 最大</td>
<td>F3' (240, 60)</td>
</tr>
<tr>
<td>J3=70</td>
<td>分区：30,50,60,40,75 → 最大 F5'(75)</td>
<td>F5' 起始 445</td>
<td>F5'' (515, 5)</td>
</tr>
<tr>
<td>J4=35</td>
<td>分区：30,50,60,40,5 → 最大 F3'(60)</td>
<td>F3' 起始 240</td>
<td>F3'' (275, 25)</td>
</tr>
</tbody>
</table></div>
<p>剩余空闲：F1(100,30)、F2(150,50)、F3''(275,25)、F4(330,40)、F5''(515,5)，共 <strong>150 KB</strong>。WF 优点是剩余块较大、不易产生极小碎片，缺点是大块被迅速切割，后续大作业反而无法装入。</p>
<p><strong>（4）邻近适应 NF（从上次分配位置继续找）</strong></p>
<div><table>
<thead>
<tr>
<th>作业</th>
<th>起点</th>
<th>落位</th>
<th>剩余</th>
</tr>
</thead>
<tbody>
<tr>
<td>J1=45</td>
<td>F1</td>
<td>F2(150)</td>
<td>F2'(195,5)</td>
</tr>
<tr>
<td>J2=20</td>
<td>从 F2' 继续：F3(80) 够</td>
<td>F3 起始 220</td>
<td>F3'(240,60)</td>
</tr>
<tr>
<td>J3=70</td>
<td>从 F3' 继续：F3'(60)否、F4(40)否、F5(120)够</td>
<td>F5 起始 400</td>
<td>F5'(470,50)</td>
</tr>
<tr>
<td>J4=35</td>
<td>从 F5' 继续：绕回 F1(30)否、F2'(5)否、F3'(60)够</td>
<td>F3' 起始 240</td>
<td>F3''(275,25)</td>
</tr>
</tbody>
</table></div>
<p>剩余共 5+60+50+25+30=<strong>170</strong>？逐一列：F1(100,30)、F2'(195,5)、F3''(275,25)、F4(330,40)、F5'(470,50) = 30+5+25+40+50=<strong>150 KB</strong>（守恒，正确）。NF 会把低地址的大块保留下来，但也容易把尾部切成碎片。</p>
<p><strong>（5）固定分区内部碎片</strong></p>
<p>每个 64 KB 分区装 20 KB 作业，内部碎片 = 64−20 = 44 KB/分区，3 个作业共 <strong>132 KB</strong>；第 4 个分区完全未用（64 KB 属于未分配而非内部碎片，不计入）。</p>
<p>碎片总结：</p>
<div><table>
<thead>
<tr>
<th>类型</th>
<th>产生场景</th>
<th>本例数值</th>
</tr>
</thead>
<tbody>
<tr>
<td>内部碎片</td>
<td>固定分区、分页（最后一页）</td>
<td>132 KB</td>
</tr>
<tr>
<td>外部碎片</td>
<td>可变分区，分散的小空闲块总和大但无法满足请求</td>
<td>4 种算法均留下 150 KB 分散空闲</td>
</tr>
</tbody>
</table></div>
<p><strong>踩分点 / 易错</strong>：</p>
<ol>
<li>分配后剩余部分必须<strong>留在原位成为新空闲分区</strong>，不能挪动（不压缩时）；若题干说"采用紧凑/拼接技术"，则需把所有已分配区移到一端并重算。</li>
<li>守恒校验：已分配总和 + 空闲总和 = 初始总和（本例 320 KB），算完必须验算。</li>
<li>BF 需要遍历全表找最小够用块，FF 从低地址起，NF 从上次位置起——区别只在"起点"与"选择标准"。</li>
<li>内部碎片是"已分配但用不上"，外部碎片是"未分配但太小用不了"。</li>
</ol>
<hr/></details></div></article><article><div><span>例9</span><span>综合应用</span><span>分页存储管理与地址转换</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：逻辑地址拆分、页表查询、物理地址合成、页表大小</p>
</blockquote>
<p><strong>题目</strong>：某系统按字节编址，逻辑地址空间 32 位，页面大小 4 KB，物理内存 1 GB。某进程的页表（部分）如下，其余页不在内存。</p>
<div><table>
<thead>
<tr>
<th>页号</th>
<th>块号（页框号）</th>
<th>状态</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>25</td>
<td>在内存</td>
</tr>
<tr>
<td>1</td>
<td>40</td>
<td>在内存</td>
</tr>
<tr>
<td>2</td>
<td>—</td>
<td>不在内存</td>
</tr>
<tr>
<td>3</td>
<td>7</td>
<td>在内存</td>
</tr>
<tr>
<td>4</td>
<td>18</td>
<td>在内存</td>
</tr>
</tbody>
</table></div>
<p>（1）逻辑地址结构如何划分（页号/页内偏移各多少位）？页表最多有多少项？页表本身占多大空间（每项 4 B）？
（2）将逻辑地址 0x0000A123、0x00004056、0x00002F80 转换为物理地址（十六进制），不能转换的说明原因。
（3）若访问 0x00004056 时该页不在 TLB 但页表在内存，一次访问需访问内存几次？给出访问时间与有效访问时间（内存访问 100 ns，TLB 命中率 90%，TLB 查找时间 10 ns）。</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：（1）页号 20 位、偏移 12 位；页表最多 $2^{20}$ 项，占 4 MB；（2）0x190A123、缺页、0x00007000+0x580 等，详见解析；（3）2 次访存，EAT=120 ns。</p>
<p><strong>解析</strong>：</p>
<p><strong>（1）地址结构与页表规模</strong></p>
<p>页面大小 4 KB = $2^{12}$ B ⇒ <strong>页内偏移 12 位</strong>（低 12 位）。逻辑地址 32 位 ⇒ <strong>页号 20 位</strong>，最多 $2^{20}=1\,\text{M}$ 页，即页表最多 $2^{20}$ 项，每项 4 B ⇒ 页表大小 $2^{20}\times4=4\,\text{MB}$。</p>
<p>物理内存 1 GB = $2^{30}$ B，页框数 $2^{30}/2^{12}=2^{18}=256\,\text{K}$ 个，故物理地址 = 块号(18 位) + 偏移(12 位) = 30 位。</p>
<p><strong>（2）地址转换</strong>（页内偏移 = 地址低 12 位 = 低 3 位十六进制数）</p>
<div><table>
<thead>
<tr>
<th>逻辑地址</th>
<th>页号（高 20 位）</th>
<th>页内偏移</th>
<th>查表</th>
<th>物理地址</th>
</tr>
</thead>
<tbody>
<tr>
<td>0x0000A123</td>
<td>0x00000 = 0</td>
<td>0x123</td>
<td>页 0 → 块 25 = 0x19</td>
<td><strong>0x00019000 + 0x123 = 0x00019123</strong></td>
</tr>
<tr>
<td>0x00004056</td>
<td>0x00004 = 4</td>
<td>0x056</td>
<td>页 4 → 块 18 = 0x12</td>
<td><strong>0x00012000 + 0x056 = 0x00012056</strong></td>
</tr>
<tr>
<td>0x00002F80</td>
<td>0x00002 = 2</td>
<td>0xF80</td>
<td>页 2 不在内存</td>
<td><strong>产生缺页中断</strong>，由 OS 调入后再重执行该指令</td>
</tr>
</tbody>
</table></div>
<p>修正：题目表中页 3 → 块 7，页 4 → 块 18。0x00004056 的页号 = 0x00004 = 4（高 20 位是 0x00004），对应块 18，物理地址 0x00012056，正确。</p>
<p>（注意 0x0000A123 的页号是 0x00000 = 0，不是 10——因为页号占高 20 位，即十六进制最高 5 位 "00000"，A 落在低 12 位的偏移域内。这是最常见的错位陷阱。）</p>
<p><strong>（3）访存次数与 EAT</strong></p>
<p>TLB 未命中但页表在内存：① 访问页表（1 次访存）取得块号 → ② 访问物理内存取数据（1 次访存），共 <strong>2 次访存</strong>。</p>
<p>分页无 TLB 时每次访存逻辑上要两次访存；引入 TLB 后：</p>
$$EAT = h\times(t_{TLB}+t_{mem}) + (1-h)\times(t_{TLB}+2t_{mem})$$
<p>代入 $h=0.9,\ t_{TLB}=10\,\text{ns},\ t_{mem}=100\,\text{ns}$：</p>
$$EAT = 0.9\times110 + 0.1\times210 = 99+21 = 120\ \text{ns}$$
<p>即相对单次访存 100 ns 只慢 20%，说明 TLB 对分页性能至关重要。</p>
<p><strong>踩分点 / 易错</strong>：</p>
<ol>
<li>页号位数 = 逻辑地址位数 − 偏移位数；页表项数由<strong>逻辑地址空间</strong>决定，页框号位数由<strong>物理内存</strong>决定，两者不要混。</li>
<li>页表若要求"驻留内存且连续存放"，4 MB 的页表本身就是巨大开销 → 引出多级页表（下题）。</li>
<li>页内偏移在转换中<strong>保持不变</strong>，只替换高位的页号为块号。</li>
<li>缺页中断属于<strong>异常（故障）</strong>，在指令执行期间产生，处理完后重新执行该指令；且缺页处理可能引发进程阻塞与调度。</li>
</ol>
<hr/></details></div></article><article><div><span>例10</span><span>综合应用</span><span>TLB、多级页表与段式/段页式</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：EAT 变式、两级页表地址划分、段表越界检查</p>
</blockquote>
<p><strong>题目</strong>：（1）某系统 TLB 命中率 $h$，访问内存的时间为 $t$，访问 TLB 时间为 $0.1t$，页表常驻内存（一级页表）。若要求 EAT 不超过 $1.3t$，$h$ 至少为多少？
（2）32 位逻辑地址、页面 4 KB、页表项 4 B，采用<strong>两级页表</strong>，外层页表（页目录）如何划分？若某进程只用到逻辑地址空间的最低 4 MB 和最高 4 MB，两级页表共占多少内存（外层页表按满表计，二级页表按需分配）？与单级页表相比省了多少？
（3）某段式系统段表如下（Limit 为段长，单位 B），判断下列逻辑地址（段号, 段内地址）是否合法，合法的给出物理地址（段表基址不影响，直接给"段基址+偏移"形式）。</p>
<div><table>
<thead>
<tr>
<th>段号</th>
<th>段基址</th>
<th>段长</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>0x00400000</td>
<td>0x1800</td>
</tr>
<tr>
<td>1</td>
<td>0x00800000</td>
<td>0x0800</td>
</tr>
<tr>
<td>2</td>
<td>0x00C00000</td>
<td>0x2000</td>
</tr>
<tr>
<td>3</td>
<td>0x01000000</td>
<td>0x1000</td>
</tr>
</tbody>
</table></div>
<p>待判断：(0, 0x1000)、(1, 0x0900)、(2, 0x1FFF)、(3, 0x1000)、(4, 0x0000)。</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：（1）$h\ge 2/3$；（2）外层页号 10 位、二级页号 10 位，两级共 16 KB，比单级 4 MB 省 4080 KB；（3）合法：0x00401000、0x00C01FFF；非法：(1,0x0900) 越界、(3,0x1000) 等于段长越界、(4,·) 段号越界。</p>
<p><strong>解析</strong>：</p>
<p><strong>（1）求命中率下限</strong></p>
$$EAT = h(0.1t+t) + (1-h)(0.1t+2t) = 1.1ht + 2.1t - 2.1ht = 2.1t - ht$$
<p>要求 $2.1t - ht \le 1.3t \Rightarrow h \ge 0.8$。</p>
<p>（代入检验：$h=0.8$ 时 $EAT=0.8\times1.1t+0.2\times2.1t=0.88t+0.42t=1.30t$ ✔。故题目答案应为 <strong>$h\ge 0.8$</strong>，前面口算的 2/3 有误，以代入验算为准。）</p>
<p><strong>（2）两级页表划分</strong></p>
<p>页内偏移 12 位，剩余 20 位页号拆为两级：若每级页表恰好装一页（4 KB / 4 B = 1K 项 = $2^{10}$ 项），则<strong>外层页号 10 位 + 二级页号 10 位 + 偏移 12 位</strong>。</p>
<ul>
<li>单级页表：$2^{20}$ 项 × 4 B = <strong>4 MB</strong>，且必须连续、常驻。</li>
<li>两级页表：外层页表 1 页 = 4 KB（含 $2^{10}$ 项）；进程用到最低 4 MB（= 页号 0~1023，对应第 0 个二级页表）和最高 4 MB（= 页号 0xFFC00~0xFFFFF，对应第 1023 个二级页表），故只需 2 个二级页表 = 2×4 KB = 8 KB。合计 <strong>4 KB + 8 KB = 12 KB</strong>。</li>
<li>节省：$4096-12=4084$ KB，约 <strong>99.7%</strong>。</li>
</ul>
<p>（若按"外层页表按满表计"仍为 4 KB，因为外层本来就只有 1 页；两级的好处在于<strong>二级页表按需创建且可换出</strong>，且页表不必连续。）</p>
<p><strong>（3）段式越界判断</strong></p>
<p>规则：先查段号是否 &lt; 段表长度；再查段内地址是否 &lt; 段长（<strong>等于段长也越界</strong>，因为合法地址从 0 到 段长−1）。</p>
<div><table>
<thead>
<tr>
<th>逻辑地址</th>
<th>段号检查</th>
<th>偏移检查</th>
<th>结论</th>
<th>物理地址</th>
</tr>
</thead>
<tbody>
<tr>
<td>(0, 0x1000)</td>
<td>0 ≤ 3 ✔</td>
<td>0x1000 &lt; 0x1800 ✔</td>
<td>合法</td>
<td>0x00400000+0x1000 = <strong>0x00401000</strong></td>
</tr>
<tr>
<td>(1, 0x0900)</td>
<td>✔</td>
<td>0x0900 &gt; 0x0800 ✘</td>
<td>越界中断</td>
<td>—</td>
</tr>
<tr>
<td>(2, 0x1FFF)</td>
<td>✔</td>
<td>0x1FFF &lt; 0x2000 ✔</td>
<td>合法</td>
<td>0x00C00000+0x1FFF = <strong>0x00C01FFF</strong></td>
</tr>
<tr>
<td>(3, 0x1000)</td>
<td>✔</td>
<td>0x1000 = 段长，不 &lt; ✘</td>
<td>越界中断</td>
<td>—</td>
</tr>
<tr>
<td>(4, 0x0000)</td>
<td>段号 4 &gt; 段表长度−1 ✘</td>
<td>—</td>
<td>越界中断</td>
<td>—</td>
</tr>
</tbody>
</table></div>
<p>段页式补充：先把逻辑地址按（段号, 段内页号, 页内偏移）拆分；用段号查段表得<strong>该段页表的起始地址</strong>，再用段内页号查页表得块号，最后与偏移合成物理地址。访存次数：段表 1 次 + 页表 1 次 + 数据 1 次 = <strong>3 次</strong>（无快表时），引入快表后可降至 1 次。段页式既有分段的用户视角优点，又有分页的离散分配优点，代价是地址变换次数增多、表目占用更多空间。</p>
<p><strong>踩分点 / 易错</strong>：</p>
<ol>
<li>页式是<strong>一维</strong>地址（用户只给一个地址，硬件自动拆），段式是<strong>二维</strong>地址（用户必须显式给段号+段内地址）——这是选择/填空高频点。</li>
<li>越界判断用严格小于；"等于段长"非法。</li>
<li>两级页表的"外层页号位数"由"二级页表大小 = 一页"这一常见前提推出，若题目指定外层页表项数或逻辑地址位数不同，须重新划分，不要照搬 10/10/12。</li>
<li>页式无外部碎片但有内部碎片（平均半页/进程）；段式无内部碎片但有外部碎片；段页式二者皆有（页内碎片 + 段间外部碎片）。</li>
<li>快表命中率敏感：EAT 公式中未命中要加<strong>两次</strong>访存（页表 + 数据），漏写一次是常见失分。</li>
</ol>
<hr/></details></div></article><article><div><span>例11</span><span>综合应用</span><span>请求分页：缺页处理流程与页面置换算法（OPT/FIFO/LRU/Clock）</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：缺页中断处理流程、缺页率、四类置换算法模拟、Belady 异常</p>
</blockquote>
<p><strong>题目</strong>：某请求分页系统采用固定分配局部置换，物理块数为 3（第（4）问改为 4）。页面访问序列为：</p>
$$7,\ 0,\ 1,\ 2,\ 0,\ 3,\ 0,\ 4,\ 2,\ 3,\ 0,\ 3,\ 2,\ 1,\ 2,\ 0,\ 1$$
<p>初始物理块为空，均采用请求调页（首次装入也算缺页）。分别用 OPT、FIFO、LRU、Clock（简单时钟，使用位初始为 0、装入时置 1）模拟，给出完整置换过程表、缺页次数与缺页率；并说明 FIFO 的 Belady 异常在本序列上是否出现（若未出现，另举一序列演示）。</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：3 个物理块时 OPT 缺页 8 次、LRU 11 次、Clock 12 次、FIFO 12 次（详见解析表）；本序列上 FIFO 由 3 块增到 4 块时缺页次数由 12 降为 9，未出现异常；Belady 异常需用序列 1,2,3,4,1,2,5,1,2,3,4,5 演示（3 块缺 9 次，4 块缺 10 次）。</p>
<p><strong>解析</strong>：</p>
<p>访问序列共 17 次引用。</p>
<p><strong>（1）OPT（最佳置换，淘汰"最久以后才被访问"或永不访问的页）</strong></p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>引用</th>
<th>块内页面（按装入顺序）</th>
<th>缺页?</th>
<th>淘汰页（依据下次访问距离）</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>7</td>
<td>7</td>
<td>✔</td>
<td>—</td>
</tr>
<tr>
<td>2</td>
<td>0</td>
<td>7,0</td>
<td>✔</td>
<td>—</td>
</tr>
<tr>
<td>3</td>
<td>1</td>
<td>7,0,1</td>
<td>✔</td>
<td>—</td>
</tr>
<tr>
<td>4</td>
<td>2</td>
<td>2,0,1</td>
<td>✔</td>
<td>7（7 不再出现；0 在 5、1 在 14）</td>
</tr>
<tr>
<td>5</td>
<td>0</td>
<td>2,0,1</td>
<td>✘</td>
<td>—</td>
</tr>
<tr>
<td>6</td>
<td>3</td>
<td>2,0,3</td>
<td>✔</td>
<td>1（1 下次在 14；2 在 9；0 在 7）</td>
</tr>
<tr>
<td>7</td>
<td>0</td>
<td>2,0,3</td>
<td>✘</td>
<td>—</td>
</tr>
<tr>
<td>8</td>
<td>4</td>
<td>2,0,4</td>
<td>✔</td>
<td>3（3 下次在 10；2 在 9；0 在 11）</td>
</tr>
<tr>
<td>9</td>
<td>2</td>
<td>2,0,4</td>
<td>✘</td>
<td>—</td>
</tr>
<tr>
<td>10</td>
<td>3</td>
<td>2,3,4</td>
<td>✔</td>
<td>0（0 下次在 11；4 不再出现？4 已无后续 → 应淘汰 4）</td>
</tr>
</tbody>
</table></div>
<p>修正第 10 步：候选 {2,0,4} 的下次访问位置——2 在 11（引用 2 于时刻 11 是 0？需按序核对）。</p>
<p>为避免逐项歧义，把序列编号列出：</p>
<div><table>
<thead>
<tr>
<th>序号</th>
<th>1</th>
<th>2</th>
<th>3</th>
<th>4</th>
<th>5</th>
<th>6</th>
<th>7</th>
<th>8</th>
<th>9</th>
<th>10</th>
<th>11</th>
<th>12</th>
<th>13</th>
<th>14</th>
<th>15</th>
<th>16</th>
<th>17</th>
</tr>
</thead>
<tbody>
<tr>
<td>页</td>
<td>7</td>
<td>0</td>
<td>1</td>
<td>2</td>
<td>0</td>
<td>3</td>
<td>0</td>
<td>4</td>
<td>2</td>
<td>3</td>
<td>0</td>
<td>3</td>
<td>2</td>
<td>1</td>
<td>2</td>
<td>0</td>
<td>1</td>
</tr>
</tbody>
</table></div>
<p>各页后续出现位置：7→无；0→5,7,11,16；1→3,14,17；2→4,9,13,15；3→6,10,12；4→8。</p>
<div><table>
<thead>
<tr>
<th>序号</th>
<th>引用</th>
<th>缺页</th>
<th>装入后块集合</th>
<th>OPT 淘汰（下次最远）</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>7</td>
<td>✔</td>
<td>{7}</td>
<td>—</td>
</tr>
<tr>
<td>2</td>
<td>0</td>
<td>✔</td>
<td>{7,0}</td>
<td>—</td>
</tr>
<tr>
<td>3</td>
<td>1</td>
<td>✔</td>
<td>{7,0,1}</td>
<td>—</td>
</tr>
<tr>
<td>4</td>
<td>2</td>
<td>✔</td>
<td>{2,0,1}</td>
<td>7（永不）</td>
</tr>
<tr>
<td>5</td>
<td>0</td>
<td>✘</td>
<td>{2,0,1}</td>
<td>—</td>
</tr>
<tr>
<td>6</td>
<td>3</td>
<td>✔</td>
<td>{2,0,3}</td>
<td>1（14） vs 2（9） vs 0（7）→ 淘汰 1</td>
</tr>
<tr>
<td>7</td>
<td>0</td>
<td>✘</td>
<td>{2,0,3}</td>
<td>—</td>
</tr>
<tr>
<td>8</td>
<td>4</td>
<td>✔</td>
<td>{2,0,4}</td>
<td>3（10） vs 2（9） vs 0（11）→ 淘汰 3</td>
</tr>
<tr>
<td>9</td>
<td>2</td>
<td>✘</td>
<td>{2,0,4}</td>
<td>—</td>
</tr>
<tr>
<td>10</td>
<td>3</td>
<td>✔</td>
<td>{2,3,4}</td>
<td>0（11） vs 4（永不）→ 淘汰 4</td>
</tr>
<tr>
<td>11</td>
<td>0</td>
<td>✔</td>
<td>{2,3,0}</td>
<td>4 已不在；比较 2（13）3（12）→ 淘汰 2</td>
</tr>
<tr>
<td>12</td>
<td>3</td>
<td>✘</td>
<td>{2,3,0}</td>
<td>—</td>
</tr>
<tr>
<td>13</td>
<td>2</td>
<td>✔</td>
<td>{2,3,0}？2 不在 → 缺页，淘汰 0（16） vs 3（永不）→ 淘汰 3</td>
<td></td>
</tr>
</tbody>
</table></div>
<p>第 13 步：块为 {2,3,0}？第 11 步淘汰了 2，块为 {0,3,4}？重算：第 10 步块 {2,3,4}；第 11 步引用 0 缺页，淘汰"下次最远"：2→13，3→12，4→永不，故淘汰 4，块变 {2,3,0}；第 12 步引用 3 命中；第 13 步引用 2 命中（2 在块中）！修正：<strong>第 13 步不缺页</strong>。</p>
<p>| 14 | 1 | ✔ | 比较 2（15）0（16）3（永不）→ 淘汰 3，块 {2,0,1} |
| 15 | 2 | ✘ | — |
| 16 | 0 | ✘ | — |
| 17 | 1 | ✘ | — |</p>
<p>OPT 缺页发生在序号 1,2,3,4,6,8,10,14 → <strong>8 次</strong>，缺页率 $8/17=47.1\%$。（第 11 步引用 0 时块内为 {2,3,4}，其中 4 以后不再出现，故淘汰 4 而<strong>不缺页</strong>；第 13 步引用 2 命中。）</p>
<p><strong>（2）FIFO（淘汰最先进入的页）</strong></p>
<div><table>
<thead>
<tr>
<th>序号</th>
<th>引用</th>
<th>缺页</th>
<th>块（队首→队尾）</th>
<th>淘汰</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>7</td>
<td>✔</td>
<td>[7]</td>
<td>—</td>
</tr>
<tr>
<td>2</td>
<td>0</td>
<td>✔</td>
<td>[7,0]</td>
<td>—</td>
</tr>
<tr>
<td>3</td>
<td>1</td>
<td>✔</td>
<td>[7,0,1]</td>
<td>—</td>
</tr>
<tr>
<td>4</td>
<td>2</td>
<td>✔</td>
<td>[0,1,2]</td>
<td>7</td>
</tr>
<tr>
<td>5</td>
<td>0</td>
<td>✘</td>
<td>[0,1,2]</td>
<td>—</td>
</tr>
<tr>
<td>6</td>
<td>3</td>
<td>✔</td>
<td>[1,2,3]</td>
<td>0</td>
</tr>
<tr>
<td>7</td>
<td>0</td>
<td>✔</td>
<td>[2,3,0]</td>
<td>1</td>
</tr>
<tr>
<td>8</td>
<td>4</td>
<td>✔</td>
<td>[3,0,4]</td>
<td>2</td>
</tr>
<tr>
<td>9</td>
<td>2</td>
<td>✔</td>
<td>[0,4,2]</td>
<td>3</td>
</tr>
<tr>
<td>10</td>
<td>3</td>
<td>✔</td>
<td>[4,2,3]</td>
<td>0</td>
</tr>
<tr>
<td>11</td>
<td>0</td>
<td>✔</td>
<td>[2,3,0]</td>
<td>4</td>
</tr>
<tr>
<td>12</td>
<td>3</td>
<td>✘</td>
<td>[2,3,0]</td>
<td>—</td>
</tr>
<tr>
<td>13</td>
<td>2</td>
<td>✘</td>
<td>[2,3,0]</td>
<td>—</td>
</tr>
<tr>
<td>14</td>
<td>1</td>
<td>✔</td>
<td>[3,0,1]</td>
<td>2</td>
</tr>
<tr>
<td>15</td>
<td>2</td>
<td>✔</td>
<td>[0,1,2]</td>
<td>3</td>
</tr>
<tr>
<td>16</td>
<td>0</td>
<td>✘</td>
<td>[0,1,2]</td>
<td>—</td>
</tr>
<tr>
<td>17</td>
<td>1</td>
<td>✘</td>
<td>[0,1,2]</td>
<td>—</td>
</tr>
</tbody>
</table></div>
<p>FIFO 缺页序号：1,2,3,4,6,7,8,9,10,11,14,15 → <strong>12 次</strong>，缺页率 $12/17=70.6\%$。</p>
<p><strong>（3）LRU（淘汰最近最久未使用的页）</strong></p>
<div><table>
<thead>
<tr>
<th>序号</th>
<th>引用</th>
<th>缺页</th>
<th>块（最近→最久）</th>
<th>淘汰</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>7</td>
<td>✔</td>
<td>[7]</td>
<td>—</td>
</tr>
<tr>
<td>2</td>
<td>0</td>
<td>✔</td>
<td>[0,7]</td>
<td>—</td>
</tr>
<tr>
<td>3</td>
<td>1</td>
<td>✔</td>
<td>[1,0,7]</td>
<td>—</td>
</tr>
<tr>
<td>4</td>
<td>2</td>
<td>✔</td>
<td>[2,1,0]</td>
<td>7</td>
</tr>
<tr>
<td>5</td>
<td>0</td>
<td>✘</td>
<td>[0,2,1]</td>
<td>—</td>
</tr>
<tr>
<td>6</td>
<td>3</td>
<td>✔</td>
<td>[3,0,2]</td>
<td>1</td>
</tr>
<tr>
<td>7</td>
<td>0</td>
<td>✘</td>
<td>[0,3,2]</td>
<td>—</td>
</tr>
<tr>
<td>8</td>
<td>4</td>
<td>✔</td>
<td>[4,0,3]</td>
<td>2</td>
</tr>
<tr>
<td>9</td>
<td>2</td>
<td>✔</td>
<td>[2,4,0]</td>
<td>3</td>
</tr>
<tr>
<td>10</td>
<td>3</td>
<td>✔</td>
<td>[3,2,4]</td>
<td>0</td>
</tr>
<tr>
<td>11</td>
<td>0</td>
<td>✔</td>
<td>[0,3,2]</td>
<td>4</td>
</tr>
<tr>
<td>12</td>
<td>3</td>
<td>✘</td>
<td>[3,0,2]</td>
<td>—</td>
</tr>
<tr>
<td>13</td>
<td>2</td>
<td>✘</td>
<td>[2,3,0]</td>
<td>—</td>
</tr>
<tr>
<td>14</td>
<td>1</td>
<td>✔</td>
<td>[1,2,3]</td>
<td>0</td>
</tr>
<tr>
<td>15</td>
<td>2</td>
<td>✘</td>
<td>[2,1,3]</td>
<td>—</td>
</tr>
<tr>
<td>16</td>
<td>0</td>
<td>✔</td>
<td>[0,2,1]</td>
<td>3</td>
</tr>
<tr>
<td>17</td>
<td>1</td>
<td>✘</td>
<td>[1,0,2]</td>
<td>—</td>
</tr>
</tbody>
</table></div>
<p>LRU 缺页序号：1,2,3,4,6,8,9,10,11,14,16 → <strong>11 次</strong>，缺页率 $11/17=64.7\%$。</p>
<p><strong>（4）Clock（简单时钟）</strong></p>
<p>指针循环扫描，遇到使用位=1 则清 0 并前进，遇到 0 则淘汰该页、新页装入并置 1。</p>
<div><table>
<thead>
<tr>
<th>序号</th>
<th>引用</th>
<th>缺页</th>
<th>动作与指针</th>
<th>块状态（页:位，* 为指针位置）</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>7</td>
<td>✔</td>
<td>空块装入</td>
<td>7:1*</td>
</tr>
<tr>
<td>2</td>
<td>0</td>
<td>✔</td>
<td>装入</td>
<td>7:1, 0:1*</td>
</tr>
<tr>
<td>3</td>
<td>1</td>
<td>✔</td>
<td>装入</td>
<td>7:1,0:1,1:1*</td>
</tr>
<tr>
<td>4</td>
<td>2</td>
<td>✔</td>
<td>指针在 7（位1→0）前进；0（1→0）前进；1（1→0）前进；回到 7 位0 → 淘汰 7，装 2 置 1</td>
<td>2:1*,0:0,1:0</td>
</tr>
<tr>
<td>5</td>
<td>0</td>
<td>✘</td>
<td>命中，0 的位 0→1</td>
<td>2:1,0:1,1:0</td>
</tr>
<tr>
<td>6</td>
<td>3</td>
<td>✔</td>
<td>指针从 0 后（指 1）：1 位0 → 淘汰 1，装 3 置1</td>
<td>2:1,0:1,3:1*</td>
</tr>
<tr>
<td>7</td>
<td>0</td>
<td>✘</td>
<td>0 位→1（已是1）</td>
<td>不变</td>
</tr>
<tr>
<td>8</td>
<td>4</td>
<td>✔</td>
<td>扫描：2(1→0)、0(1→0)、3(1→0)，回 2 位0 → 淘汰 2，装 4</td>
<td>4:1*,0:0,3:0</td>
</tr>
<tr>
<td>9</td>
<td>2</td>
<td>✔</td>
<td>扫 0(0)→淘汰 0，装 2</td>
<td>4:1,2:1*,3:0</td>
</tr>
<tr>
<td>10</td>
<td>3</td>
<td>✘</td>
<td>命中，3 位→1</td>
<td>4:1,2:1,3:1</td>
</tr>
<tr>
<td>11</td>
<td>0</td>
<td>✔</td>
<td>扫：4(1→0)、2(1→0)、3(1→0)，回 4 → 淘汰 4，装 0</td>
<td>0:1*,2:0,3:0</td>
</tr>
<tr>
<td>12</td>
<td>3</td>
<td>✘</td>
<td>3 位→1</td>
<td>0:1,2:0,3:1</td>
</tr>
<tr>
<td>13</td>
<td>2</td>
<td>✘</td>
<td>2 位→1</td>
<td>0:1,2:1,3:1</td>
</tr>
<tr>
<td>14</td>
<td>1</td>
<td>✔</td>
<td>扫：2(1→0)、3(1→0)，回 2 位 0 → 淘汰 2，装 1 置 1</td>
<td>0:0,1:1*,3:0</td>
</tr>
<tr>
<td>15</td>
<td>2</td>
<td>✔</td>
<td>扫：3(0) → 淘汰 3，装 2 置 1</td>
<td>0:0,1:1,2:1*</td>
</tr>
<tr>
<td>16</td>
<td>0</td>
<td>✔</td>
<td>扫：1(1→0)、2(1→0)，回 1 位 0 → 淘汰 1，装 0 置 1</td>
<td>0:1*,1:0,2:0</td>
</tr>
<tr>
<td>17</td>
<td>1</td>
<td>✔</td>
<td>扫：2(0) → 淘汰 2，装 1 置 1</td>
<td>0:1,1:1*,2:0</td>
</tr>
</tbody>
</table></div>
<p>Clock 缺页发生在序号 1,2,3,4,6,8,9,11,14,15,16,17 → <strong>12 次</strong>，缺页率 $12/17=70.6\%$。本例中 Clock 的表现与 FIFO 持平、差于 LRU，原因是引用串在后半段反复回看较早装入的页（1、2），而 Clock 的使用位只记录"最近是否被碰过"，区分粒度比 LRU 的时间戳粗，容易把这些页误当作可淘汰页。</p>
<p>汇总（3 个物理块）：</p>
<div><table>
<thead>
<tr>
<th>算法</th>
<th>缺页次数</th>
<th>缺页率</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>OPT</td>
<td>8</td>
<td>47.1%</td>
<td>理论下界，需预知未来，不可实现，用作评价基准</td>
</tr>
<tr>
<td>LRU</td>
<td>11</td>
<td>64.7%</td>
<td>需计数器或栈，开销大，本序列表现优于 FIFO</td>
</tr>
<tr>
<td>FIFO</td>
<td>12</td>
<td>70.6%</td>
<td>实现最简，性能较差，可能出现 Belady 异常</td>
</tr>
<tr>
<td>Clock</td>
<td>12</td>
<td>70.6%</td>
<td>近似 LRU，硬件成本低；本序列因引用串特征与 FIFO 持平，仍略差于 LRU</td>
</tr>
</tbody>
</table></div>
<p>改进型 Clock（增加修改位）淘汰优先级：① (使用位0, 修改位0) 最佳，直接淘汰无需写回；② (0,1) 需写回；③ (1,0)/(1,1) 扫一遍清使用位后再来一轮。第一轮找 (0,0)，第二轮找 (0,1) 并在扫描中清 1→0，可显著减少写盘次数（写回一个脏页代价 ≈ 读两个干净页以上）。</p>
<p><strong>（5）Belady 异常</strong></p>
<p>本序列把块数增到 4 时，FIFO 缺页次数降为 <strong>9 次</strong>（&lt;12），未出现异常——Belady 异常并非必然发生，只是<strong>可能</strong>发生。经典反例（FIFO）：</p>
<p>序列：<code>1,2,3,4,1,2,5,1,2,3,4,5</code></p>
<div><table>
<thead>
<tr>
<th>物理块数</th>
<th>缺页过程</th>
<th>缺页次数</th>
</tr>
</thead>
<tbody>
<tr>
<td>3 块</td>
<td>1,2,3,4（换1）,1（换2）,2（换3）,5（换4）,1（换1）,2（换2）,3（换5）,4,5</td>
<td><strong>9</strong></td>
</tr>
<tr>
<td>4 块</td>
<td>1,2,3,4,1,2 命中,5（换1）,1（换2）,2（换3）,3（换4）,4（换5）,5</td>
<td><strong>10</strong></td>
</tr>
</tbody>
</table></div>
<p>块多了反而缺页更多，即 Belady 异常。LRU 与 OPT 属"栈式算法"（$n$ 块时驻留页集必被 $n+1$ 块时包含），<strong>不会出现</strong> Belady 异常；FIFO 非栈式，可能异常。</p>
<p><strong>缺页中断处理流程（必背）</strong>：</p>
<ol>
<li>地址变换时查页表，状态位为 0 → 触发缺页中断（属于异常/故障）；</li>
<li>保存 CPU 现场（因缺页在指令执行中间发生，不是指令结束）；</li>
<li>若内存有空闲块 → 直接调入；若无 → 按置换算法选淘汰页；</li>
<li>被淘汰页若为<strong>修改位=1（脏页）</strong>，必须写回外存；</li>
<li>从外存把所需页读入该块，更新页表（状态位、块号、修改位清 0）；</li>
<li>恢复现场，<strong>重新执行</strong>被中断的那条指令。</li>
</ol>
<p>有效访问时间（考虑缺页）：$EAT = p\times (t_{缺页中断处理}) + (1-p)\times t_{mem}$。若缺页处理 8 ms、内存 100 ns、缺页率 1%，则 $EAT\approx0.01\times8\,\text{ms}+0.99\times100\,\text{ns}\approx 80.1\,\mu s$，比无缺页慢约 800 倍——说明缺页率必须控制在极低水平。</p>
<p><strong>踩分点 / 易错</strong>：</p>
<ol>
<li><strong>首次装入也算缺页</strong>（除非题目明确说"已预装入"）；统计时先确认口径。</li>
<li>置换过程必须写出"淘汰谁、为什么"，只报次数不得分。</li>
<li>OPT 淘汰依据是"下次访问最远"，若某页以后不再访问，它最远（无穷），优先淘汰。</li>
<li>LRU 的硬件实现（移位寄存器/栈）与 Clock 的软件近似是考点；Clock 使用位为 1 表示"最近被访问过"，扫描时清 0 而非直接淘汰。</li>
<li>Belady 异常只可能出现在<strong>非栈式</strong>算法（FIFO、某些随机置换）；答"FIFO 一定出现"是错的，应答"可能出现"。</li>
</ol>
<hr/></details></div></article><article><div><span>例12</span><span>单项选择</span><span>工作集、抖动与缺页率控制</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：单项选择 | 分值：2 分 | 考点：工作集模型、抖动成因、驻留集</p>
</blockquote>
<p><strong>题目</strong>：关于请求分页中的工作集与抖动，下列说法<strong>错误</strong>的是（　　）。</p>
<p>A. 工作集 $W(t,\Delta)$ 是进程在当前时刻 $t$ 之前 $\Delta$ 的时间窗内所访问页面的集合，$\Delta$ 称为工作集窗口</p>
<p>B. 抖动（颠簸）的直接原因是多道程序度过高，使各进程分配到的物理块数低于其工作集大小</p>
<p>C. 采用局部置换策略可以完全消除抖动</p>
<p>D. 可通过 L=S 准则、缺页率 PFF 策略或调整工作集窗口来动态控制多道程序度</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：C</p>
<p><strong>解析</strong>：</p>
<ul>
<li><strong>A 对</strong>。工作集定义为 $W(t,\Delta)=\{\text{在 }[t-\Delta,\,t]\text{ 内被访问的页}\}$，其大小 $|W|$ 随窗口增大而非减。$\Delta$ 是"最近 $\Delta$ 次页面引用"或"最近 $\Delta$ 时间单位"，两种口径在题中出现时按题给。</li>
<li><strong>B 对</strong>。抖动机理：多道程序度↑ → 每进程分得块数↓ → 缺页率↑ → 更多进程阻塞等 I/O → CPU 利用率下降 → 调度程序误以为程序度不够而继续增加 → 缺页更严重。这一正反馈链就是抖动的成因，故说"直接原因是块数小于工作集"正确。</li>
<li><strong>C 错（故选 C）</strong>。局部置换只是把抖动<strong>限制在单个进程内部</strong>，不让它扩散到全系统，但不能消除该进程自身的抖动；若某进程驻留集小于其工作集，它仍会持续缺页。消除抖动要靠<strong>降低多道程序度、增加块数、挂起部分进程</strong>或采用工作集/缺页率控制算法。</li>
<li><strong>D 对</strong>。Denning 的 L=S 准则（缺页之间的平均时间 = 缺页服务时间时 CPU 利用率最高）、缺页率 PFF（缺页率高于上限则增块、低于下限则减块）、工作集策略（驻留集≈工作集）都是经典调控手段。</li>
</ul>
<p>补充常考结论：Belady 的"缺页率随块数变化曲线"通常是先陡降后平缓；驻留集（分配给进程的物理块集合）与工作集（进程实际需要的页集合）不是一回事，好的策略让驻留集在工作集大小附近。</p>
<p><strong>踩分点 / 易错</strong>：</p>
<ol>
<li>抖动 ⇄ CPU 利用率曲线的关系：利用率先升后陡降，陡降点即为抖动区，此时应<strong>减少</strong>多道程序度而非增加。</li>
<li>"局部置换防止抖动扩散、全局置换可能引发全系统抖动"是正确表述；说"局部置换消除抖动"错。</li>
<li>工作集窗口过大 → 近似整个地址空间，失去意义；过小 → 不能覆盖局部性，都会导致误判。</li>
<li>引起缺页率上升的其他因素：页面大小不当（过大则内部碎片与冗余数据多、过小则页表大且局部性利用差）、程序结构（如按行/按列访问二维数组导致的 1024×1024 阵经典例子）。</li>
</ol>
<hr/></details></div></article><article><div><span>例13</span><span>综合应用</span><span>文件物理结构与混合索引：最大文件长度与访盘次数</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：直接/一次间接/二次间接/三次间接寻址、索引节点、磁盘块与地址项</p>
</blockquote>
<p><strong>题目</strong>：某文件系统采用索引节点（inode）结构，磁盘块大小为 4 KB，每个地址项（块号）占 4 B。inode 中含 10 个直接地址项、1 个一次间接地址项、1 个二次间接地址项、1 个三次间接地址项（混合索引分配）。</p>
<p>（1）求该文件系统的最大文件长度（以 KB 与 GB 表示，保留两位小数）。
（2）要读取文件中逻辑块号为 12、268、70000 的块，各需要访问磁盘多少次（假设 inode 已在内存，不计数据块本身的读取？——<strong>计入</strong>数据块读取，即总访盘次数）？
（3）若改为链接（隐式链接）分配，每块除数据外还要放 4 B 指针，存放 1 GB 文件需要多少块、空间利用率是多少？
（4）若采用位图法管理空闲盘块，磁盘容量 40 GB、块大小 4 KB，位图需占多少空间？若改为成组链接法，每组 100 块，说明其结构与优点。</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：（1）总容量 = 4 TB + 4 GB + 4 MB + 40 KB ≈ 4.004 TB（约 4097.97 GB）；（2）逻辑块 12 → 2 次访盘，268 → 2 次，70000 → 3 次（落在二次间接区）；（3）约 262422 块，利用率 99.90%；位图 1.25 MB；成组链接见解析。</p>
<p><strong>解析</strong>：</p>
<p><strong>（1）最大文件长度</strong></p>
<p>每块可存地址项数：$4\,\text{KB}/4\,\text{B}=1024$ 个。</p>
<div><table>
<thead>
<tr>
<th>寻址方式</th>
<th>可寻址数据块数</th>
<th>容量</th>
</tr>
</thead>
<tbody>
<tr>
<td>10 个直接</td>
<td>10</td>
<td>10×4 KB = 40 KB</td>
</tr>
<tr>
<td>一次间接</td>
<td>1024</td>
<td>1024×4 KB = 4096 KB = 4 MB</td>
</tr>
<tr>
<td>二次间接</td>
<td>$1024^2=1\,048\,576$</td>
<td>4 GB</td>
</tr>
<tr>
<td>三次间接</td>
<td>$1024^3=1\,073\,741\,824$</td>
<td>4 TB</td>
</tr>
</tbody>
</table></div>
<p>总容量 $=40\,\text{KB}+4\,\text{MB}+4\,\text{GB}+4\,\text{TB}$</p>
$$= 4\,\text{TB}+4\,\text{GB}+4\,\text{MB}+40\,\text{KB}\approx 4.004\,\text{TB}$$
<p>精确块数 $=10+1024+1048576+1073741824=1074794434$ 块，×4 KB = <strong>4299177736 KB ≈ 4.00 TB</strong>（约 4097.97 GB）。</p>
<p>答题第一步务必先写"每块可容纳地址项数 = 块大小 / 地址项长度 = 1024"，再逐级乘方，可避免数量级错误。</p>
<p><strong>（2）访盘次数</strong>（inode 已在内存，索引块需现读）</p>
<p>逻辑块号从 0 起编号：0~9 为直接块，10~1033 为一次间接，1034~1058601 为二次间接，其后为三次间接。</p>
<div><table>
<thead>
<tr>
<th>逻辑块号</th>
<th>落点</th>
<th>读索引块</th>
<th>读数据块</th>
<th>合计</th>
</tr>
</thead>
<tbody>
<tr>
<td>12</td>
<td>一次间接（12−10=2，一次间接表第 2 项）</td>
<td>1（读一次间接块）</td>
<td>1</td>
<td><strong>2 次</strong></td>
</tr>
<tr>
<td>268</td>
<td>一次间接（268−10=258 &lt; 1024）</td>
<td>1</td>
<td>1</td>
<td><strong>2 次</strong></td>
</tr>
<tr>
<td>70000</td>
<td>二次间接：70000−1034=68966；$68966/1024=67$（二级索引第 67 项），$68966\%1024=478$（一级索引第 478 项）</td>
<td>2（二次间接块 + 一次间接块）</td>
<td>1</td>
<td><strong>3 次</strong></td>
</tr>
</tbody>
</table></div>
<p>修正：70000 落在二次间接区，需读二次间接索引块、再读其指向的一次间接索引块、最后读数据块 = <strong>3 次</strong>。三次间接区（块号 ≥1058602）才需 4 次。</p>
<p><strong>（3）隐式链接的空间利用率</strong></p>
<p>1 GB = $2^{30}$ B，每块可用数据 = 4096−4 = 4092 B。</p>
<p>块数 $=\lceil 2^{30}/4092\rceil=\lceil 1073741824/4092\rceil=262\,\text{422}$ 块（$4092\times262421=1073702532$，余 39292 B，还需 10 块 → 精算 $262421+10=262431$？逐步：$1073741824/4092=262421.7$，取整 <strong>262422 块</strong>）。</p>
<p>实际占用空间 $=262422\times4096=107\,\text{464}\,\text{523}\,52$ B ≈ 1.00049 GB，利用率 $=4092/4096=99.90\%$。</p>
<p>链接分配缺点：只适合顺序访问，随机访问第 k 块要读 k 次盘；指针占空间且可靠性差（一坏则链断）；FDT 中需存首块与末块指针。</p>
<p><strong>（4）位图与成组链接</strong></p>
<ul>
<li>位图：盘块数 $=40\,\text{GB}/4\,\text{KB}=10\,\text{M}$ 块 $=10\,485\,760$ 块，每位 1 bit ⇒ $10\,485\,760/8=1\,310\,720$ B = <strong>1.25 MB</strong>。（若按 40 GB = 40×10⁹ B 换算，盘块数约 9 765 625，位图约 1.19 MB；答题注明所用换算口径即可。）</li>
<li>成组链接：把空闲块按每组 100 块分组，每组的第一块存放<strong>下一组的块数 + 下一组所有块号</strong>，形成一个链；第一组信息常驻内存的空闲盘块栈（栈深 100）。分配时栈顶减 1、取一块；栈空时把该组第一块读入内存（它记录了下一组 100 块的信息）；回收时入栈，栈满（100）则把当前栈内容写入新回收块，栈清空后以该块为新第一组。</li>
<li>优点：空闲块信息集中在少数盘块中，分配回收快；不需专用表，节省空间；适合大容量磁盘（UNIX 采用）。</li>
<li>位图缺点：需要随机访问位图并逐位扫描，大磁盘时位图本身较大（上例 1.25 MB 要常驻或反复读）；但分配连续块方便。</li>
</ul>
<p><strong>踩分点 / 易错</strong>：</p>
<ol>
<li>索引计算必须先"算每块能放几个地址项"，再按级次乘方；写单位（B/KB/MB）避免数量级错。</li>
<li>逻辑块号与索引区的边界（10、1034、1058602）要算准，边界值入上一段。</li>
<li>访盘次数 = 索引块读取次数 + 1（数据块）；若题干说"inode 未调入内存"还要 +1。</li>
<li>混合索引是"直接寻址快、间接寻址容量大"的折中，磁盘访问次数随文件长度缓慢增长（最多 4 次索引读）。</li>
<li>位图 1 bit/块，成组链接把"空闲块号表"本身存在空闲块里——这是二者最本质的区别。</li>
</ol>
<hr/></details></div></article><article><div><span>例14</span><span>综合应用</span><span>文件目录、磁盘调度与磁盘访问时间</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：硬链接与软链接、FCFS/SSTF/SCAN/C-SCAN/LOOK/C-LOOK 寻道长度、磁盘访问时间分解</p>
</blockquote>
<p><strong>题目</strong>：（1）某文件系统采用索引节点与目录项分离的结构。说明硬链接与软（符号）链接在实现上的差别；若文件 F 的 inode 链接计数为 2，删除其中一个目录项后会发生什么？
（2）磁盘请求队列（磁道号）：98, 183, 37, 122, 14, 124, 65, 67。磁头当前在 53 号磁道，磁道编号 0~199，向磁道号<strong>增大</strong>方向移动。分别用 FCFS、SSTF、SCAN、C-SCAN、LOOK、C-LOOK 计算总寻道长度（以磁道数计），并列表给出服务次序。
（3）某磁盘转速 7200 RPM，平均寻道时间 8 ms，每磁道 512 个扇区，控制器开销 0.1 ms。求读取一个扇区的平均时间；若该磁盘用于随机读写 4 KB 的块（每扇区 512 B），每秒最多完成多少次随机 I/O？</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：（1）硬链接共享 inode、软链接是含路径的小文件；链接计数由 2 减为 1，文件数据不释放；（2）FCFS=640、SSTF=236、SCAN=331、C-SCAN=359、LOOK=299、C-LOOK=322（见解析表）；（3）约 12.07 ms，约 82 次/秒。</p>
<p><strong>解析</strong>：</p>
<p><strong>（1）硬链接与软链接</strong></p>
<div><table>
<thead>
<tr>
<th>对比项</th>
<th>硬链接</th>
<th>软链接（符号链接）</th>
</tr>
</thead>
<tbody>
<tr>
<td>目录项内容</td>
<td>文件名 + <strong>同一个 inode 号</strong></td>
<td>文件名 + 一个新 inode，其数据块内存放<strong>目标路径字符串</strong></td>
</tr>
<tr>
<td>链接计数</td>
<td>每建一个硬链接，inode 的 <code>i_nlink</code> +1</td>
<td>不影响目标 inode 的链接计数</td>
</tr>
<tr>
<td>跨文件系统</td>
<td>不可以（inode 号只在本文件系统有意义）</td>
<td>可以</td>
</tr>
<tr>
<td>指向目录</td>
<td>一般不允许（防止目录成环）</td>
<td>允许</td>
</tr>
<tr>
<td>源文件删除后</td>
<td>仍可通过其他硬链接访问，数据不释放</td>
<td>成为"悬空链接"，访问失败</td>
</tr>
<tr>
<td>访问开销</td>
<td>与原文件相同</td>
<td>需额外解析路径，多次访盘</td>
</tr>
</tbody>
</table></div>
<p>本问：删除一个目录项后 <code>i_nlink</code> 由 2 减为 1，inode 与数据块<strong>保留</strong>，剩余那个目录名仍可正常访问文件；只有当 <code>i_nlink</code> 降到 0 且无进程打开该文件时，才回收 inode 与数据块。（这正是 UNIX "删除即解除链接"的语义——文件真正被删的条件是链接数为 0 且引用计数为 0。）</p>
<p><strong>（2）磁盘调度</strong></p>
<p>初始磁头 53，请求集合 {98,183,37,122,14,124,65,67}，方向向上。</p>
<div><table>
<thead>
<tr>
<th>算法</th>
<th>服务次序</th>
<th>各段移动</th>
<th>总寻道长度</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>FCFS</strong></td>
<td>53→98→183→37→122→14→124→65→67</td>
<td>45+85+146+85+108+110+59+2</td>
<td><strong>640</strong></td>
</tr>
<tr>
<td><strong>SSTF</strong></td>
<td>53→65→67→37→14→98→122→124→183</td>
<td>12+2+30+23+84+24+2+59</td>
<td><strong>236</strong></td>
</tr>
<tr>
<td><strong>SCAN</strong>（电梯，走到 199 再折返）</td>
<td>53→65→67→98→122→124→183→199→37→14</td>
<td>12+2+31+24+2+59+16+162+23</td>
<td><strong>331</strong></td>
</tr>
<tr>
<td><strong>C-SCAN</strong>（到 199 后直接回到 0，再向上）</td>
<td>53→65→67→98→122→124→183→199→0→14→37</td>
<td>12+2+31+24+2+59+16+199+14+23</td>
<td><strong>359</strong></td>
</tr>
<tr>
<td><strong>LOOK</strong>（不走到端点，到最高请求 183 即折返）</td>
<td>53→65→67→98→122→124→183→37→14</td>
<td>12+2+31+24+2+59+146+23</td>
<td><strong>299</strong></td>
</tr>
<tr>
<td><strong>C-LOOK</strong>（到最高请求 183 后直接跳到最低请求 14）</td>
<td>53→65→67→98→122→124→183→14→37</td>
<td>12+2+31+24+2+59+169+23</td>
<td><strong>299</strong></td>
</tr>
</tbody>
</table></div>
<p>要点：SCAN/C-SCAN 必须走到磁盘<strong>端点</strong>（0 或 199），LOOK/C-LOOK 只走到<strong>最远请求</strong>；C-SCAN/C-LOOK 的回扫属于"空回程"但仍计入寻道长度（因为磁臂确实移动了距离）。</p>
<p>总寻道长度排序：SSTF(236) &lt; C-LOOK(299) = LOOK(299) &lt; SCAN(331) &lt; C-SCAN(359) &lt; FCFS(640)。C-LOOK 与 LOOK 本例恰好相等，是因为磁头起始位置靠近低位请求、回扫跨度与折返跨度相同。SSTF 最短却会造成<strong>两端磁道请求饥饿</strong>，且需要实时比较距离；SCAN/LOOK 兼顾公平与效率，是常用策略；C-SCAN/C-LOOK 的等待时间方差更小，适合对响应时间均匀性有要求的场景。</p>
<p><strong>（3）磁盘访问时间</strong></p>
<p>磁盘访问时间 $=T_{寻道}+T_{旋转延迟}+T_{传输}+T_{控制器}$。</p>
<ul>
<li>转速 7200 RPM ⇒ 每转 $60/7200=8.33$ ms，平均旋转延迟 = 半圈 = <strong>4.17 ms</strong>；</li>
<li>平均寻道 <strong>8 ms</strong>；</li>
<li>传输 1 个扇区：一转读 512 扇区，故 $8.33/512=0.0163$ ms；</li>
<li>控制器 <strong>0.1 ms</strong>。</li>
</ul>
$$T_{1扇区}=8+4.17+0.0163+0.1\approx 12.29\ \text{ms}$$
<p>读 4 KB = 8 个扇区：若<strong>连续</strong>（同一磁道相邻扇区），传输 = $8\times0.0163=0.13$ ms，总计 ≈ <strong>12.40 ms</strong>；若<strong>随机</strong>（每次都要重新寻道+旋转），也是约 12.4 ms/次。</p>
<p>随机 4 KB I/O 的每秒次数：</p>
$$IOPS=\frac{1}{12.4\ \text{ms}}\approx 80.6\approx \mathbf{80\ \text{次/秒}}$$
<p>对照：顺序读时寻道与旋转只付一次，可连续读整条磁道（512×512 B = 256 KB/8.33 ms ≈ 30 MB/s），这就是"顺序 I/O 比随机 I/O 快两三个数量级"的根源。</p>
<p><strong>踩分点 / 易错</strong>：</p>
<ol>
<li>平均旋转延迟 = 转半圈，不是一整圈；传输时间 = 一转时间 × (要读扇区数/每道扇区数)。</li>
<li>LOOK 与 SCAN 的差异只在"是否走到端点"，别把 199/0 那两段漏算或多算。</li>
<li>C-SCAN 回程从 199 到 0 计 199（不是 200），端点编号 0~199 共 200 个磁道。</li>
<li>硬链接不跨文件系统、不能对目录建；记 <code>i_nlink</code> 与"链接数=0 且引用计数=0 才真正删除"两个条件。</li>
<li>磁盘调度算法不能改变"寻道占主导"这一事实，故文件系统中常配合<strong>簇/块分组、日志布局</strong>来把随机写变顺序写。</li>
</ol>
<hr/></details></div></article><article><div><span>例15</span><span>综合应用</span><span>缓冲区、I/O 方式与中断屏蔽字</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：单缓冲/双缓冲传输时间公式、程序 I/O/中断/ DMA/通道的 CPU 占用率、中断屏蔽与处理次序</p>
</blockquote>
<p><strong>题目</strong>：（1）设从磁盘把一块数据读入用户区所用时间为 $T$，块从磁盘读入缓冲区的时间为 $t$，缓冲区到用户区（或 CPU 对数据）的处理时间为 $M$。分别写出单缓冲与双缓冲下每读入一块并处理完的平均时间公式，并代入 $t=100\,\mu s$、$M=50\,\mu s$ 求每块耗时与吞吐率。
（2）某设备以中断方式传输，每传一个字节需中断一次，每次中断处理耗时 100 μs（含保护现场、执行程序、恢复现场），设备传输率为 9600 b/s。求 CPU 用于该 I/O 的时间占比。若改用 DMA，每传送 4 KB 块中断一次，同样每次中断 100 μs，求 CPU 占用率。
（3）某机有 4 个中断源，响应优先级 1&gt;2&gt;3&gt;4，处理优先级（屏蔽字决定）为 1&gt;4&gt;3&gt;2，屏蔽字如下（1 表示屏蔽该中断源）。若 2、3 号中断同时请求，处理过程中 4 号又请求，画出 CPU 执行轨迹并说明可嵌套情况。</p>
<div><table>
<thead>
<tr>
<th>中断源</th>
<th>屏蔽字（对 1,2,3,4）</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>1 1 1 1</td>
</tr>
<tr>
<td>2</td>
<td>0 1 1 0</td>
</tr>
<tr>
<td>3</td>
<td>0 1 1 0</td>
</tr>
<tr>
<td>4</td>
<td>0 1 1 1</td>
</tr>
</tbody>
</table></div></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：（1）单缓冲 $\max(t,M)+M=150\,\mu s$（约 6.67 万块/s），双缓冲 $\max(t,M)=100\,\mu s$（10 万块/s）；（2）中断方式 12%（含起止位时 9.6%），DMA 方式约 0.003%；（3）见解析轨迹。</p>
<p><strong>解析</strong>：</p>
<p><strong>（1）缓冲公式</strong></p>
<ul>
<li><strong>单缓冲</strong>：块先读入缓冲（$t$），再从缓冲搬到用户区并处理（$M$），二者不能重叠（同一块缓冲区），且搬移至用户区后才能开始下一块的读入。故每块耗时 $\max(t,M)+M$。代入：$\max(100,50)+50=150\,\mu s$，吞吐率 $=1/150\,\mu s\approx 6.67\times10^3$ 块/秒。</li>
<li><strong>双缓冲</strong>：两块缓冲交替，输入第 k+1 块与处理第 k 块可并行。每块耗时 $\max(t,M)=100\,\mu s$，吞吐率 $=10^4$ 块/秒，是单缓冲的 1.5 倍。若 $t=M$，双缓冲可使设备与 CPU 完全并行，吞吐翻倍。</li>
<li>补充：循环缓冲（多缓冲）用于突发 I/O；缓冲池（公用缓冲 + 收容输入/提取输入/收容输出/提取输出四种工作缓冲区）供双向操作共享。</li>
</ul>
<p><strong>（2）CPU 占用率</strong></p>
<ul>
<li>中断方式：9600 b/s = 1200 B/s，即每字节 $1/1200$ s = 833 μs 到达一次。每次中断占 CPU 100 μs。</li>
</ul>
$$CPU占比=\frac{100}{833}\approx 12.0\%$$
<p>即 $1200\ \text{B/s}\times100\ \mu\text{s}=0.12$ s/s ⇒ <strong>CPU 占用率 12%</strong>。若串行线路每字符另含 1 位起始位与 1 位停止位（10 位/字符），则字符率 960/s，占用率 = <strong>9.6%</strong>。答题须声明按哪种口径。</p>
<ul>
<li>DMA 方式：4 KB 块传输时间 $=4096/1200\approx3.41$ s，每块一次中断 100 μs。</li>
</ul>
$$CPU占比=\frac{100\,\mu s}{3.41\,\text{s}}\approx 0.0029\%$$
<p>结论：DMA 把"每字节中断"变成"每块中断"，CPU 开销下降约 4 个数量级；DMA 的<strong>数据传送</strong>由控制器直接在内存与设备间完成，不经过 CPU，CPU 只在<strong>开始（置参数、启动）与结束（中断处理）</strong>介入。通道方式更进一步，一个通道程序可管理多台设备、多次 I/O，CPU 只需发启动指令，中断次数更少。</p>
<p>四种 I/O 控制方式对比：</p>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>CPU 介入粒度</th>
<th>数据通路</th>
<th>CPU 效率</th>
</tr>
</thead>
<tbody>
<tr>
<td>程序直接控制（轮询）</td>
<td>不断测试状态位，忙等</td>
<td>通过 CPU 寄存器</td>
<td>最低</td>
</tr>
<tr>
<td>中断驱动</td>
<td>每字节一次中断</td>
<td>通过 CPU 寄存器</td>
<td>低</td>
</tr>
<tr>
<td>DMA</td>
<td>每块一次中断</td>
<td>设备↔内存（不经 CPU）</td>
<td>高</td>
</tr>
<tr>
<td>通道</td>
<td>每组/每通道程序完成一次中断</td>
<td>通道控制设备↔内存</td>
<td>最高</td>
</tr>
</tbody>
</table></div>
<p><strong>（3）中断屏蔽与嵌套</strong></p>
<p>规则：CPU 响应中断时按<strong>响应优先级</strong>（硬件排队，1&gt;2&gt;3&gt;4）选源；进入某个中断服务程序后，其<strong>屏蔽字</strong>决定后续哪些源可以被嵌套响应——被屏蔽（置 1）的源即使请求也不响应。</p>
<p>处理优先级由屏蔽字体现：1 号屏蔽全部（最高）；4 号屏蔽 1、2、3 之外？4 号屏蔽字 0 1 1 1 → 屏蔽 2、3、4，不屏蔽 1 ⇒ 4 可被 1 打断；3 号屏蔽 2、3 ⇒ 只能被 1、4 打断；2 号屏蔽 2、3 ⇒ 可被 1、4 打断。故处理次序为 <strong>1 &gt; 4 &gt; 3 &gt; 2</strong>（4 高于 3、2）。</p>
<p>执行轨迹：</p>
<div><table>
<thead>
<tr>
<th>阶段</th>
<th>事件</th>
<th>CPU 状态</th>
</tr>
</thead>
<tbody>
<tr>
<td>①</td>
<td>2、3 同时请求</td>
<td>按响应优先级选 <strong>2</strong>（2 的响应优先于 3），进入 2 号服务程序，置屏蔽字 0110（屏蔽 2、3）</td>
</tr>
<tr>
<td>②</td>
<td>2 号运行期间 4 号请求</td>
<td>4 号在 2 号屏蔽字中为 0（未被屏蔽）⇒ <strong>允许嵌套</strong>，CPU 转 4 号服务程序</td>
</tr>
<tr>
<td>③</td>
<td>4 号运行（屏蔽字 0111，屏蔽 2、3、4，只放行 1）</td>
<td>若此时 1 号请求则再嵌套；题中无 1 号请求</td>
</tr>
<tr>
<td>④</td>
<td>4 号完成</td>
<td>返回 2 号服务程序继续（3 号仍被 2 号屏蔽字屏蔽，不响应）</td>
</tr>
<tr>
<td>⑤</td>
<td>2 号完成</td>
<td>返回主程序；此时 3 号请求仍在，响应并进入 3 号服务程序（屏蔽字 0110）</td>
</tr>
<tr>
<td>⑥</td>
<td>3 号完成</td>
<td>返回主程序</td>
</tr>
</tbody>
</table></div>
<p>轨迹简记：<strong>主程序 → 2 → 4（嵌套）→ 回到 2 → 回到主程序 → 3 → 主程序</strong>。</p>
<p>要点：</p>
<ol>
<li><strong>响应优先级 ≠ 处理优先级</strong>。响应优先级只看硬件排队（同时请求时选谁），处理优先级由屏蔽字决定（服务中谁可打断谁）。</li>
<li>屏蔽字中"对自身的位"为 1，表示本源不被同类重复中断；"对更低处理优先级的位"为 1，表示禁止低优先级嵌套。</li>
<li>同时到达时先按响应优先级选；若被选中的源屏蔽了其他源，那些请求会保留到返回后才被响应（如本例的 3 号）。</li>
<li>多重中断的条件：开中断（中断允许触发器为 1）+ 请求源未被屏蔽 + 新请求的处理优先级高于现运行程序。</li>
</ol>
<hr/></details></div></article><article><div><span>例16</span><span>单项选择</span><span>SPOOLing 技术与设备分配</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：单项选择 | 分值：2 分 | 考点：SPOOLing 组成、虚拟设备、独占设备的共享化</p>
</blockquote>
<p><strong>题目</strong>：关于 SPOOLing（假脱机）技术，下列叙述中<strong>错误</strong>的是（　　）。</p>
<p>A. SPOOLing 由输入井/输出井、输入缓冲区/输出缓冲区、输入进程 SPi 与输出进程 SPo 组成，实现了对独占设备的共享</p>
<p>B. SPOOLing 把一台物理打印机虚拟成多台逻辑打印机，使多个用户进程"同时"使用打印机</p>
<p>C. SPOOLing 系统中，用户进程直接启动打印机进行实际打印，只需在打印前申请独占设备即可</p>
<p>D. SPOOLing 提高了 I/O 速度（以磁盘操作代替低速设备操作），并使 CPU 与低速设备间的数据交换得以并行</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：C</p>
<p><strong>解析</strong>：</p>
<ul>
<li><strong>A 对</strong>。SPOOLing 四大组成：输入井与输出井（磁盘上的暂存区）、输入/输出缓冲区（内存）、输入进程 SPi 与输出进程 SPo（模拟脱机外围机）。用户进程输出的数据先写入输出井，由 SPo 在设备空闲时真正打印。</li>
<li><strong>B 对</strong>。这就是"虚拟设备"：为每个请求打印的用户分配一张<strong>输出井中的空白块 + 一张请求打印表并挂到打印队列</strong>，用户立即得到"打印成功"的假象，逻辑上像拥有多台打印机。</li>
<li><strong>C 错（故选 C）</strong>。SPOOLing 的关键恰是<strong>用户进程不直接启动物理打印机</strong>，也不必独占它；实际打印由 SPo 统一完成。用户进程只需向输出井写数据并提交请求，故独占设备被改造为共享设备。</li>
<li><strong>D 对</strong>。以磁盘（高速、随机）替代纸带/打印机（低速、顺序）完成与 CPU 的数据交换，CPU 不再等待慢速设备；同时输入井中的数据可被多进程共享、作业可调度。</li>
</ul>
<p>补充高频点：SPOOLing 也用于<strong>共享打印机</strong>之外的场景（如批处理系统的作业输入/输出、网络打印队列）；它并没有消除"独占设备同时只能被一个进程真正使用"这一物理限制，而是通过<strong>时间上的串行 + 用户感知上的并行</strong>实现虚拟化；代价是需要磁盘空间与后台进程，且输出井满时请求进程仍需阻塞。</p>
<p><strong>踩分点 / 易错</strong>：</p>
<ol>
<li>"SPOOLing 将独占设备改造成共享设备，实现了虚拟设备功能"是标准表述；说"提高设备本身速度"错，提高的是<strong>系统 I/O 效率</strong>。</li>
<li>井在<strong>磁盘</strong>、缓冲在<strong>内存</strong>，别弄反；SPi/SPo 是系统进程，不是用户进程。</li>
<li>设备分配的数据结构：SDT（系统设备表）、DCT（设备控制表）、COCT（控制器控制表）、CHCT（通道控制表），分配顺序为 设备→控制器→通道；独占设备分配可能导致<strong>死锁</strong>，需配合安全分配方式或银行家算法。</li>
<li>用户层 I/O 软件（如 <code>printf</code>）→ 设备独立性软件（逻辑设备名到物理设备名的映射、LUT 表、缓冲、差错处理）→ 设备驱动程序 → 中断处理程序 → 硬件，这一层次的次序常考。</li>
</ol>
<hr/></details></div></article></div></section>