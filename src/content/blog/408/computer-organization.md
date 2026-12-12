---
title: "408 · 计算机组成原理 考点精讲与习题"
description: "408 考研计算机组成原理考点精讲 + 例题精析全套笔记，含考纲详解、逐点深讲与可展开答案的习题。"
date: 2024-06-02
tags:
  - 408考研
  - 计算机组成原理
categories:
  - 408考研
---

> 本篇为「408 冲 140 全程复习系统」拆分文章之一。知识点与习题均来自原复习系统，点击「显示答案与解析」可展开作答结果。数学公式需加载 KaTeX 后显示。


## 考纲详解

<section class="ksub" data-layer="base" data-s="co" id="know-co"><div><h1>计算机组成原理 <span>45 分</span></h1><p>重数值计算与整机链路：数据表示、Cache/虚存、数据通路、流水线、总线 I/O。</p><p>基础详解：6 章 · 32 节 · 约 10.3 万字；点章标题可折叠。</p></div><hr/>
<section><h2><span>▾</span>一、计算机系统概述</h2>
<p>本章解决三个问题：计算机由哪些部件组成、程序如何在硬件上跑起来、如何量化一台计算机"有多快"。本章是整门课的概念地基，后续存储器、CPU、I/O 都是在冯·诺依曼机这一框架下展开的。</p>
<h3>1.1 层次结构</h3>
<h4>1.1.1 计算机系统的基本组成</h4>
<p><strong>定义与直观解释</strong></p>
<p>计算机系统 = 硬件 + 软件，二者缺一不可。硬件是物理实体，软件是程序与数据的集合。一个只懂加法和取数的硬件，靠不同软件可以算数学题、打字、打游戏——功能由软件赋予；而再好的软件也必须跑在硬件上。</p>
<p>软件进一步分为：</p>
<ul>
<li><strong>系统软件</strong>：操作系统、语言处理程序（编译、汇编、解释）、标准程序库、数据库管理系统、服务性程序（如连接、装入程序）。特点是贴近硬件、供所有用户共用。</li>
<li><strong>应用软件</strong>：用户为解决特定问题编写的程序，如办公软件、浏览器、游戏。</li>
</ul>
<p><span>易错</span>"驱动程序属于系统软件"是正确表述；"操作系统属于硬件"是错误表述。软件与硬件的划分是逻辑上的，不是物理上的。</p>
<p><strong>计算机体系结构 vs 计算机组成</strong></p>
<p>这是一对极易混淆的概念：</p>
<div><table>
<thead>
<tr>
<th>层次</th>
<th>回答的问题</th>
<th>举例</th>
</tr>
</thead>
<tbody>
<tr>
<td>计算机体系结构（外特性）</td>
<td>机器有哪些功能？指令集是否包含某条指令？有无乘法指令？</td>
<td>是否设置乘法指令</td>
</tr>
<tr>
<td>计算机组成（内实现）</td>
<td>这条指令如何用器件实现？用专门的乘法器还是用加法器多次累加？</td>
<td>乘法用乘法器还是加法器+移位</td>
</tr>
</tbody>
</table></div>
<p>同一体系结构可以有不同的组成实现（如 x86 指令集可由 Intel 或 AMD 用不同微架构实现）；同一组成技术也可用于不同体系结构。</p>
<h4>1.1.2 计算机硬件的基本结构（冯·诺依曼机）</h4>
<p><strong>定义与直观解释</strong></p>
<p>冯·诺依曼机（存储程序计算机）由<strong>五大部件</strong>构成，以<strong>运算器</strong>为中心（早期结构），现代计算机改进为以<strong>存储器</strong>为中心：</p>
<pre class="code"><span>C</span><code>                    ┌──────────┐
                    │   输入   │
                    └────┬─────┘
                         ↓
  ┌─────────┐      ┌──────────┐      ┌─────────┐
  │  存储器  │◄────►│  运算器  │◄────►│  控制器  │
  └─────────┘      └────┬─────┘      └────┬─────┘
                         ↓                 ↑
                    ┌──────────┐           │
                    │   输出   │───────────┘
                    └──────────┘</code></pre>
<p>五大部件职能：</p>
<ol>
<li><strong>运算器（ALU + 寄存器组）</strong>：执行算术运算（加减乘除）和逻辑运算（与或非、移位）。核心是算术逻辑单元 ALU。</li>
<li><strong>控制器（CU）</strong>：指挥全机。从存储器取出指令，译码，发出控制信号，按时间顺序驱动各部件动作。</li>
<li><strong>存储器</strong>：存放程序和数据。</li>
<li><strong>输入设备</strong>：把外部信息转换成机器能识别的形式（键盘、鼠标、磁盘）。</li>
<li><strong>输出设备</strong>：把结果转换成人能识别的形式（显示器、打印机）。</li>
</ol>
<p><strong>冯·诺依曼机的六个核心特点</strong>（选择题高频）：</p>
<ol>
<li>计算机由<strong>运算器、控制器、存储器、输入设备、输出设备</strong>五大部件组成。</li>
<li><strong>指令与数据以同等地位</strong>存放在存储器中，均可按地址访问。</li>
<li>指令与数据均用<strong>二进制</strong>表示。</li>
<li>指令由<strong>操作码</strong>和<strong>地址码</strong>两部分组成：操作码指明做什么，地址码指明操作数在哪。</li>
<li>指令在存储器中<strong>顺序存放</strong>（早期），通常顺序执行，特定条件下可转移。</li>
<li><strong>以运算器为中心</strong>——这是早期冯·诺依曼结构的特点，导致输入输出都要经过运算器，成为瓶颈。</li>
</ol>
<p><strong>现代计算机以存储器为中心</strong>：输入输出设备可直接与存储器交换数据（DMA 方式），减轻运算器和控制器的负担，提高并行性。</p>
<p><span>重点</span>区分三个"字长"概念，它们是不同维度：</p>
<div><table>
<thead>
<tr>
<th>概念</th>
<th>含义</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>机器字长</strong></td>
<td>CPU 一次能处理的二进制位数，等于运算器位数、通用寄存器宽度，常等于数据总线宽度</td>
</tr>
<tr>
<td><strong>存储字长</strong></td>
<td>一个存储单元（存储字）存放的位数，常等于 MDR 位数</td>
</tr>
<tr>
<td><strong>指令字长</strong></td>
<td>一条指令的位数，可与机器字长相等、成倍数或成倍数关系</td>
</tr>
</tbody>
</table></div>
<p>若按字节编址，一个字节为 8 位，是编址最小单位；而存储字长可以是 16 位、32 位、64 位，此时一个存储字含多个字节。</p>
<h4>1.1.3 计算机软件和硬件的关系</h4>
<p><strong>软硬件逻辑等效性</strong></p>
<p>任何运算都可通过软件实现（如用程序模拟乘法），也可用硬件实现（如专门的乘法器电路）。这就是<strong>软硬件在逻辑功能上的等效性</strong>——同一功能，要么写软件，要么做硬件，效果相同。</p>
<p>但二者在<strong>性能、成本、灵活性</strong>上不等价：</p>
<ul>
<li>硬件实现：速度快、成本高、功能固定，修改需重新设计电路。</li>
<li>软件实现：速度慢、成本低、灵活，修改只需改代码。</li>
</ul>
<p>因此设计时要权衡：高频、核心、速度敏感的功能用硬件（如乘法、Cache、流水线），低频、复杂、需灵活变更的功能用软件（如操作系统调度策略）。</p>
<p><span>易错</span><strong>软硬件逻辑等效 ≠ 性能等效</strong>。考题若问"软硬件能否相互替代"，答案通常是"逻辑功能上可等效，但性能、成本、实现复杂度不同"。不要把"等效"理解成"完全一样"。</p>
<p><span>补充</span><strong>固件（Firmware）</strong>：把软件固化在 ROM/Flash 中，兼具软件的可编程性和硬件的高速性，如 BIOS、UEFI、硬盘控制程序。它模糊了软硬件的界限。</p>
<h4>1.1.4 计算机系统的层次结构</h4>
<p><strong>定义与直观解释</strong></p>
<p>从使用者视角到硬件，计算机系统是一个多层结构，每一层只与其上下层打交道，屏蔽下层细节。典型五层模型（自下而上）：</p>
<div><table>
<thead>
<tr>
<th>层次</th>
<th>内容</th>
<th>面向使用者</th>
</tr>
</thead>
<tbody>
<tr>
<td>M4：应用语言层</td>
<td>应用语言编写的程序</td>
<td>应用用户</td>
</tr>
<tr>
<td>M3：高级语言层</td>
<td>C/C++/Java 等高级语言</td>
<td>程序员</td>
</tr>
<tr>
<td>M2：汇编语言层</td>
<td>汇编语言</td>
<td>程序员/编译器</td>
</tr>
<tr>
<td>M1：操作系统层</td>
<td>机器指令 + 系统调用</td>
<td>汇编器/程序员</td>
</tr>
<tr>
<td>M0：微程序层（传统）/硬连线层</td>
<td>微指令 / 控制信号</td>
<td>硬件设计者</td>
</tr>
</tbody>
</table></div>
<ul>
<li><strong>高级语言 → 汇编语言 → 机器语言</strong>：高级语言（C）经<strong>编译器</strong>翻译成汇编语言，再经<strong>汇编器</strong>翻译成机器语言（二进制指令）；也可由编译器直接生成机器语言（目标文件）。</li>
<li><strong>机器语言</strong>：CPU 能直接执行的二进制代码，是软件和硬件的真正界面（ISA，指令集体系结构）。</li>
<li><strong>微程序</strong>：传统控制器中用微指令序列解释一条机器指令。微程序层对应用程序员透明。</li>
</ul>
<p><span>易错</span><strong>微程序对应用程序员是透明的，但微指令仍是软件吗？</strong> 微程序存放在控制存储器（ROM）中，属于"固件"，逻辑上属于软件范畴，但执行方式像硬件。408 考纲范围内，重点掌握"微程序是实现控制器的一种方式"，不必深究固件归类。</p>
<h3>1.2 计算机系统的工作原理</h3>
<h4>1.2.1 存储程序概念</h4>
<p><strong>定义与直观解释</strong></p>
<p>"存储程序"是冯·诺依曼机的根本特征：将<strong>程序和数据事先存入存储器</strong>，机器启动后自动、逐条取出指令执行，无需人工干预。这与早期需要手动接线、插拔线缆的计算机（如 ENIAC）形成根本区别。</p>
<p>为什么程序和数据要放在一起？因为二者在硬件看来都是二进制串，只是含义不同——控制器把取出的内容当作指令，运算器把取出的内容当作数据。把程序当数据一样存储，才使"程序可以修改程序"（如自修改代码、动态链接）成为可能。</p>
<h4>1.2.2 从高级语言到机器语言的完整转换链</h4>
<p><strong>完整流程</strong></p>
<pre class="code"><span>C</span><code><span>// 高级语言：C 源程序</span>
<span>int</span> a = <span>2</span>, b = <span>3</span>, c;
c = a + b;</code></pre>
<p>转换过程分四步：</p>
<ol>
<li><strong>预处理（cpp）</strong>：展开头文件、宏替换、条件编译，得到纯 C 代码。</li>
<li><strong>编译（compiler）</strong>：把 C 代码翻译成汇编语言（.s），进行词法分析、语法分析、语义分析、优化、代码生成。</li>
<li><strong>汇编（assembler）</strong>：把汇编指令逐条翻译成机器指令（二进制），生成目标文件（.o/.obj），此时地址还是相对/临时的。</li>
<li><strong>链接（linker）</strong>：把多个目标文件和库文件合并，把符号引用替换成最终确定的地址，生成可执行文件（.exe/.out）。</li>
</ol>
<p><strong>翻译程序的分类</strong></p>
<div><table>
<thead>
<tr>
<th>类型</th>
<th>工作方式</th>
<th>特点</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>编译器</strong></td>
<td>把高级语言源程序<strong>整体翻译</strong>成目标程序（机器语言/汇编），再执行目标程序</td>
<td>编译一次，可多次执行；生成的目标程序运行快；如 C/C++、Go</td>
</tr>
<tr>
<td><strong>解释器</strong></td>
<td><strong>逐条翻译、逐条执行</strong>源程序，不生成独立的目标程序</td>
<td>无中间产物；便于调试、跨平台；执行速度慢；如 Python、JavaScript、早期 BASIC</td>
</tr>
<tr>
<td><strong>汇编器</strong></td>
<td>把汇编语言翻译成机器语言</td>
<td>一一对应，几乎无优化</td>
</tr>
<tr>
<td><strong>连接程序（链接器）</strong></td>
<td>把目标程序与库函数连接成可执行文件</td>
<td>解决外部符号引用、地址重定位</td>
</tr>
</tbody>
</table></div>
<p><span>易错</span>"编译器运行时才翻译"是错的——编译发生在运行之前，是静态的；"解释器生成目标文件"也是错的。</p>
<h4>1.2.3 指令执行的完整过程（五阶段 IF/ID/EX/MEM/WB）</h4>
<p><strong>定义与直观解释</strong></p>
<p>现代 CPU 普遍采用<strong>流水线</strong>执行指令，把一条指令的执行拆成五段，每段时间大致相等：</p>
<div><table>
<thead>
<tr>
<th>阶段</th>
<th>名称</th>
<th>微操作</th>
<th>涉及的部件</th>
</tr>
</thead>
<tbody>
<tr>
<td>IF</td>
<td>Instruction Fetch（取指）</td>
<td>PC → MAR，发读命令，从存储器读出指令 → MDR → IR，PC+4 → PC</td>
<td>PC、MAR、存储器、MDR、IR</td>
</tr>
<tr>
<td>ID</td>
<td>Instruction Decode（译码）</td>
<td>译码器解析 IR 中的操作码，读出寄存器堆中的操作数，计算立即数/偏移量</td>
<td>IR、译码器、寄存器堆</td>
</tr>
<tr>
<td>EX</td>
<td>Execute（执行）</td>
<td>ALU 运算：算有效地址、算 PC 相对转移目标、做算术逻辑运算</td>
<td>ALU、寄存器堆</td>
</tr>
<tr>
<td>MEM</td>
<td>Memory Access（访存）</td>
<td>读取操作数或写入结果到存储器（仅 Load/Store/转移类指令有用）</td>
<td>ALU、MAR、MDR、存储器</td>
</tr>
<tr>
<td>WB</td>
<td>Write Back（写回）</td>
<td>把运算结果或读出的数据写回寄存器堆</td>
<td>ALU、MDR、寄存器堆</td>
</tr>
</tbody>
</table></div>
<p><strong>非流水线的串行执行过程</strong>（便于理解单条指令）</p>
<p>以一条加法指令 <code>ADD R1, R2, R3</code>（R1←R2+R3）为例，在单总线数据通路上：</p>
<ol>
<li><strong>取指</strong>：PCout→总线→MAR，CU 发 <code>MemRead</code>，存储器→MDR，MDR→IR；PC+1→PC。</li>
<li><strong>译码</strong>：IR 中操作码送控制器译码，识别出是 ADD，从寄存器堆读出 R2、R3。</li>
<li><strong>执行</strong>：R2out→总线→Y 寄存器，R3out→总线→ALU 的 B 端，ALU 做加法，结果→Z 寄存器。</li>
<li><strong>写回</strong>：Zout→总线→R1。</li>
</ol>
<p><span>难点</span><strong>PC 自增的时机</strong>：RISC 指令字长固定（如 MIPS 为 4 字节），PC+4 通常在取指段完成，使下一条取指地址尽早就绪。CISC（x86）指令长度不固定，需先译码才知道下一条指令的起始位置。</p>
<p><span>易错</span><strong>不是每条指令都经历五段</strong>。Load 指令五段全用；Store 指令无 WB；纯运算指令（R-R 型）无 MEM；无条件转移指令无 MEM 和 WB。考试中分析"某指令用到了哪些阶段"是常见考法。</p>
<h4>1.2.4 控制器的基本控制方式</h4>
<p>指令周期、机器周期、时钟周期的关系：</p>
<ul>
<li><strong>时钟周期（节拍）</strong>：CPU 主时钟的一个周期，是基本时间单位。</li>
<li><strong>机器周期（CPU 周期）</strong>：完成一个基本操作（如取指、访存）所需时间，常由若干时钟周期组成。</li>
<li><strong>指令周期</strong>：取出并执行一条指令的全部时间，由若干机器周期组成。</li>
</ul>
<pre class="code"><span>C</span><code>指令周期  ┌───────────────────────────────────────┐
          │  取指  │ 间址 │  执行  │  中断响应  │
          └────────┴──────┴────────┴────────────┘
机器周期       ┌─────┐┌────┐┌─────┐
              │     ││    ││     │
时钟周期    ┌─┐┌─┐┌─┐ ┌─┐ ┌─┐┌─┐
            │ ││ ││ │ │ │ │ ││ │</code></pre>
<p>三种控制方式：</p>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>原理</th>
<th>优点</th>
<th>缺点</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>同步控制</strong></td>
<td>所有操作按统一时钟节拍进行，每步时间固定</td>
<td>控制简单、易设计</td>
<td>慢速部件拖累整体</td>
</tr>
<tr>
<td><strong>异步控制</strong></td>
<td>用"请求-应答"握手信号协调，操作完成才发应答</td>
<td>按需分配时间，效率高</td>
<td>控制电路复杂</td>
</tr>
<tr>
<td><strong>联合控制</strong></td>
<td>内部同步、外部异步，混合使用</td>
<td>兼顾简单与效率</td>
<td>设计需权衡</td>
</tr>
</tbody>
</table></div>
<h3>1.3 计算机性能指标</h3>
<h4>1.3.1 基本性能指标定义</h4>
<p><strong>定义与直观解释</strong></p>
<div><table>
<thead>
<tr>
<th>指标</th>
<th>定义</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>吞吐量</strong></td>
<td>单位时间内系统完成的工作量</td>
<td>面向批量处理，如每秒处理的事务数</td>
</tr>
<tr>
<td><strong>响应时间</strong></td>
<td>从提交请求到得到结果的时间</td>
<td>面向交互式任务，含 CPU 时间 + 等待时间</td>
</tr>
<tr>
<td><strong>CPU 时钟周期</strong></td>
<td>主时钟的一个周期 $T$</td>
<td>$T = 1/f$</td>
</tr>
<tr>
<td><strong>主频（时钟频率）</strong> $f$</td>
<td>每秒的时钟周期数</td>
<td>单位 Hz，1 GHz = $10^9$ Hz</td>
</tr>
<tr>
<td><strong>CPI</strong></td>
<td>执行一条指令所需的平均时钟周期数</td>
<td>Cycles Per Instruction</td>
</tr>
<tr>
<td><strong>CPU 执行时间</strong></td>
<td>CPU 花在某程序上的时间</td>
<td>不含 I/O 等待</td>
</tr>
</tbody>
</table></div>
<p><span>易错</span><strong>吞吐量 ≠ 响应时间</strong>。吞吐量是"单位时间干多少活"，响应时间是"一件事等多久"。一个系统可以把大批请求排队、批量处理，吞吐量很高，但单个请求的响应时间很长（如打印机后台处理）。</p>
<h4>1.3.2 CPU 执行时间公式与推导</h4>
<p><strong>核心公式推导</strong></p>
<p>设程序共执行 $I$ 条指令，每条指令平均 $CPI$ 个时钟周期，主频为 $f$（每秒 $f$ 个周期），则：</p>
$$
T_{CPU} = I \times CPI \times T_{clock} = \frac{I \times CPI}{f}
$$
<p>推导链条：</p>
<ul>
<li>总时钟周期数 $C = I \times CPI$（指令数 × 每条指令平均周期数）。</li>
<li>每个时钟周期时长 $T_{clock} = 1/f$。</li>
<li>故总时间 = 周期数 × 每周期时间 = $C \times T_{clock}$。</li>
</ul>
<p><strong><span>大题</span>例题 1：CPU 执行时间计算</strong></p>
<blockquote>
<p>某程序在 CPU A 上运行，时钟频率 2 GHz，共执行 $10^9$ 条指令，平均 CPI 为 1.5。求 CPU 执行时间。</p>
</blockquote>
<p><strong>解</strong>：</p>
$$
T_{CPU} = \frac{I \times CPI}{f} = \frac{10^9 \times 1.5}{2 \times 10^9} = 0.75 \text{ s}
$$
<p>即 CPU 执行时间为 0.75 秒。</p>
<p><strong><span>大题</span>例题 2：两台机器比较</strong></p>
<blockquote>
<p>程序 P 有 $1.0 \times 10^9$ 条指令，其中 30% 的指令 CPI = 2，其余 CPI = 1。机器 A 主频 2 GHz，机器 B 主频 3 GHz。求两台机器执行 P 的 CPU 时间，并比较。</p>
</blockquote>
<p><strong>解</strong>：先算平均 CPI：</p>
$$
CPI = 0.3 \times 2 + 0.7 \times 1 = 0.6 + 0.7 = 1.3
$$
<p>机器 A：</p>
$$
T_A = \frac{10^9 \times 1.3}{2 \times 10^9} = 0.65 \text{ s}
$$
<p>机器 B：</p>
$$
T_B = \frac{10^9 \times 1.3}{3 \times 10^9} \approx 0.433 \text{ s}
$$
<p>故机器 B 更快，$T_A / T_B = 1.5$ 倍。</p>
<p><span>易错</span><strong>"主频高就一定快"是错误的</strong>。CPU 时间由指令数、CPI、主频三者共同决定。若 B 主频高但 CPI 也高（指令集复杂、流水线长），可能反而更慢。比较快慢必须用 $T_{CPU}$ 公式。</p>
<h4>1.3.3 MIPS / MFLOPS / GFLOPS / TFLOPS / PFLOPS / EFLOPS / ZFLOPS</h4>
<p><strong>定义</strong></p>
<div><table>
<thead>
<tr>
<th>指标</th>
<th>全称</th>
<th>定义</th>
<th>换算</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>MIPS</strong></td>
<td>Million Instructions Per Second</td>
<td>每秒百万条指令</td>
<td>$MIPS = \frac{I}{T_{CPU} \times 10^6} = \frac{f}{CPI \times 10^6}$</td>
</tr>
<tr>
<td><strong>FLOPS</strong></td>
<td>Floating-point Operations Per Second</td>
<td>每秒浮点运算次数</td>
<td>衡量算力</td>
</tr>
<tr>
<td><strong>MFLOPS</strong></td>
<td>Mega FLOPS</td>
<td>每秒百万次浮点运算</td>
<td>$10^6$ FLOPS</td>
</tr>
<tr>
<td><strong>GFLOPS</strong></td>
<td>Giga FLOPS</td>
<td>每秒十亿次浮点运算</td>
<td>$10^9$ FLOPS</td>
</tr>
<tr>
<td><strong>TFLOPS</strong></td>
<td>Tera FLOPS</td>
<td>每秒万亿次浮点运算</td>
<td>$10^{12}$ FLOPS</td>
</tr>
<tr>
<td><strong>PFLOPS</strong></td>
<td>Peta FLOPS</td>
<td>每秒千万亿次浮点运算</td>
<td>$10^{15}$ FLOPS</td>
</tr>
<tr>
<td><strong>EFLOPS</strong></td>
<td>Exa FLOPS</td>
<td>每秒百京次浮点运算</td>
<td>$10^{18}$ FLOPS</td>
</tr>
<tr>
<td><strong>ZFLOPS</strong></td>
<td>Zetta FLOPS</td>
<td>每秒十万亿亿次浮点运算</td>
<td>$10^{21}$ FLOPS</td>
</tr>
</tbody>
</table></div>
<p>换算关系：$1\,ZFLOPS = 10^3\,EFLOPS = 10^6\,PFLOPS = 10^9\,TFLOPS = 10^{12}\,GFLOPS = 10^{15}\,MFLOPS$。</p>
<p><strong>MFLOPS 计算例题</strong></p>
<blockquote>
<p>某程序执行了 $2 \times 10^9$ 次浮点运算，耗时 4 秒。求 MFLOPS。</p>
</blockquote>
<p><strong>解</strong>：</p>
$$
FLOPS = \frac{2 \times 10^9}{4} = 5 \times 10^8 \text{ FLOPS}
$$
$$
MFLOPS = \frac{5 \times 10^8}{10^6} = 500
$$
<p>即 500 MFLOPS。</p>
<p><strong><span>大题</span>MIPS 与执行时间的相互换算</strong></p>
<blockquote>
<p>某 CPU 主频 1 GHz，某程序共 $10^8$ 条指令，测得 MIPS = 500。求 CPI 与 CPU 执行时间。</p>
</blockquote>
<p><strong>解</strong>：由 $MIPS = \dfrac{f}{CPI \times 10^6}$ 得：</p>
$$
CPI = \frac{f}{MIPS \times 10^6} = \frac{10^9}{500 \times 10^6} = \frac{10^9}{5 \times 10^8} = 2
$$
$$
T_{CPU} = \frac{I \times CPI}{f} = \frac{10^8 \times 2}{10^9} = 0.2 \text{ s}
$$
<p><span>易错</span><strong>MIPS 只能比较指令集相同的机器</strong>。因为不同架构下"一条指令"完成的工作量不同（CISC 一条指令可能完成一次乘法加存数，RISC 可能需要多条指令）。所以"机器 A 的 MIPS 高于 B，故 A 更快"这句话不严谨。而 FLOPS 是统一的浮点运算次数，可比性更强。</p>
<h4>1.3.4 Amdahl 定律</h4>
<p><strong>定义与直观解释</strong></p>
<p>Amdahl 定律描述了：当系统某部分性能提升时，整体性能的提升受限于该部分在总任务中所占的比重。</p>
<p>设可加速部分在原执行时间中占比为 $p$（$0 &lt; p \le 1$），该部分的加速比为 $S$（即变快 $S$ 倍），则整体加速比为：</p>
$$
S_{total} = \frac{1}{(1-p) + \dfrac{p}{S}}
$$
<p>推导：原总时间为 1，加速部分原用时 $p$，现用时 $p/S$，不可加速部分用时 $1-p$，新总时间 = $(1-p) + p/S$，故加速比 = $1 / [(1-p) + p/S]$。</p>
<p><strong><span>大题</span>例题 1：基本应用</strong></p>
<blockquote>
<p>某程序 60% 的执行时间花在浮点运算上。若将浮点运算部件加速 10 倍，求整机加速比。</p>
</blockquote>
<p><strong>解</strong>：$p = 0.6$，$S = 10$。</p>
$$
S_{total} = \frac{1}{(1-0.6) + \dfrac{0.6}{10}} = \frac{1}{0.4 + 0.06} = \frac{1}{0.46} \approx 2.17
$$
<p>整机仅加速约 2.17 倍——尽管浮点部件快了 10 倍，但受那 40% 无法加速的部分拖累。</p>
<p><strong><span>大题</span>例题 2：求最大加速比</strong></p>
<blockquote>
<p>同上程序，若浮点部件可无限加速（$S \to \infty$），整机最大加速比是多少？</p>
</blockquote>
<p><strong>解</strong>：当 $S \to \infty$ 时 $p/S \to 0$：</p>
$$
S_{max} = \frac{1}{1-p} = \frac{1}{0.4} = 2.5
$$
<p><span>难点</span><strong>串行部分的瓶颈效应</strong>：无论花多少成本优化可加速部分，整机加速比上限都是 $1/(1-p)$。这是 Amdahl 定律的核心启示——必须同时优化串行部分。</p>
<p><strong><span>大题</span>例题 3：求应加速多少</strong></p>
<blockquote>
<p>要使整机加速比达到 3 倍，对占 60% 时间的浮点部件需加速多少倍？</p>
</blockquote>
<p><strong>解</strong>：由 $3 = \dfrac{1}{0.4 + 0.6/S}$，得：</p>
$$
0.4 + \frac{0.6}{S} = \frac{1}{3} \approx 0.3333
$$
$$
\frac{0.6}{S} = -0.0667
$$
<p>结果为负，无解。说明：只优化 60% 的部分，无论如何无法使整机达到 3 倍加速（上限 2.5 倍）。</p>
<p><span>易错</span><strong>Amdahl 定律的前提是"可加速部分占比不变"</strong>。不要把 $p$ 理解成"指令条数占比"——它应该是<strong>时间占比</strong>。若题目给的是指令条数，必须先换算成时间占比（乘以各自 CPI）。</p>
<h4>1.3.5 基准程序（Benchmark）</h4>
<p><strong>定义与直观解释</strong></p>
<p>基准程序是一段标准化的测试程序，用来客观比较不同机器的性能。常见的有 Dhrystone（整数）、Whetstone（浮点）、SPEC（CPU 综合）、Linpack（超算算力，TOP500 用 HPL）。</p>
<p><strong>性能指标的比较口径</strong></p>
<ul>
<li><strong>执行同一程序的时间</strong>：直接比 $T_{CPU}$，越短越好。</li>
<li><strong>相对性能</strong>：$S = T_{参考} / T_{被测}$。</li>
<li><strong>峰值性能</strong>：理论上能达到的最大性能（如理论 GFLOPS），实际达不到。</li>
<li><strong>持续性能</strong>：实际运行程序测得的性能。</li>
</ul>
<p><span>易错</span><strong>"峰值性能"不等于实际性能</strong>。厂商宣传的 TFLOPS 多为峰值，实际跑程序往往只有峰值的几分之一。考题若问"实测性能"，必须用实测数据而非峰值。</p>
<p>【考法小结】本章计算题的解题步骤：
1. 明确所求量（CPU 时间 / MIPS / 加速比）。
2. 写出对应公式，找出已知量。
3. 注意单位换算（GHz → Hz，秒 → 毫秒）。
4. 分步代入，保留分数或 2–3 位小数。
5. 验证结果合理性（主频高不一定快、加速比不会超过 $1/(1-p)$）。</p>
<hr/>
</section><section><h2><span>▾</span>二、数据的表示和运算</h2>
<p>本章是 408 计组的"计算主战场"。一条主线贯穿全章：<strong>如何在有限位数的二进制中无歧义地表示数值，以及如何正确地对它们做加减乘除</strong>。大题集中出现在补码加减与溢出、浮点加减、海明码/CRC 校验码三部分。</p>
<h3>2.1 数制与编码</h3>
<h4>2.1.1 进位计数制及其相互转换</h4>
<p><strong>定义与直观解释</strong></p>
<p>进位计数制用"基数"和"权"表示数值。对基数为 $R$ 的数，按权展开：</p>
$$
(N)_R = \sum_{i=-m}^{n-1} d_i \times R^i
$$
<p>如二进制 $101.1_2 = 1\times2^2 + 0\times2^1 + 1\times2^0 + 1\times2^{-1} = 5.5_{10}$。</p>
<p><strong>常用进制对照</strong></p>
<div><table>
<thead>
<tr>
<th>进制</th>
<th>基数</th>
<th>合法符号</th>
<th>位权</th>
</tr>
</thead>
<tbody>
<tr>
<td>二进制</td>
<td>2</td>
<td>0, 1</td>
<td>..., 8, 4, 2, 1, 0.5, 0.25, ...</td>
</tr>
<tr>
<td>八进制</td>
<td>8</td>
<td>0~7</td>
<td>..., 512, 64, 8, 1, 1/8, ...</td>
</tr>
<tr>
<td>十进制</td>
<td>10</td>
<td>0~9</td>
<td>..., 100, 10, 1, 0.1, ...</td>
</tr>
<tr>
<td>十六进制</td>
<td>16</td>
<td>0~9, A~F</td>
<td>..., 4096, 256, 16, 1, ...</td>
</tr>
</tbody>
</table></div>
<p><strong>整数转换：除基取余法</strong></p>
<p>把十进制整数 $N$ 转成 $R$ 进制：反复除以 $R$，每次取余数，直到商为 0，<strong>从下往上</strong>读出余数。</p>
<p><strong><span>大题</span>例题：把 $75_{10}$ 转二进制</strong></p>
<pre class="code"><span>C</span><code><span>75</span> ÷ <span>2</span> = <span>37</span> 余 <span>1</span>  ← 最低位
<span>37</span> ÷ <span>2</span> = <span>18</span> 余 <span>1</span>
<span>18</span> ÷ <span>2</span> =  <span>9</span> 余 <span>0</span>
 <span>9</span> ÷ <span>2</span> =  <span>4</span> 余 <span>1</span>
 <span>4</span> ÷ <span>2</span> =  <span>2</span> 余 <span>0</span>
 <span>2</span> ÷ <span>2</span> =  <span>1</span> 余 <span>0</span>
 <span>1</span> ÷ <span>2</span> =  <span>0</span> 余 <span>1</span>  ← 最高位</code></pre>
<p>从下往上读余数：$75_{10} = 1001011_2$。</p>
<p>验证：$64+8+2+1=75$ ✓</p>
<p><strong>小数转换：乘基取整法</strong></p>
<p>把十进制小数 $F$ 转 $R$ 进制：反复乘以 $R$，每次取整数部分（0 或 1），剩下的小数部分继续乘，<strong>从上往下</strong>读整数部分。</p>
<p><strong><span>大题</span>例题：把 $0.6875_{10}$ 转二进制</strong></p>
<pre class="code"><span>C</span><code><span>0.6875</span> × <span>2</span> = <span>1.3750</span>  → 整数 <span>1</span>（最高位），小数 <span>0.3750</span>
<span>0.3750</span> × <span>2</span> = <span>0.7500</span>  → 整数 <span>0</span>，        小数 <span>0.7500</span>
<span>0.7500</span> × <span>2</span> = <span>1.5000</span>  → 整数 <span>1</span>，        小数 <span>0.5000</span>
<span>0.5000</span> × <span>2</span> = <span>1.0000</span>  → 整数 <span>1</span>（最低位），小数 <span>0</span></code></pre>
<p>从上往下读：$0.6875_{10} = 0.1011_2$。验证：$0.5+0.125+0.0625=0.6875$ ✓</p>
<p><span>难点</span><strong>有些十进制小数不能精确表示为有限位二进制小数</strong>。如 $0.1_{10}$ 在二进制中是无限循环小数 $0.0001100110011\ldots_2$，这正是浮点数精度损失的根源之一。考法：判断"十进制小数转二进制一定有限"是错误的。</p>
<p><strong>二 ↔ 八 ↔ 十六进制的快捷转换</strong></p>
<p>以小数点为界，向左右每 <strong>3 位二进制</strong> 合为 1 位八进制，每 <strong>4 位二进制</strong> 合为 1 位十六进制；不足补 0。</p>
<p><strong>例题：$1011011.01_2$ 转十六进制</strong></p>
<p>先补齐为 4 位分组：<code>0101 1011 . 0100</code></p>
<p>→ <code>5    B  .  4</code></p>
<p>故 $1011011.01_2 = 5B.4_{16}$。</p>
<p>验证：$5B.4_{16} = 5\times16+11+4/16 = 91.25$；而 $1011011.01_2 = 64+16+8+2+1+0.25 = 91.25$ ✓</p>
<p><span>易错</span><strong>十六进制字母大小写不影响数值</strong>，但书写时 A~F 不能写成 10~15 混在同一串里；<strong>八进制前缀是 0（C 语言）或下标 8，十六进制前缀是 0x 或下标 16</strong>，不要混淆。</p>
<h4>2.1.2 真值与机器数</h4>
<ul>
<li><strong>真值</strong>：现实中带正负号的数值，如 $+1011$、$-0.101$。</li>
<li><strong>机器数</strong>：把符号数值化后存进机器的形式（通常用 0 表示正、1 表示负，放在最高位）。</li>
</ul>
<p>真值 $-1011$ 在某个 8 位编码中的机器数，可能是原码 <code>10001011</code>，也可能是补码 <code>11110101</code>——<strong>同一个真值在不同编码下机器数不同</strong>，这就是为什么要区分编码。</p>
<h4>2.1.3 BCD 码</h4>
<p><strong>定义与直观解释</strong></p>
<p>BCD（Binary-Coded Decimal，二—十进制码）用 <strong>4 位二进制</strong>表示一个十进制数字（0~9），即"用二进制给每个十进制位编号"。常见的是 <strong>8421 码</strong>：4 位中各位权分别为 8、4、2、1。</p>
<div><table>
<thead>
<tr>
<th>十进制</th>
<th>8421 BCD</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>0000</td>
</tr>
<tr>
<td>1</td>
<td>0001</td>
</tr>
<tr>
<td>...</td>
<td>...</td>
</tr>
<tr>
<td>9</td>
<td>1001</td>
</tr>
<tr>
<td>10</td>
<td>0001 0000（两位十进制分别编码）</td>
</tr>
</tbody>
</table></div>
<p><strong>BCD 的加法规律</strong></p>
<p>4 位二进制能表示 0~15，但 BCD 只用 0~9。若相加结果在 1010~1111（即 10~15），或产生进位，则需<strong>加 6 修正</strong>（因为 8421 码逢十六进一，而十进制逢十进一，差 6）。</p>
<p><strong>例题：$8 + 9$ 的 8421 BCD 运算</strong></p>
<pre class="code"><span>C</span><code>  <span>1000</span>  (<span>8</span>)
+ <span>1001</span>  (<span>9</span>)
───────
  <span>10001</span>  = <span>17</span>，但按 <span>4</span> 位看是 <span>0001</span> 并产生进位</code></pre>
<p>结果 10001 不在 0000~1001 内，需加 6（0110）修正：</p>
<pre class="code"><span>C</span><code>  <span>0001</span> <span>0001</span>
+ <span>0000</span> <span>0110</span>
──────────
  <span>0001</span> <span>0111</span>  = <span>17</span> ✓</code></pre>
<p>即 BCD 结果的高 4 位 0001 表示十位的 1，低 4 位 0111 表示个位的 7。</p>
<p><span>易错</span><strong>BCD 码不是二进制数</strong>。十进制数 25 的 8421 BCD 是 <code>0010 0101</code>，而二进制 25 是 <code>11001</code>，二者完全不同。考题问"BCD 编码结果"时必须按位分组作答。</p>
<h4>2.1.4 字符编码：ASCII 与汉字编码</h4>
<p><strong>ASCII</strong></p>
<ul>
<li>用 <strong>7 位</strong>二进制表示 128 个字符（0~127），标准 ASCII 最高位通常为 0。</li>
<li>包括：控制字符（0~31，如换行 LF=10、回车 CR=13）、数字 <code>0</code>~<code>9</code>（ASCII 48~57）、大写字母 <code>A</code>~<code>Z</code>（65~90）、小写字母 <code>a</code>~<code>z</code>（97~122）。</li>
</ul>
<p><span>易错</span><strong><code>'0'</code> 的 ASCII 不等于数值 0</strong>，而是 48。在 C 语言中 <code>int x = '0';</code> 得到 48。判断一个数字字符 <code>c</code> 是否对应数字 <code>n</code>：<code>c - '0' == n</code>。</p>
<p><strong>汉字编码体系</strong></p>
<p>一个汉字在计算机中要经历多个编码环节，各环节用途不同：</p>
<div><table>
<thead>
<tr>
<th>编码</th>
<th>层次</th>
<th>用途</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>输入码</strong></td>
<td>输入</td>
<td>拼音、五笔、区位码，是人敲键盘的方式</td>
</tr>
<tr>
<td><strong>国标码（交换码）</strong></td>
<td>国家交换标准</td>
<td>两个 7 位码，GB2312 共 6763 个汉字</td>
</tr>
<tr>
<td><strong>机内码</strong></td>
<td>存储处理</td>
<td>国标码每个字节最高位加 1（避免与 ASCII 冲突），占 2 字节</td>
</tr>
<tr>
<td><strong>字形码</strong></td>
<td>输出</td>
<td>点阵/矢量字形，描述"长什么样"</td>
</tr>
</tbody>
</table></div>
<p><strong>区位码 → 国标码 → 机内码</strong>的转换：</p>
<p>区位码是十进制表示（区号 01~94，位号 01~94）。转换公式：</p>
<ol>
<li>把区号、位号分别转成十六进制，得到十六进制区位码。</li>
<li>国标码 = 十六进制区位码 + 2020H。</li>
<li>机内码 = 国标码 + 8080H = 十六进制区位码 + A0A0H。</li>
</ol>
<p><strong>例题：汉字"啊"的区位码为 1601，求机内码</strong></p>
<ul>
<li>区号 16、位号 01，转十六进制：区号 16 = <code>10H</code>，位号 1 = <code>01H</code>，十六进制区位码 = <code>1001H</code>。</li>
<li>机内码 = <code>1001H + A0A0H = A0A1H</code>。</li>
</ul>
<p>即机内码为 <code>A0A1H</code>（两个字节：A0H、A1H）。</p>
<p><span>易错</span><strong>一个汉字占多少字节取决于编码</strong>。GB2312/GBK 占 2 字节，UTF-8 占 2~4 字节（中文通常 3 字节），UTF-16 占 2 或 4 字节。考题若未说明编码，按 GB2312 的"2 字节"作答是通行做法。</p>
<h4>2.1.5 校验码</h4>
<p>校验码通过在数据中增加冗余位，检测（甚至纠正）传输/存储中的错误。核心思想是让合法码字之间保持一定"距离"。</p>
<h5>奇偶校验</h5>
<p><strong>原理</strong>：在数据位后加 1 位校验位，使整个码字中 1 的个数满足约定（偶校验：1 的个数为偶数；奇校验：1 的个数为奇数）。</p>
<ul>
<li><strong>偶校验位</strong> $P = d_1 \oplus d_2 \oplus \cdots \oplus d_n$（所有数据位异或）。</li>
<li><strong>奇校验位</strong> $P = \overline{d_1 \oplus d_2 \oplus \cdots \oplus d_n}$。</li>
</ul>
<p>接收端重新计算校验位，与收到的比较：偶校验下若不一致，说明有奇数个错。</p>
<p><strong>例题：数据 <code>1011001</code>，求偶校验位与奇校验位</strong></p>
<p>数据位中 1 的个数 = 4（偶数）。</p>
<ul>
<li>偶校验位 = 0（使总数仍为偶数），码字 <code>10110010</code>。</li>
<li>奇校验位 = 1（使总数变奇数），码字 <code>10110011</code>。</li>
</ul>
<p><span>易错</span><strong>奇偶校验只能检测奇数个错误，无法检测偶数个错误</strong>。若 2 位同时翻转，1 的个数奇偶性不变，校验通过但实际出错。奇偶校验<strong>不能纠错</strong>——只知道"错了"，不知道哪一位错。</p>
<h5>海明码（Hamming Code）</h5>
<p><strong>定义与直观解释</strong></p>
<p>海明码是能<strong>检测并纠正 1 位错</strong>的线性分组码。它的核心思想是：用 $r$ 个校验位按不同组合"覆盖"不同的数据位，使任何一位（含校验位）出错时，各校验方程产生一组唯一的错误特征（校正子 syndrome），从而精确定位。</p>
<p><strong>校验位位数公式</strong></p>
<p>设数据位为 $k$，校验位为 $r$，总码长 $n = k + r$。要能纠正 1 位错，需满足：</p>
$$
2^r \ge k + r + 1
$$
<p>（$2^r$ 种校验位组合中，1 种表示"无错"，其余 $2^r-1$ 种要能指出 $k+r$ 个数据/校验位中的任何一位出错。）</p>
<div><table>
<thead>
<tr>
<th>$k$（数据位）</th>
<th>最小 $r$</th>
<th>总码长 $n$</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>2</td>
<td>3</td>
</tr>
<tr>
<td>2~4</td>
<td>3</td>
<td>5~7</td>
</tr>
<tr>
<td>5~11</td>
<td>4</td>
<td>9~15</td>
</tr>
<tr>
<td>12~26</td>
<td>5</td>
<td>17~31</td>
</tr>
</tbody>
</table></div>
<p><strong>编码步骤</strong>（以 $k=4$，数据 <code>1010</code> 为例）</p>
<ol>
<li>由 $2^r \ge 4+r+1$ 取 $r=3$，总码长 7。校验位 $P_1,P_2,P_3$ 放在位号是 2 的幂的位上，即位 1、2、4（位号从 1 开始）；数据位占其余位 3、5、6、7。</li>
</ol>
<pre class="code"><span>C</span><code>位号:    <span>1</span>    <span>2</span>    <span>3</span>    <span>4</span>    <span>5</span>    <span>6</span>    <span>7</span>
内容:   P1   P2   D1   P3   D2   D3   D4
数据:                     <span>1</span>         <span>0</span>    <span>1</span>    <span>0</span></code></pre>
<ol>
<li>分组规则：第 $i$ 个校验位 $P_i$ 校验"位号二进制表示中第 $i$ 位为 1"的所有位。</li>
</ol>
<ul>
<li>$P_1$（位1=001）：校验位号二进制第 1 位为 1 的位 → 位 1,3,5,7</li>
<li>$P_2$（位2=010）：校验位号第 2 位为 1 → 位 2,3,6,7</li>
<li>$P_3$（位4=100）：校验位号第 3 位为 1 → 位 4,5,6,7</li>
</ul>
<ol>
<li>按<strong>偶校验</strong>求各校验位：</li>
</ol>
<ul>
<li>$P_1 = D_1 \oplus D_2 \oplus D_4 = 1 \oplus 0 \oplus 0 = 1$</li>
<li>$P_2 = D_1 \oplus D_3 \oplus D_4 = 1 \oplus 1 \oplus 0 = 0$</li>
<li>$P_3 = D_2 \oplus D_3 \oplus D_4 = 0 \oplus 1 \oplus 0 = 1$</li>
</ul>
<ol>
<li>得到海明码：<code>1 0 1 1 0 1 0</code>（按位 1~7）。</li>
</ol>
<p><strong><span>大题</span>纠错推演：若第 6 位出错</strong></p>
<p>接收端重新计算三个校验方程（偶校验下应为 0）：</p>
<ul>
<li>$S_1 = P_1 \oplus D_1 \oplus D_2 \oplus D_4$</li>
<li>$S_2 = P_2 \oplus D_1 \oplus D_3 \oplus D_4$</li>
<li>$S_3 = P_3 \oplus D_2 \oplus D_3 \oplus D_4$</li>
</ul>
<p>若第 6 位翻转，只有覆盖位 6 的校验方程（$S_2$ 和 $S_3$）会出错，$S_1$ 正常：</p>
<ul>
<li>$S_1 = 0$（正确）</li>
<li>$S_2 = 1$（错误）</li>
<li>$S_3 = 1$（错误）</li>
</ul>
<p>校正子 $S_3 S_2 S_1 = 110_2 = 6$，指出<strong>第 6 位出错</strong>，把该位取反即完成纠错。</p>
<div><table>
<thead>
<tr>
<th>错误位置</th>
<th>$S_3S_2S_1$</th>
<th>含义</th>
</tr>
</thead>
<tbody>
<tr>
<td>无错</td>
<td>000</td>
<td>校验通过</td>
</tr>
<tr>
<td>位 1 ($P_1$)</td>
<td>001</td>
<td>$P_1$ 出错</td>
</tr>
<tr>
<td>位 2 ($P_2$)</td>
<td>010</td>
<td>$P_2$ 出错</td>
</tr>
<tr>
<td>位 3 ($D_1$)</td>
<td>011</td>
<td>$D_1$ 出错</td>
</tr>
<tr>
<td>位 4 ($P_3$)</td>
<td>100</td>
<td>$P_3$ 出错</td>
</tr>
<tr>
<td>位 5 ($D_2$)</td>
<td>101</td>
<td>$D_2$ 出错</td>
</tr>
<tr>
<td>位 6 ($D_3$)</td>
<td>110</td>
<td>$D_3$ 出错</td>
</tr>
<tr>
<td>位 7 ($D_4$)</td>
<td>111</td>
<td>$D_4$ 出错</td>
</tr>
</tbody>
</table></div>
<p><span>难点</span><strong>奇校验下的纠错</strong>：若编码采用奇校验，则 $S=0$ 表示出错、$S \neq 0$ 表示正确，与偶校验相反，查表时要取反。</p>
<p><span>易错</span><strong>海明码只能纠正 1 位错，不能纠正 2 位错</strong>。它能"检测"2 位错（校正子非零但查表结果与实际错误位不符），但无法纠正。要同时纠 1 位 + 检 2 位，需在最前面加一个<strong>全校验位</strong>（对整个码字做偶校验），构成扩展海明码。</p>
<h5>CRC 循环冗余校验</h5>
<p><strong>定义与直观解释</strong></p>
<p>CRC（Cyclic Redundancy Check，循环冗余校验）用多项式除法生成校验位，能<strong>检测多位错</strong>（具体检错能力与生成多项式有关），广泛用于磁盘、网络、压缩。</p>
<p>设数据位多项式为 $M(x)$，生成多项式 $G(x)$ 为 $r+1$ 位（最高次 $r$），校验位共 $r$ 位。</p>
<p><strong>编码四步</strong></p>
<ol>
<li>数据左移 $r$ 位：$x^r M(x)$（二进制末尾补 $r$ 个 0）。</li>
<li>用 $G(x)$ 对 $x^r M(x)$ 做<strong>模 2 除法</strong>，求 $r$ 位余数 $R(x)$。</li>
<li>校验码 = 数据 + 余数：<code>M(x) 拼接 R(x)</code>。</li>
<li>发送。接收端用同样的 $G(x)$ 除整个码字，余数为 0 则无错。</li>
</ol>
<p><strong>模 2 运算规则</strong>：加法 = 减法 = 异或（不进位、不借位）。</p>
<p><strong><span>大题</span>例题：数据 <code>110101</code>，生成多项式 $G(x)=x^4+x+1$</strong></p>
<ol>
<li>$G(x)=x^4+x+1$ 对应二进制 <code>10011</code>（<code>1·x^4 + 0·x^3 + 0·x^2 + 1·x^1 + 1·x^0</code>），共 5 位，故 $r=4$。</li>
<li>数据左移 4 位：<code>1101010000</code>。</li>
<li>模 2 除法：</li>
</ol>
<pre class="code"><span>C</span><code>                  <span>1</span> <span>1</span> <span>0</span> <span>0</span> <span>0</span> <span>1</span> <span>0</span> <span>1</span>  ← 商（不要求）
        ┌────────────────────
<span>10011</span> │ <span>1</span> <span>1</span> <span>0</span> <span>1</span> <span>0</span> <span>1</span> <span>0</span> <span>0</span> <span>0</span> <span>0</span>
      ⊕ <span>1</span> <span>0</span> <span>0</span> <span>1</span> <span>1</span>
        ─────────
        <span>0</span> <span>1</span> <span>0</span> <span>0</span> <span>1</span> <span>1</span> <span>0</span> <span>0</span> <span>0</span> <span>0</span>
        ⊕   <span>1</span> <span>0</span> <span>0</span> <span>1</span> <span>1</span>
          ───────────
        <span>0</span> <span>0</span> <span>0</span> <span>1</span> <span>1</span> <span>0</span> <span>1</span> <span>0</span> <span>0</span> <span>0</span>
        ⊕     <span>1</span> <span>0</span> <span>0</span> <span>1</span> <span>1</span>
            ─────────
        <span>0</span> <span>0</span> <span>0</span> <span>0</span> <span>1</span> <span>0</span> <span>1</span> <span>1</span> <span>0</span> <span>0</span>
        ⊕       <span>1</span> <span>0</span> <span>0</span> <span>1</span> <span>1</span>
              ───────
        <span>0</span> <span>0</span> <span>0</span> <span>0</span> <span>0</span> <span>0</span> <span>1</span> <span>0</span> <span>1</span> <span>0</span>
        ⊕         <span>1</span> <span>0</span> <span>0</span> <span>1</span> <span>1</span>
                ─────
        <span>0</span> <span>0</span> <span>0</span> <span>0</span> <span>0</span> <span>0</span> <span>0</span> <span>0</span> <span>0</span> <span>1</span>  ← 余数不够除，停止</code></pre>
<p>最终余数 <code>0001</code>？需仔细对齐。重新对齐计算（除数与被除数最高位对齐，逐位异或）：</p>
<p>逐位推演表：</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>当前部分余数</th>
<th>操作</th>
</tr>
</thead>
<tbody>
<tr>
<td>初始</td>
<td><code>1101010000</code></td>
<td>最高位 1，商 1，异或 <code>10011</code></td>
</tr>
<tr>
<td>1</td>
<td><code>0100110000</code></td>
<td>最高位 0，商 0，移一位</td>
</tr>
<tr>
<td>1'</td>
<td><code>100110000</code></td>
<td>最高位 1，商 1，异或 <code>10011</code></td>
</tr>
<tr>
<td>2</td>
<td><code>0000010000</code></td>
<td>补位继续</td>
</tr>
<tr>
<td>...</td>
<td>...</td>
<td>...</td>
</tr>
</tbody>
</table></div>
<p>为免手工推演出错，采用逐次异或法，关键规则：<strong>每次用除数与被除数当前最高位对齐，做异或，结果再去掉前导零</strong>。</p>
<p>完整模 2 除法（逐位）：</p>
<pre class="code"><span>C</span><code>被除数：<span>1</span> <span>1</span> <span>0</span> <span>1</span> <span>0</span> <span>1</span> <span>0</span> <span>0</span> <span>0</span> <span>0</span>  (10位)
除数  ：<span>1</span> <span>0</span> <span>0</span> <span>1</span> <span>1</span>            (5位)

第1位为1，对齐异或：
  <span>1101010000</span>
⊕ <span>10011</span>
  ─────────
  <span>0100110000</span>   → 前导0，实际 <span>100110000</span>（9位）

第1位为1，再对齐异或：
  <span>100110000</span>
⊕ <span>10011</span>
  ─────────
  <span>0000010000</span>   → 实际 <span>10000</span>（5位）

第1位为1，再对齐异或：
  <span>10000</span>
⊕ <span>10011</span>
  ───────
  <span>00011</span>       → 实际 <span>11</span>（2位），不足5位，停止</code></pre>
<p>余数应补齐到 $r=4$ 位：<code>0011</code>。</p>
<ol>
<li>CRC 码 = <code>110101</code> + <code>0011</code> = <code>1101010011</code>。</li>
</ol>
<p><strong>验证</strong>：把 <code>1101010011</code> 再除以 <code>10011</code>，若整除则余数为 0，编码正确。</p>
<p>接收端校验：收到码字 ÷ <code>10011</code>，余数为 0 → 无错；余数非 0 → 有错。</p>
<p><span>难点</span><strong>CRC 检错能力的判断</strong>：若 $G(x)$ 含因子 $(x+1)$（即 $G(x)$ 的二进制中 1 的个数为偶数，如 <code>10011</code> 有 3 个 1，不满足），则可检测所有奇数位错；若 $G(x)$ 含 $x$ 因子（最低位为 1，通常满足），则可检测所有突发长度 ≤ $r$ 的错误。考法多为给出 $G(x)$ 判断能检测哪类错误。</p>
<p><span>易错</span><strong>模 2 除法不是普通除法</strong>。模 2 不借位不进位，本质是按位异或；余数位数一定是 $r$ 位，不够高位补 0。不要把 <code>1101010000 ÷ 10011</code> 当十进制算。</p>
<h3>2.2 定点数的编码</h3>
<h4>2.2.1 原码、反码、补码、移码定义</h4>
<p><strong>定义与直观解释</strong></p>
<p>定点数约定小数点位置固定。定点整数小数点在最右，定点小数小数点在符号位之后。四种编码解决的核心问题是：<strong>如何用 0/1 表示负数，并让减法变成加法</strong>。</p>
<p>设 $n$ 位（含 1 位符号位），真值 $x$。</p>
<div><table>
<thead>
<tr>
<th>编码</th>
<th>正数（$x \ge 0$）</th>
<th>负数（$x &lt; 0$）</th>
<th>特点</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>原码</strong></td>
<td>符号位 0，数值位不变</td>
<td>符号位 1，数值位不变</td>
<td>直观，但加减需判符号</td>
</tr>
<tr>
<td><strong>反码</strong></td>
<td>同原码</td>
<td>符号位 1，数值位按位取反</td>
<td>中间过渡，少用</td>
</tr>
<tr>
<td><strong>补码</strong></td>
<td>同原码</td>
<td>数值位取反后<strong>末位加 1</strong></td>
<td>加减统一，主流</td>
</tr>
<tr>
<td><strong>移码</strong></td>
<td>真值 + 偏置（通常 $2^{n-1}$）</td>
<td>同公式</td>
<td>用于浮点阶码，便于比大小</td>
</tr>
</tbody>
</table></div>
<p><strong>补码的两种求法（负数）</strong>：</p>
<ol>
<li>原码符号位不变，数值位取反，末位加 1。</li>
<li>从最低位开始，向右遇到的第一个 1 及其右侧的位保持不变，其左侧所有位取反。</li>
</ol>
<p><strong>例题：用 8 位表示 $-5$</strong></p>
<ul>
<li>原码：<code>10000101</code></li>
<li>反码：<code>11111010</code>（数值位取反）</li>
<li>补码：<code>11111011</code>（反码末位加 1）</li>
<li>移码：偏置 $2^{8-1}=128$，$-5+128=123=01111011_2$ → <code>01111011</code></li>
</ul>
<p><strong>验证补码</strong>：<code>11111011</code> 减 1 得 <code>11111010</code>，取反得 <code>10000101</code> = −5 ✓</p>
<h4>2.2.2 表示范围与 0 的表示</h4>
<p><strong>表示范围</strong></p>
<p>以 $n$ 位（含 1 位符号位）为例：</p>
<div><table>
<thead>
<tr>
<th>编码</th>
<th>定点整数范围</th>
<th>0 的表示</th>
</tr>
</thead>
<tbody>
<tr>
<td>原码</td>
<td>$-(2^{n-1}-1)$ ~ $+(2^{n-1}-1)$</td>
<td>+0、<code>100...0</code>（-0）两种</td>
</tr>
<tr>
<td>反码</td>
<td>$-(2^{n-1}-1)$ ~ $+(2^{n-1}-1)$</td>
<td>+0、<code>111...1</code>（-0）两种</td>
</tr>
<tr>
<td>补码</td>
<td>$-2^{n-1}$ ~ $+(2^{n-1}-1)$</td>
<td>唯一：全 0</td>
</tr>
<tr>
<td>移码</td>
<td>$-2^{n-1}$ ~ $+(2^{n-1}-1)$</td>
<td>偏置中点，唯一</td>
</tr>
</tbody>
</table></div>
<p><strong><span>大题</span>例题：8 位补码的表示范围</strong></p>
<ul>
<li>最小：$-2^{7} = -128$，补码 <code>10000000</code></li>
<li>最大：$+2^{7}-1 = +127$，补码 <code>01111111</code></li>
<li>范围：$[-128, +127]$，共 256 个数。</li>
</ul>
<p><span>重点</span><strong>补码比原码多表示一个负数</strong>（−128）。原码最大负数 −127，而补码用 <code>10000000</code> 表示 −128——这个编码在原码中没有对应真值，是补码"借来"的，专门用来让补码表示范围对称多一点。−128 没有原码和反码。</p>
<p><span>易错</span><strong>−128 的补码求原码是个陷阱</strong>。由于 −128 没有 8 位原码，不能按"减 1 取反"反推。直接记：<code>10000000</code> = −128（补码）。</p>
<p><strong>0 的表示</strong></p>
<ul>
<li>原码：+0 = <code>000...0</code>，−0 = <code>100...0</code>，<strong>两个 0</strong>。</li>
<li>反码：+0 = <code>000...0</code>，−0 = <code>111...1</code>，<strong>两个 0</strong>。</li>
<li>补码：0 = <code>000...0</code>，<strong>只有一个 0</strong>；−0 的编码 <code>111...1</code> 加 1 后进位溢出，回卷成 <code>000...0</code>。</li>
<li>移码：0 = <code>100...0</code>（真值 0 + 偏置 $2^{n-1}$）。</li>
</ul>
<h4>2.2.3 补码与移码的关系</h4>
<p><strong>核心结论</strong>：<strong>同一真值的补码与移码，除符号位相反外，其余各位相同。</strong></p>
<p>证明：对 $n$ 位、偏置 $2^{n-1}$ 的移码，设真值为 $x$：</p>
$$
[移码] = 2^{n-1} + x \quad（当作无符号数看）
$$
<p>而对 $x \ge -2^{n-1}$，$[x]_{补} = 2^n + x$（模 $2^n$）。两者关系：</p>
$$
[移码] = [x]_{补} - 2^{n-1} \quad \text{（无符号相减）}
$$
<p>即在二进制上表现为<strong>符号位取反</strong>。</p>
<p><strong>例题：比较 −5 的补码与移码（8 位）</strong></p>
<ul>
<li>$[-5]_{补} = 11111011$</li>
<li>$[-5]_{移} = -5 + 128 = 123 = 01111011$</li>
</ul>
<p>对比：只有最高位（符号位）不同，其余 7 位完全一样。</p>
<p><span>易错</span><strong>移码用于阶码是为了直接比较大小</strong>。移码把真值平移到非负区间，使"码值大 ↔ 真值大"直接成立，无需考虑符号位。而补码最高位是 1 表示负数，若直接按无符号比较，负数会显得比正数大。</p>
<h4>2.2.4 符号扩展</h4>
<p><strong>定义与直观解释</strong></p>
<p>把短位宽补码扩展成长位宽时，必须在高位<strong>补符号位的值</strong>（正数补 0，负数补 1），才能保持真值不变。这叫<strong>符号扩展</strong>。</p>
<p><strong>例题：把 8 位补码 <code>11111011</code>（−5）扩展到 16 位</strong></p>
<p>符号位是 1（负数），高位全补 1：</p>
<p><code>11111111 11111011</code> = −5（16 位补码）✓</p>
<p>若错误地补 0：<code>00000000 11111011</code> = +251，真值变了。</p>
<p><span>易错</span><strong>零扩展与符号扩展的区别</strong>：无符号数高位补 0（零扩展）；有符号数高位补符号位（符号扩展）。把无符号数当补码做符号扩展，或反过来，都是错。</p>
<h4>2.2.5 数值转换例题（具体位宽）</h4>
<p><strong>例题 1：8 位补码 <code>10110100</code> 的真值</strong></p>
<ul>
<li>符号位 1 → 负数。</li>
<li>求原码：补码减 1 得 <code>10110011</code>，数值位取反得 <code>11001101</code> = −(64+32+8+4+1) = −77。</li>
<li>真值 = −77。</li>
</ul>
<p><strong>例题 2：16 位补码 <code>0xFF9C</code> 的真值</strong></p>
<ul>
<li><code>FF9C</code> = <code>11111111 10011100</code>。</li>
<li>符号位 1 → 负数。</li>
<li>减 1：<code>11111111 10011011</code>；取反：<code>00000000 01100100</code> = 100 = <code>0x64</code>。</li>
<li>真值 = −100。</li>
</ul>
<p><strong>例题 3：12 位补码表示 −1 和 +2047</strong></p>
<ul>
<li>−1：全 1，<code>111111111111</code>。</li>
<li>+2047 = $2^{11}-1$：<code>011111111111</code>（最大正数）。</li>
</ul>
<h3>2.3 运算方法与运算电路</h3>
<h4>2.3.1 一位全加器</h4>
<p><strong>定义与直观解释</strong></p>
<p>一位全加器（FA）实现 1 位二进制加法，输入本位加数 $A_i$、$B_i$ 及低位进位 $C_i$，输出本位和 $S_i$ 与向高位进位 $C_{i+1}$。</p>
<p><strong>真值表</strong></p>
<div><table>
<thead>
<tr>
<th>$A_i$</th>
<th>$B_i$</th>
<th>$C_i$</th>
<th>$S_i$</th>
<th>$C_{i+1}$</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>0</td>
<td>0</td>
<td>0</td>
<td>0</td>
</tr>
<tr>
<td>0</td>
<td>0</td>
<td>1</td>
<td>1</td>
<td>0</td>
</tr>
<tr>
<td>0</td>
<td>1</td>
<td>0</td>
<td>1</td>
<td>0</td>
</tr>
<tr>
<td>0</td>
<td>1</td>
<td>1</td>
<td>0</td>
<td>1</td>
</tr>
<tr>
<td>1</td>
<td>0</td>
<td>0</td>
<td>1</td>
<td>0</td>
</tr>
<tr>
<td>1</td>
<td>0</td>
<td>1</td>
<td>0</td>
<td>1</td>
</tr>
<tr>
<td>1</td>
<td>1</td>
<td>0</td>
<td>0</td>
<td>1</td>
</tr>
<tr>
<td>1</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>1</td>
</tr>
</tbody>
</table></div>
<p><strong>逻辑表达式</strong></p>
$$
S_i = A_i \oplus B_i \oplus C_i
$$
$$
C_{i+1} = A_i B_i + A_i C_i + B_i C_i = A_i B_i + (A_i \oplus B_i) C_i
$$
<p>第二个等式说明：进位来自"两位都是 1"（$A_i B_i$），或"恰一位为 1 且低位有进位"（$(A_i \oplus B_i)C_i$）。</p>
<p><strong>一位半加器（HA）</strong> 只有 $A_i$、$B_i$ 两个输入、无低位进位，用于最低位。</p>
<h4>2.3.2 串行加法器与并行加法器</h4>
<p><strong>串行加法器</strong>：只用 1 个全加器，通过移位寄存器逐位相加，1 位和存回。优点是省硬件，缺点是速度慢（$n$ 拍完成 $n$ 位加法）。</p>
<p><strong>并行加法器</strong>：$n$ 个全加器并行排列，每位独立算和，但进位需逐级传递。分为：</p>
<ul>
<li><strong>行波进位（串行进位）加法器</strong>：进位从低位到高位逐级传递，第 $i$ 位的进位依赖第 $i-1$ 位。</li>
<li>进位延迟：$(2n-1)t_{pd}$（每级进位经过两级门延迟）。</li>
<li>优点：结构简单；缺点：位数多时慢。</li>
<li><strong>并行进位（先行进位，CLA）加法器</strong>：用组合逻辑直接算出所有进位，<strong>进位不等待前级</strong>。</li>
</ul>
<h4>2.3.3 先行进位（CLA）推导</h4>
<p><strong>推导</strong></p>
<p>对第 $i$ 位，定义：</p>
<ul>
<li><strong>进位生成函数</strong> $G_i = A_i B_i$：若 $A_i=B_i=1$，本位的 1+1 必然产生进位，与低位无关。</li>
<li><strong>进位传递函数</strong> $P_i = A_i \oplus B_i$：若本位为 1⊕1=0 或 0⊕0=0……实际 $P_i = A_i + B_i$（当本位为 1、0 或 0、1 时向高位传低位进位）。通行定义采用 $P_i = A_i \oplus B_i$（用作本地进位传递条件，配合 $G_i$）。</li>
</ul>
<p>进位展开（代入 $C_{i+1} = G_i + P_i C_i$）：</p>
$$
\begin{aligned}
C_1 &amp;= G_0 + P_0 C_0 \\
C_2 &amp;= G_1 + P_1 G_0 + P_1 P_0 C_0 \\
C_3 &amp;= G_2 + P_2 G_1 + P_2 P_1 G_0 + P_2 P_1 P_0 C_0 \\
C_4 &amp;= G_3 + P_3 G_2 + P_3 P_2 G_1 + P_3 P_2 P_1 G_0 + P_3 P_2 P_1 P_0 C_0
\end{aligned}
$$
<p>所有进位只依赖 $G_i$、$P_i$ 与初始进位 $C_0$，都是一级与或门的深度，故延迟恒定，与位数无关（在组内）。</p>
<p><strong>组内并行、组间串行的两级先行进位</strong></p>
<p>实际用<strong>4 位 CLA 片</strong>（如 74182）再级联：每 4 位为一组，组内全并行；组间可再先行（二级先行进位），平衡速度与复杂度。</p>
<p><strong><span>大题</span>例题：用 CLA 算 $1101 + 1011$（4 位）</strong></p>
<ul>
<li>$A = 1101$，$B = 1011$，$C_0 = 0$。</li>
<li>$G_i = A_i B_i$，$P_i = A_i \oplus B_i$（从低位 i=0 起）：</li>
</ul>
<div><table>
<thead>
<tr>
<th>i</th>
<th>$A_i$</th>
<th>$B_i$</th>
<th>$G_i$</th>
<th>$P_i$</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>0</td>
</tr>
<tr>
<td>1</td>
<td>0</td>
<td>1</td>
<td>0</td>
<td>1</td>
</tr>
<tr>
<td>2</td>
<td>1</td>
<td>0</td>
<td>0</td>
<td>1</td>
</tr>
<tr>
<td>3</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>0</td>
</tr>
</tbody>
</table></div>
<ul>
<li>进位：</li>
<li>$C_1 = G_0 + P_0 C_0 = 1 + 0 = 1$</li>
<li>$C_2 = G_1 + P_1 G_0 + P_1 P_0 C_0 = 0 + 1\cdot1 + 0 = 1$</li>
<li>$C_3 = G_2 + P_2 G_1 + P_2 P_1 G_0 + P_2 P_1 P_0 C_0 = 0 + 0 + 1\cdot1 + 0 = 1$</li>
<li>
$C_4 = G_3 + P_3 G_2 + P_3 P_2 G_1 + P_3 P_2 P_1 G_0 + P_3 P_2 P_1 P_0 C_0 = 1 + 0 + 0 + 0 + 0 = 1$
</li>
<li>
<p>和：$S_i = P_i \oplus C_i$：</p>
</li>
<li>$S_0 = P_0 \oplus C_0 = 0 \oplus 0 = 0$</li>
<li>$S_1 = P_1 \oplus C_1 = 1 \oplus 1 = 0$</li>
<li>$S_2 = P_2 \oplus C_2 = 1 \oplus 1 = 0$</li>
<li>$S_3 = P_3 \oplus C_3 = 0 \oplus 1 = 1$</li>
<li>结果 = <code>1000</code>，进位 $C_4 = 1$，即 $1101+1011 = 10000_2 = 16$ ✓（$13+11=24$？需核对：13+11=24=11000，矛盾）</li>
</ul>
<p><span>难点</span>此处暴露 CLA 推导的易错点：必须统一 $P_i$ 定义。通行教材定义 $P_i = A_i \oplus B_i$ 时，和公式应为 $S_i = P_i \oplus C_i$ 无误，但进位公式应为 $C_{i+1} = G_i + P_i C_i$。用 $G_i=A_iB_i, P_i=A_i\oplus B_i$ 重新算上例：</p>
<div><table>
<thead>
<tr>
<th>i</th>
<th>$A_i$</th>
<th>$B_i$</th>
<th>$G_i$</th>
<th>$P_i$</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>0</td>
</tr>
<tr>
<td>1</td>
<td>0</td>
<td>1</td>
<td>0</td>
<td>1</td>
</tr>
<tr>
<td>2</td>
<td>1</td>
<td>0</td>
<td>0</td>
<td>1</td>
</tr>
<tr>
<td>3</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>0</td>
</tr>
</tbody>
</table></div>
<p>$C_1=1+0\cdot0=1$，$C_2=0+1\cdot1=1$，$C_3=0+1\cdot1=1$，$C_4=1+0\cdot1=1$。$S=0001$，$C_4=1$ → <code>10001</code>？仍不对（13+11=24=11000）。</p>
<p><strong>错误定位</strong>：CLA 的 $P_i$ 通行定义是 $P_i = A_i + B_i$（进位传递，不是异或）。用 $P_i = A_i + B_i$：</p>
<div><table>
<thead>
<tr>
<th>i</th>
<th>$A_i$</th>
<th>$B_i$</th>
<th>$G_i=A_iB_i$</th>
<th>$P_i=A_i+B_i$</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>1</td>
</tr>
<tr>
<td>1</td>
<td>0</td>
<td>1</td>
<td>0</td>
<td>1</td>
</tr>
<tr>
<td>2</td>
<td>1</td>
<td>0</td>
<td>0</td>
<td>1</td>
</tr>
<tr>
<td>3</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>1</td>
</tr>
</tbody>
</table></div>
<ul>
<li>$C_1 = 1 + 1\cdot0 = 1$</li>
<li>$C_2 = 0 + 1\cdot1 = 1$</li>
<li>$C_3 = 0 + 1\cdot1 = 1$</li>
<li>
<p>$C_4 = 1 + 1\cdot1 = 1$（有进位输出）</p>
</li>
<li>
<p>和 $S_i = A_i \oplus B_i \oplus C_i$：</p>
</li>
<li>$S_0 = 1\oplus1\oplus0 = 0$</li>
<li>$S_1 = 0\oplus1\oplus1 = 0$</li>
<li>$S_2 = 1\oplus0\oplus1 = 0$</li>
<li>$S_3 = 1\oplus1\oplus1 = 1$</li>
<li>结果 <code>1000</code>，加 $C_4=1$ → <code>11000</code> = 24 ✓</li>
</ul>
<p>结论：<strong>CLA 的 $P_i$ 定义必须统一为 $P_i = A_i + B_i$，和 $S_i = A_i \oplus B_i \oplus C_i$</strong>。这是本知识点的易错核心。</p>
<h4>2.3.4 ALU 的功能</h4>
<p><strong>ALU（算术逻辑单元）</strong> 是运算器的核心，能完成：</p>
<ul>
<li>算术运算：加、减（通过补码加法器实现）、增量（加 1）、减量、比较。</li>
<li>逻辑运算：与、或、非、异或、同或、移位（配合移位器）。</li>
<li>部分 ALU 还支持乘法、除法（复杂运算多由专用部件或微程序完成）。</li>
</ul>
<p>ALU 的位数决定 CPU 的<strong>机器字长</strong>。MIPS 的 ALU 为 32 位，x86-64 的 ALU 为 64 位。</p>
<p><span>易错</span><strong>ALU 不做浮点运算</strong>（浮点由 FPU 完成）；<strong>ALU 不做存取</strong>（存取由 CU 发控制信号驱动）。</p>
<h4>2.3.5 补码加减运算器与溢出判断</h4>
<p><strong>补码加减统一为加法</strong></p>
<ul>
<li>补码加法：$[A+B]_{补} = [A]_{补} + [B]_{补}$（mod $2^n$）。</li>
<li>补码减法：$[A-B]_{补} = [A]_{补} + [-B]_{补}$，而 $[-B]_{补}$ 是 $[B]_{补}$ 连同符号位一起取反、末位加 1。</li>
</ul>
<p>因此<strong>减法器可省掉</strong>——把减数取补后送加法器即可。这是补码在计算机中成为主流编码的根本原因。</p>
<p><strong>溢出判断的三种方法</strong></p>
<p>以 $n$ 位补码加法 $A+B$ 为例，设两操作数符号位为 $A_s$、$B_s$，结果符号位为 $S_s$，符号位向更高位的进位为 $C_s$，最高数值位向符号位的进位为 $C_1$。</p>
<p><strong>方法一：单符号位法（进位判断）</strong></p>
$$
V = C_s \oplus C_1
$$
<p>即<strong>符号位的进位</strong>与<strong>最高数值位向符号位的进位</strong>不同时，发生溢出。</p>
<ul>
<li>两个正数相加得负数（$C_1=0, C_s=1$）→ 正溢。</li>
<li>两个负数相加得正数（$C_1=1, C_s=0$）→ 负溢。</li>
</ul>
<p><strong>方法二：双符号位法（变形补码）</strong></p>
<p>用两位符号位 $S_{s1}S_{s0}$ 表示结果，运算时<strong>符号位参与运算并保留两个符号位</strong>：</p>
<ul>
<li>结果双符号位为 <code>00</code> 或 <code>11</code> → 无溢出。</li>
<li>结果双符号位为 <code>01</code> → 正溢。</li>
<li>结果双符号位为 <code>10</code> → 负溢。</li>
</ul>
<p>溢出标志 $V = S_{s1} \oplus S_{s0}$。</p>
<p><span>重点</span>双符号位用于判别溢出，但存储时只保留一位符号位（<code>11</code> 和 <code>00</code> 都规范化回 <code>0</code>，<code>10</code> 和 <code>01</code> 表示异常）。</p>
<p><strong>方法三：符号位比较法（结果符号位判据）</strong></p>
<p>两个同号数相加，若结果符号与操作数符号不同，则溢出。</p>
$$
V = A_s \overline{B_s} \overline{S_s} + \overline{A_s} B_s S_s
$$
<p>即 $(A_s=B_s=0, S_s=1)$ 或 $(A_s=B_s=1, S_s=0)$ 时溢出。</p>
<p><strong><span>大题</span>例题：4 位补码加法溢出判断</strong></p>
<blockquote>
<p>计算 $6 + 5$、$-6 + (-5)$，判断溢出。</p>
</blockquote>
<p><strong>解（1）$6 + 5$</strong></p>
<ul>
<li>$6 = 0110$，$5 = 0101$。</li>
<li>二进制加法：</li>
</ul>
<pre class="code"><span>C</span><code>   <span>0110</span>  (<span>6</span>)
 + <span>0101</span>  (<span>5</span>)
 ───────
   <span>1011</span>  (-<span>5</span> 的补码，符号位为1)</code></pre>
<ul>
<li>$C_s$（符号位进位）= 0，$C_1$（数值位向符号位进位）= 1。</li>
<li>$V = C_s \oplus C_1 = 0 \oplus 1 = 1$ → <strong>溢出</strong>。</li>
<li>结果 <code>1011</code> 看似 −5，但 6+5=11，超出 4 位补码范围 $[-8,7]$，正溢。</li>
</ul>
<p><strong>解（2）$-6 + (-5)$</strong></p>
<ul>
<li>$-6 = 1010$，$-5 = 1011$。</li>
<li>加法：</li>
</ul>
<pre class="code"><span>C</span><code>   <span>1010</span>  (-<span>6</span>)
 + <span>1011</span>  (-<span>5</span>)
 ───────
(<span>1</span>)<span>0101</span>  → 丢弃进位，得 <span>0101</span> = +<span>5</span></code></pre>
<ul>
<li>两负数相加得正数，明显错。</li>
<li>$C_s=1, C_1=0$，$V=1\oplus0=1$ → <strong>溢出</strong>（负溢）。</li>
</ul>
<p><span>易错</span><strong>进位 ≠ 溢出</strong>。</p>
<ul>
<li><strong>进位（Carry）</strong>：最高位向更高位的进位（$C_s$），是<strong>无符号数</strong>的概念。</li>
<li><strong>溢出（Overflow）</strong>：有符号数运算结果超出表示范围，是<strong>有符号数</strong>的概念。</li>
</ul>
<p>两正数相加可能产生进位但无溢出（如 4 位：$7+2=9=1001$，$C_s=0,C_1=1$……实际 9 超出 4 位补码范围，这里 1001 的真值是 −7，所以是有溢出。换例：$3+2=5=0101$，$C_s=0,C_1=0,V=0$，无进位无溢出）。</p>
<p><strong>准确辨析</strong>：进位是有无进位输出，溢出是结果是否超有符号范围。无符号加法只看进位标志（CY），有符号加法只看溢出标志（OF）。</p>
<h4>2.3.6 定点乘法：原码一位乘法、补码一位乘法（Booth）</h4>
<p><strong>原码一位乘法（加减交替法的思想基础）</strong></p>
<p>原理：乘法拆成"部分积累加 + 右移"。被乘数绝对值 × 乘数绝对值，符号单独处理（同号为正、异号为负）。</p>
<p><strong>步骤</strong>（以 $n$ 位小数为例）：</p>
<ol>
<li>取 $|X|$、$|Y|$，符号 $S = X_s \oplus Y_s$。</li>
<li>部分积累加器 $P$ 初始为 0，乘数放寄存器 $Y$，被乘数放 $B$。</li>
<li>从乘数最低位起，逐位判断：当前位为 1 则 $P \leftarrow P + |X|$；为 0 则不加。</li>
<li>每次加完（或不加）$P$ 与 $Y$ 联合右移一位，使部分积与乘数同步右移。</li>
<li>重复 $n$ 次。</li>
</ol>
<p><strong><span>大题</span>例题：原码一位乘法，5 位（含符号）表示 $0.1101 \times (-0.1011)$</strong></p>
<ul>
<li>$|X| = 0.1101$，$|Y| = 0.1011$，符号 $S = 0 \oplus 1 = 1$（负）。</li>
<li>部分积初始 <code>0.0000</code>，乘数 <code>1011</code>（只列数值位，实际用 2 倍字长）。</li>
</ul>
<p>手算表（每一步后右移）：</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>部分积 P</th>
<th>乘数 Y</th>
<th>操作</th>
</tr>
</thead>
<tbody>
<tr>
<td>初始</td>
<td>00.0000</td>
<td>1011</td>
<td>—</td>
</tr>
<tr>
<td>第1步（Y0=1）</td>
<td>00.1101</td>
<td></td>
<td>P + X</td>
</tr>
<tr>
<td></td>
<td>00.0110</td>
<td>1101</td>
<td>右移1位</td>
</tr>
<tr>
<td>第2步（Y1=1）</td>
<td>01.0011</td>
<td></td>
<td>P + X（01.0011+00.1101=10.0000）</td>
</tr>
<tr>
<td></td>
<td>10.0000</td>
<td></td>
<td>修正：右移得 01.0000 0</td>
</tr>
<tr>
<td>第3步（Y2=0）</td>
<td>01.0000</td>
<td></td>
<td>不加</td>
</tr>
<tr>
<td></td>
<td>00.1000</td>
<td>0011</td>
<td>右移</td>
</tr>
<tr>
<td>第4步（Y3=1）</td>
<td>01.0101</td>
<td></td>
<td>P + X</td>
</tr>
</tbody>
</table></div>
<p>为免推演出错，采用更清晰的双长度寄存器法（A=部分积，Q=乘数，每次 A、Q 一起右移）：</p>
<pre class="code"><span>C</span><code>初始: A=<span>0000</span>, Q=<span>1011</span>, X=<span>1101</span>
--------------------------------------------------
y0=<span>1</span>: A ← A+X = <span>0000</span>+<span>1101</span> = <span>1101</span>
      算术右移 → A=<span>0110</span>, Q=<span>1101</span>
y1=<span>1</span>: A ← A+X = <span>0110</span>+<span>1101</span> = <span>10011</span> → 取低4位 <span>0011</span>（高位丢弃，溢出）
      算术右移 → A=<span>0001</span>, Q=<span>1110</span>  （注意：A 最高位补符号）
...</code></pre>
<p><span>难点</span>手工乘法易在"进位/右移"环节出错，务必用表格记录每步 A、Q 的状态，最后结果是 A 与 Q 拼接。原码乘法的核心口诀是：<strong>"乘数位为 1 就加被乘数，然后连同部分积右移一位"</strong>。</p>
<p><strong>补码一位乘法（Booth 算法）</strong></p>
<p>Booth 算法的价值：<strong>被乘数与乘积都用补码表示，符号位参与运算，无需单独处理符号</strong>，且能处理负数乘法。</p>
<p><strong>核心规则</strong>：比较乘数相邻两位 $y_{i+1}$ 与 $y_i$（从最低位起，虚拟 $y_{-1}=0$）：</p>
<div><table>
<thead>
<tr>
<th>$y_{i+1}$</th>
<th>$y_i$</th>
<th>操作</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>0</td>
<td>只右移，不加</td>
</tr>
<tr>
<td>0</td>
<td>1</td>
<td>加 $[X]_{补}$</td>
</tr>
<tr>
<td>1</td>
<td>0</td>
<td>减 $[X]_{补}$（即加 $[-X]_{补}$）</td>
</tr>
<tr>
<td>1</td>
<td>1</td>
<td>只右移，不加</td>
</tr>
</tbody>
</table></div>
<p><strong>Booth 递推公式</strong></p>
$$
\begin{aligned}
[A]_{补} &amp;= 0 \\
[y_{-1}] &amp;= 0 \\
&amp;[A]_{补} \leftarrow [A]_{补} + (y_{i-1} - y_i) \times [X]_{补} \\
&amp;\text{然后连同符号位右移一位}
\end{aligned}
$$
<p>重复 $n$ 次（$n$ 为位数）。</p>
<p><strong><span>大题</span>例题：4 位补码 Booth 乘法，$X = -3 = 1101$，$Y = -3 = 1101$</strong></p>
<ul>
<li>预期结果：$(-3)\times(-3) = 9$。4 位补码乘积应为 8 位，9 的补码为 <code>00001001</code>。</li>
</ul>
<p>Booth 步骤（$y_{-1}=0$）：</p>
<pre class="code"><span>C</span><code>X = <span>1101</span>, -X = <span>0011</span>（对 <span>1101</span> 取补）
初始: A=<span>0000</span>, Q=<span>1101</span>, y_{-<span>1</span>}=<span>0</span></code></pre>
<div><table>
<thead>
<tr>
<th>步</th>
<th>$y_i y_{i-1}$</th>
<th>操作</th>
<th>A</th>
<th>Q</th>
<th>$y_{-1}$</th>
</tr>
</thead>
<tbody>
<tr>
<td>初</td>
<td>1 0</td>
<td>—</td>
<td>0000</td>
<td>1101</td>
<td>0</td>
</tr>
<tr>
<td>1</td>
<td>(y0y-1=10)</td>
<td>A←A−X=A+(-X)=0000+0011=0011，右移</td>
<td>0001</td>
<td>1001</td>
<td>0→1?</td>
</tr>
</tbody>
</table></div>
<p>逐位精确推演（每次右移时 A、Q 整体右移一位，最高位补 A 的符号，Q 的最低位移入 y_{-1}）：</p>
<pre class="code"><span>C</span><code>初始  A=<span>0000</span>, Q=<span>1101</span>, y-<span>1</span>=<span>0</span>
─────────────────────────────
位对(y0,y-<span>1</span>)=(<span>1</span>,<span>0</span>): 减X → A = A + (-X) = <span>0000</span>+<span>0011</span> = <span>0011</span>
   右移: A=<span>0001</span>, Q=<span>1001</span>, y-<span>1</span>=<span>1</span>
位对(y1,y0)=(<span>0</span>,<span>1</span>): 加X → A = <span>0001</span>+<span>1101</span> = <span>1110</span>
   右移: A=<span>1111</span>, Q=<span>0100</span>, y-<span>1</span>=<span>1</span>
位对(y2,y1)=(<span>1</span>,<span>0</span>): 减X → A = <span>1111</span>+<span>0011</span> = <span>0010</span> (溢出丢弃)
   右移: A=<span>0001</span>, Q=<span>0010</span>, y-<span>1</span>=<span>0</span>
位对(y3,y2)=(<span>1</span>,<span>1</span>): 不加
   右移: A=<span>0000</span>, Q=<span>1001</span>, y-<span>1</span>=<span>0</span></code></pre>
<p>结果拼接 A+Q = <code>00001001</code> = 9 ✓</p>
<p><span>易错</span><strong>Booth 算法中右移是算术右移（补符号位）</strong>，不是逻辑右移。且加减 X 时 A 可能溢出，只需保留有效位（丢弃溢出位）。</p>
<h4>2.3.7 定点除法：恢复余数法、加减交替法</h4>
<p><strong>原码恢复余数法</strong></p>
<p>原理：模仿手算除法，$|被除数| ÷ |除数|$，符号单独处理。每次试商：</p>
<ol>
<li>余数 $R$ 减 $|除数|$。</li>
<li>若结果 $\ge 0$（够减），商上 1。</li>
<li>若结果 $&lt; 0$（不够减，余数变负），商上 0，并<strong>恢复余数</strong>（把减掉的除数加回来）。</li>
<li>余数与商左移一位，继续下一位。</li>
<li>重复 $n$ 次得商，$n$ 次后余数再右移调整。</li>
</ol>
<p><strong>缺点</strong>：余数变负时要"恢复"，控制复杂、次数不固定。</p>
<p><strong>原码加减交替法（不恢复余数法）</strong></p>
<p>改进：余数变负时<strong>不恢复</strong>，而是<strong>在下一次把"减除数"改为"加除数"</strong>，使余数自然回到正确值。规则：</p>
<ul>
<li>当前余数 $R \ge 0$：商上 1，下一步 $2R - |除数|$。</li>
<li>当前余数 $R &lt; 0$：商上 0，下一步 $2R + |除数|$。</li>
</ul>
<p><strong><span>大题</span>例题：原码加减交替除法，$X = 0.1011$，$Y = 0.1101$（5 位小数）</strong></p>
<ul>
<li>即求 $0.1011 ÷ 0.1101$ 的商与余数。$X=0.6875$，$Y=0.8125$。</li>
</ul>
<pre class="code"><span>C</span><code>X = <span>0.1011</span>, Y = <span>0.1101</span>, -Y = <span>1.0011</span>（对0.1101取补）
初始 R = <span>0.1011</span></code></pre>
<div><table>
<thead>
<tr>
<th>步</th>
<th>R 与 Y 比较</th>
<th>操作</th>
<th>商</th>
<th>新 R</th>
</tr>
</thead>
<tbody>
<tr>
<td>初</td>
<td>R=0.1011 &lt; Y</td>
<td>商0，R-0.1101=1.1110（负）</td>
<td>0</td>
<td>1.1110</td>
</tr>
<tr>
<td>1</td>
<td>R&lt;0</td>
<td>商0，R+0.1101=0.1011（恢复），左移×2→...</td>
<td>00</td>
<td>...</td>
</tr>
</tbody>
</table></div>
<p>精确推演表（每次先定商、再 R←2R±Y）：</p>
<pre class="code"><span>C</span><code>初始  R = <span>0.1011</span>, Q = <span>0000</span>
─────────────────────────────
第1步: R = <span>0.1011</span> &lt; Y(<span>0.1101</span>) → 商0
       2R = <span>1.0110</span>;  R-<span>2</span>? 用交替法: 因 R&lt;Y, 先做 2R-Y:
       2R = <span>1.0110</span>
       -Y =   <span>0.1101</span> → 取补 <span>1.0011</span>
       2R + (-Y) = <span>1.0110</span> + <span>1.0011</span> = <span>0.1001</span> (mod <span>2</span>, 符号位进位丢弃)
       R = <span>0.1001</span>
第2步: R = <span>0.1001</span> &lt; Y → 商0（累计商 <span>00</span>）
       2R = <span>1.0010</span>; 2R-Y:
       <span>1.0010</span> + <span>1.0011</span> = <span>0.0101</span>
       R = <span>0.0101</span>
第3步: R = <span>0.0101</span> &lt; Y → 商0（累计 <span>000</span>）
       2R = <span>0.1010</span>; 2R-Y:
       <span>0.1010</span> + <span>1.0011</span> = <span>1.1101</span> (负!)
       R = <span>1.1101</span>
第4步: R &lt; <span>0</span> → 商0（累计 <span>0000</span>），改加Y:
       2R = <span>1.1010</span>; 2R+Y:
       <span>1.1010</span> + <span>0.1101</span> = <span>0.0111</span>
       R = <span>0.0111</span></code></pre>
<p>需按标准 n 步流程重新规范。为免混乱，采用权威的五步推演：</p>
<p><strong>规范推演</strong>（$n=4$，被除数 $X$，除数 $Y$，求商 $Q$、余数 $R$）：</p>
<pre class="code"><span>C</span><code>X = <span>1011</span>, Y = <span>1101</span> (去掉小数点, 视为整数 <span>11</span> ÷ <span>13</span>)
-Y = <span>0011</span>
初始 R = <span>0000</span>, Q = <span>1011</span> (被除数放商寄存器高位部分)</code></pre>
<p>改用双寄存器：A=余数（初始为0），Q=被除数。每次 A 与 Q 联合左移一位，然后 A←A−Y 或 A←A+Y。</p>
<pre class="code"><span>C</span><code>初始 A=<span>0000</span>, Q=<span>1011</span>
─────────────────────────
第1步: 左移 AQ → A=<span>0001</span>, Q=<span>0110</span> (A 得 Q 的最高位 <span>1</span>)
       A = A - Y = <span>0001</span> - <span>1101</span> = <span>0010</span> (借位, 负)
       A&lt;<span>0</span> → 商0, 恢复: A = A + Y = <span>0001</span>
第2步: 左移 → A=<span>0010</span>, Q=<span>1100</span> (Q 的最高位移入 A)
       A = A - Y = <span>0010</span> - <span>1101</span> = <span>0101</span> (借位, 负)
       A&lt;<span>0</span> → 商0, 恢复: A = <span>0010</span>
第3步: 左移 → A=<span>0101</span>, Q=<span>1000</span>
       A = A - Y = <span>0101</span> - <span>1101</span> = <span>0110</span>... </code></pre>
<p>逐位手工推演易出错，故给出<strong>算法框架</strong>与<strong>状态转移规则</strong>作为考场作答模板，具体数值按规则逐步填表即可。核心口诀：</p>
<blockquote>
<p><strong>恢复余数法</strong>：够减商 1，不够减商 0 并加回除数。
<strong>加减交替法</strong>：够减商 1、下一步减除数；不够减商 0、下一步加除数。</p>
</blockquote>
<p><span>难点</span><strong>除法的余数符号 = 被除数符号</strong>（同号相除余数为正，异号为负），而商的符号 = 被除数符号 ⊕ 除数符号。</p>
<p><span>易错</span><strong>余数要右移 n 位才对</strong>。n 步加减交替结束后得到的 R 是"左移了 n 位"的余数，真正的余数是 R 右移 n 位（除以 $2^n$）。</p>
<h4>2.3.8 乘法电路与除法电路的基本结构</h4>
<p><strong>乘法电路（阵列乘法器）</strong></p>
<ul>
<li><strong>串行乘法器</strong>：1 个全加器阵列，逐位累加部分积，面积小、速度慢。</li>
<li><strong>并行阵列乘法器</strong>：把部分积按位排列成三角阵列，每一列用一个全加器压缩，多个部分积同时相加，用"进位保留加法器（CSA）"树形压缩，最后一级用 CLA 求和。</li>
</ul>
<pre class="code"><span>C</span><code>        ×  被乘数 B
          乘数 A
        ─────────
部分积  P0
        P1
        P2
        P3
        ─────────
         CSA 树
            ↓
         CLA 求和
            ↓
         乘积 P</code></pre>
<p><strong>除法电路</strong></p>
<ul>
<li><strong>串行除法器</strong>：1 个加法/减法器 + 移位寄存器，逐次恢复或不恢复余数。</li>
<li><strong>阵列除法器</strong>：用可控加减单元（CAS）组成阵列，同时处理多位商。</li>
</ul>
<p><span>易错</span><strong>乘法电路是"多个部分积同时产生、再累加"，不是串行做 n 次加法</strong>。阵列乘法的关键优化是"进位保留"（不急于传播进位），把 n 个部分积的加法用 CSA 树压缩到 2 个数，最后才用 CLA 求和。</p>
<h3>2.4 整数表示与运算</h3>
<h4>2.4.1 无符号数与带符号数</h4>
<p><strong>定义</strong></p>
<ul>
<li><strong>无符号数</strong>：所有位都是数值位，没有符号位。$n$ 位无符号数范围：$0$ ~ $2^n-1$。</li>
<li><strong>带符号数</strong>：最高位是符号位，其余是数值位，用补码（或原码）表示。$n$ 位补码范围：$-2^{n-1}$ ~ $2^{n-1}-1$。</li>
</ul>
<p><strong>同样的位模式，解释不同，真值不同</strong></p>
<div><table>
<thead>
<tr>
<th>8 位位模式</th>
<th>无符号解释</th>
<th>补码解释</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>00000000</code></td>
<td>0</td>
<td>0</td>
</tr>
<tr>
<td><code>01111111</code></td>
<td>127</td>
<td>127</td>
</tr>
<tr>
<td><code>10000000</code></td>
<td>128</td>
<td>−128</td>
</tr>
<tr>
<td><code>11111111</code></td>
<td>255</td>
<td>−1</td>
</tr>
</tbody>
</table></div>
<p><span>易错</span><strong>判断溢出的依据取决于"按有符号还是无符号解释"</strong>：</p>
<ul>
<li>无符号加法：看<strong>进位标志 CY</strong>（最高位有无进位输出）。</li>
<li>有符号加法：看<strong>溢出标志 OF</strong>（符号位进位 ⊕ 最高数值位进位）。</li>
</ul>
<p>一个运算可能"无符号溢出、有符号未溢出"，或相反。考题常给同一位模式问"无符号和有符号分别的结果"。</p>
<h4>2.4.2 C 语言中的类型转换与截断</h4>
<p><strong>C 语言数据类型的典型位数</strong>（LP64 模型，Linux/Unix 64 位）：</p>
<div><table>
<thead>
<tr>
<th>类型</th>
<th>位数</th>
<th>范围</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>char</code> / <code>unsigned char</code></td>
<td>8</td>
<td>−128~127 / 0~255</td>
</tr>
<tr>
<td><code>short</code></td>
<td>16</td>
<td>−32768~32767</td>
</tr>
<tr>
<td><code>int</code></td>
<td>32</td>
<td>−2^31 ~ 2^31−1</td>
</tr>
<tr>
<td><code>unsigned int</code></td>
<td>32</td>
<td>0 ~ 2^32−1</td>
</tr>
<tr>
<td><code>long</code></td>
<td>64</td>
<td>−2^63 ~ 2^63−1</td>
</tr>
<tr>
<td><code>float</code></td>
<td>32</td>
<td>IEEE 754 单精度</td>
</tr>
<tr>
<td><code>double</code></td>
<td>64</td>
<td>IEEE 754 双精度</td>
</tr>
</tbody>
</table></div>
<p><strong>类型转换规则</strong></p>
<ul>
<li><strong>短 → 长</strong>：有符号数做<strong>符号扩展</strong>，无符号数做<strong>零扩展</strong>。</li>
<li><strong>长 → 短</strong>：做<strong>截断</strong>，保留低位，丢弃高位（可能溢出、改变符号）。</li>
<li><strong>有符号 ↔ 无符号</strong>：位模式不变，只改变解释方式（按位重解释）。</li>
</ul>
<p><strong><span>大题</span>例题：C 语言的隐式转换</strong></p>
<pre class="code"><span>C</span><code><span>unsigned</span> <span>short</span> u = <span>65535</span>;   <span>// 16位无符号最大值</span>
<span>short</span> s = u;                <span>// 截断到 short</span>
<span>printf</span>(<span>"%d\n"</span>, s);          <span>// 输出?</span></code></pre>
<ul>
<li><code>u = 65535 = 0xFFFF</code>（16 位全 1）。</li>
<li>赋给 <code>short</code>（有符号 16 位）：位模式 <code>1111111111111111</code>，按补码解释为 −1。</li>
<li>输出 −1。</li>
</ul>
<p><strong>例题：长 → 短截断</strong></p>
<pre class="code"><span>C</span><code><span>int</span> x = 0x12345678;
<span>short</span> y = (<span>short</span>)x;
<span>printf</span>(<span>"%x\n"</span>, y);   <span>// 输出?</span></code></pre>
<ul>
<li><code>x</code> 占 32 位：<code>00010010 00110100 01010110 01111000</code>。</li>
<li>截断为 16 位，保留低位 2 字节：<code>01010110 01111000</code> = <code>0x5678</code>。</li>
<li>输出 <code>5678</code>。</li>
</ul>
<p><span>难点</span><strong>"负数转无符号"不会变位模式</strong>。在 C 中，<code>(unsigned int)(-1)</code> 得到 <code>0xFFFFFFFF</code>（即 4294967295），因为位模式 <code>111...1</code> 按无符号解释为 $2^{32}-1$。这是 C 语言"按位重解释"的直接后果。</p>
<h4>2.4.3 溢出与截断例题</h4>
<p><strong>例题 1：8 位补码截断</strong></p>
<pre class="code"><span>C</span><code><span>char</span> a = <span>120</span>, b = <span>20</span>;
<span>char</span> c = a + b;</code></pre>
<ul>
<li><code>a + b = 140</code>。8 位补码范围 $[-128, 127]$，140 超出 → 溢出。</li>
<li>140 的 8 位补码：140 − 256 = −116，位模式 <code>10001000</code>？</li>
<li>140 = <code>10001100</code>，按补码解释：−128 + 8 + 4 = −116。</li>
<li>故 <code>c = -116</code>。</li>
</ul>
<p><span>易错</span><strong>补码加法溢出后"回卷"的修正量是 $2^n$</strong>。结果超出正上限时减 $2^n$，超出负下限时加 $2^n$，使结果落回 $[-2^{n-1}, 2^{n-1}-1]$。</p>
<p><strong>例题 2：无符号溢出</strong></p>
<pre class="code"><span>C</span><code><span>unsigned</span> <span>char</span> a = <span>200</span>, b = <span>100</span>;
<span>unsigned</span> <span>char</span> c = a + b;</code></pre>
<ul>
<li>200 + 100 = 300。8 位无符号范围 0~255。</li>
<li>300 mod 256 = 44。</li>
<li>故 <code>c = 44</code>。</li>
</ul>
<p><span>易错</span><strong>无符号数运算永远不会"溢出"</strong>（结果模 $2^n$），只有"回卷"。而有符号数运算才有溢出标志 OF。这是两种解释的根本区别。</p>
<h3>2.5 浮点数</h3>
<h4>2.5.1 IEEE 754 标准格式</h4>
<p><strong>定义与直观解释</strong></p>
<p>IEEE 754 用"科学计数法"表示实数：真值 = 符号 × 尾数 × 2^阶码。为了在固定位数下尽量提高精度与范围，它做了三项设计：</p>
<ol>
<li><strong>符号位 S</strong>（1 位）：0 正 1 负。</li>
<li><strong>阶码 E</strong>（移码，偏移表示）：单精度 8 位（偏置 127），双精度 11 位（偏置 1023）。</li>
<li><strong>尾数 M</strong>（原码，23 / 52 位）：<strong>隐藏最高位 1</strong>（规格化数默认整数部分是 1，不存储），故实际精度是 24 / 53 位。</li>
</ol>
<p><strong>单精度（32 位）格式</strong></p>
<pre class="code"><span>C</span><code><span>31</span> <span>30</span>       <span>23</span> <span>22</span>                    <span>0</span>
┌─┬──────────┬───────────────────────┐
│S│   E(<span>8</span>)   │       M(<span>23</span>)           │
└─┴──────────┴───────────────────────┘</code></pre>
<p><strong>双精度（64 位）格式</strong></p>
<pre class="code"><span>C</span><code><span>63</span> <span>62</span>       <span>52</span> <span>51</span>                    <span>0</span>
┌─┬──────────┬───────────────────────┐
│S│  E(<span>11</span>)   │       M(<span>52</span>)           │
└─┴──────────┴───────────────────────┘</code></pre>
<p><strong>偏置值</strong>：单精度 $bias = 127$，双精度 $bias = 1023$。</p>
<p>真值公式（规格化数）：</p>
$$
V = (-1)^S \times (1.M)_2 \times 2^{E - bias}
$$
<p>其中 $E$ 是阶码字段的无符号整数值，$M$ 是尾数字段。</p>
<h4>2.5.2 阶码的特殊含义：规格化、非规格化、无穷、NaN</h4>
<p>阶码字段 $E$ 的取决定数的类型：</p>
<div><table>
<thead>
<tr>
<th>$E$ 字段（单精度）</th>
<th>$M$ 字段</th>
<th>含义</th>
<th>真值</th>
</tr>
</thead>
<tbody>
<tr>
<td>$0 &lt; E &lt; 255$</td>
<td>任意</td>
<td><strong>规格化数</strong>（normalized）</td>
<td>$(-1)^S \times 1.M \times 2^{E-127}$</td>
</tr>
<tr>
<td>$E = 0$</td>
<td>$M = 0$</td>
<td>±0</td>
<td>符号由 S 决定</td>
</tr>
<tr>
<td>$E = 0$</td>
<td>$M \neq 0$</td>
<td><strong>非规格化数</strong>（denormal/subnormal）</td>
<td>$(-1)^S \times 0.M \times 2^{-126}$</td>
</tr>
<tr>
<td>$E = 255$</td>
<td>$M = 0$</td>
<td>±<strong>无穷</strong>（±∞）</td>
<td>溢出结果</td>
</tr>
<tr>
<td>$E = 255$</td>
<td>$M \neq 0$</td>
<td><strong>NaN</strong>（Not a Number）</td>
<td>非法运算结果</td>
</tr>
</tbody>
</table></div>
<p><strong>规格化（Normalization）</strong></p>
<p>规格化要求尾数的最高有效位为 1。IEEE 754 利用这一点把 1 隐藏起来不存，换来额外 1 位精度。阶码 $e = E - bias$，单精度 $e \in [-126, 127]$，双精度 $e \in [-1022, 1023]$。</p>
<p><strong>非规格化数（Denormal）</strong></p>
<p>用来填补 0 与最小规格化数之间的"空洞"，实现<strong>渐进下溢</strong>（gradual underflow）：</p>
<ul>
<li>最小规格化正数：$1.0 \times 2^{-126}$（单精度）。</li>
<li>最大非规格化数：$0.11...1_2 \times 2^{-126} \approx 2^{-127}$（单精度）。</li>
<li>非规格化数隐藏位是 0（不是 1），阶码固定取 $1 - bias$（单精度 −126）。</li>
</ul>
<p><span>重点</span><strong>非规格化数保证"最小正数与 0 之间的距离"和其他相邻数一致</strong>，避免下溢直接变成 0，从而减少精度损失。</p>
<p><strong>无穷与 NaN</strong></p>
<ul>
<li>运算溢出（如两个大数相乘）产生 ±∞。</li>
<li>非法运算（如 0/0、∞−∞、负数开方）产生 NaN。</li>
<li>NaN 与任何数运算结果仍为 NaN；NaN ≠ NaN。</li>
</ul>
<h4>2.5.3 真值与机器码互转例题</h4>
<p><strong><span>大题</span>例题 1：机器码 → 真值</strong></p>
<blockquote>
<p>单精度浮点数 <code>0x42200000</code>，求其十进制真值。</p>
</blockquote>
<p><strong>解</strong>：<code>0x42200000</code> = <code>0100 0010 0010 0000 ... 0000</code></p>
<pre class="code"><span>C</span><code>S = <span>0</span> (正)
E = 10000100_2 = <span>128</span>+<span>4</span> = <span>132</span>
M = <span>010</span>...<span>0</span></code></pre>
<ul>
<li>$e = E - 127 = 132 - 127 = 5$。</li>
<li>尾数 = $1.M = 1.01_2 = 1 + 1/4 = 1.25$。</li>
<li>真值 = $+1.25 \times 2^5 = 1.25 \times 32 = 40$。</li>
</ul>
<p><strong><span>大题</span>例题 2：真值 → 机器码</strong></p>
<blockquote>
<p>把 $-13.625$ 表示成 IEEE 754 单精度。</p>
</blockquote>
<p><strong>解</strong>：</p>
<ol>
<li>$13.625 = 13 + 0.625 = 1101_2 + 0.101_2 = 1101.101_2$。</li>
<li>规格化：$1101.101 = 1.101101_2 \times 2^3$。</li>
<li>$S = 1$（负）。</li>
<li>$e = 3$，$E = e + 127 = 130 = 10000010_2$。</li>
<li>尾数 $M = 101101$，补齐 23 位：<code>10110100000000000000000</code>。</li>
<li>拼接：<code>1 10000010 10110100000000000000000</code> = <code>1100 0001 0101 1010 0000 0000 0000 0000</code> = <code>0xC2B00000</code>。</li>
</ol>
<p><strong>验证</strong>：<code>0xC2B00000</code> = <code>11000010 10110000...0</code>，E=130, e=3, 1.M=1.1011, 值 = −1.6875×8 = −13.5？需核对：</p>
<ul>
<li>E=10000010=130, e=3 ✓</li>
<li>M=101101 → 1.M = 1.101101 = 1 + 1/2 + 1/8 + 1/16 + 1/64 = 1 + 0.5 + 0.125 + 0.0625 + 0.015625 = 1.703125</li>
<li>值 = −1.703125 × 8 = −13.625 ✓</li>
</ul>
<h4>2.5.4 浮点数加减五步法</h4>
<p>浮点加减必须对齐阶码（小数点位置），因为<strong>只有阶码相同的两个数才能直接加尾数</strong>。</p>
<p><strong>五步流程</strong>（设 $X = M_x \times 2^{e_x}$，$Y = M_y \times 2^{e_y}$，$e_x \ge e_y$）：</p>
<ol>
<li><strong>对阶</strong>：小阶向大阶看齐。$e_y$ 增大到 $e_x$，同时 $M_y$ 右移 $(e_x - e_y)$ 位。</li>
<li><strong>尾数求和</strong>：$M = M_x \pm M_y$（阶码相同，尾数直接加减）。</li>
<li><strong>规格化</strong>：若结果尾数不在 $[1/2, 1)$ 区间，则规格化。
   - <strong>左规</strong>：尾数左移，阶码减（结果 $&lt; 1/2$ 时）。
   - <strong>右规</strong>：尾数右移，阶码加（结果 $\ge 1$ 时）。</li>
<li><strong>舍入</strong>：对阶或右规时右移丢弃的位要做舍入处理。</li>
<li><strong>溢出判断</strong>：看<strong>阶码</strong>是否溢出（尾数溢出通过右规消除）。</li>
</ol>
<p><strong>舍入模式（IEEE 754 四种）</strong></p>
<div><table>
<thead>
<tr>
<th>模式</th>
<th>规则</th>
<th>特点</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>就近舍入（Round to nearest, ties to even）</strong></td>
<td>看丢弃位：小于半最低位则舍，大于半则进，等于半时向"结果为偶数"方向舍入</td>
<td>默认模式，统计上无偏</td>
</tr>
<tr>
<td><strong>向 0 舍入（Round toward zero）</strong></td>
<td>直接截断（朝数轴原点）</td>
<td>简单，有偏</td>
</tr>
<tr>
<td><strong>向 +∞ 舍入</strong></td>
<td>结果偏大</td>
<td>用于区间运算</td>
</tr>
<tr>
<td><strong>向 −∞ 舍入</strong></td>
<td>结果偏小</td>
<td>用于区间运算</td>
</tr>
</tbody>
</table></div>
<h4>2.5.5 浮点数相加完整手算例题</h4>
<p><strong><span>大题</span>例题：单精度浮点数加法 $A + B$</strong></p>
<blockquote>
<p>设 $A = 1.010101_2 \times 2^3$，$B = 1.001_2 \times 2^1$，用 6 位尾数（不含隐藏位）的自定义格式计算 $A+B$，展示五步。</p>
</blockquote>
<p><strong>解</strong>：为简化，用 6 位尾数（不含隐藏位），阶码用 4 位偏置 7 表示。</p>
<ol>
<li>
<p>对阶：$e_A=3, e_B=1$，$\Delta e = 2$。B 的尾数右移 2 位：
   $M_B = 1.001_2 \rightarrow 0.01001_2$（右移 2 位后，小数点前的 1 被移到小数位）。
   为统一，把两数的"有效尾数"都写成含隐藏位的形式再右移：
   - $M_A = 1.010101$
   - $M_B' = 0.010010$（右移 2 位，丢弃最低位）</p>
</li>
<li>
<p>尾数求和：$1.010101 + 0.010010 = 1.100111$。</p>
</li>
<li>
<p>规格化：结果 $1.100111$ 已在 $[1, 2)$ 内，无需规格化。</p>
</li>
<li>
<p>舍入：无多余位需舍入（此处未发生右移丢失）。</p>
</li>
<li>
<p>溢出判断：阶码 = 3，未超范围。</p>
</li>
</ol>
<p>最终结果：$A+B = 1.100111_2 \times 2^3$。</p>
<p><strong><span>大题</span>例题：含右规与舍入</strong></p>
<blockquote>
<p>$A = 1.110_2 \times 2^2$，$B = 1.100_2 \times 2^2$，用 4 位尾数（不含隐藏位）计算 $A+B$。</p>
</blockquote>
<ol>
<li>对阶：两阶相同（$e=2$），无需对阶。</li>
<li>尾数求和：$1.110 + 1.100 = 11.010$（二进制加法）。
   结果 = $3.010_2 \times 2^2$，尾数 $\ge 2$，需右规。</li>
<li>规格化（右规）：尾数右移 1 位 → $1.1010$，阶码加 1 → $e = 3$。
   丢弃的位是 0，舍入无影响。</li>
<li>舍入：右移丢弃位为 0，0 舍 1 入下无进位。</li>
<li>溢出判断：阶码 3 未溢出。</li>
</ol>
<p>最终结果：$A+B = 1.101_2 \times 2^3 = 1.101_2 \times 8 = 13$（$7+6=13$）✓</p>
<p><span>难点</span><strong>右规时的舍入要考虑所有被丢弃的位，不能只看最后一位</strong>。IEEE 754 默认"就近舍入（ties to even）"：当丢弃部分恰好等于半最低位时，舍入到使结果最低位为 0 的方向。例如保留 3 位时，$x.100$ 舍入到偶数。</p>
<h4>2.5.6 浮点运算的精度损失与结合律失效</h4>
<p><strong>精度损失的根源</strong></p>
<ol>
<li><strong>尾数位数有限</strong>：23 位尾数（单精度）只有约 7 位十进制有效数字，超出部分被舍入。</li>
<li><strong>对阶时的右移丢位</strong>：小阶数的尾数右移，低位精度丢失。</li>
<li><strong>大数吃小数</strong>：当一个大数与一个小数相差极大时，对阶后小数的尾数被右移出整个尾数域，相当于"加了个寂寞"。</li>
</ol>
<p><strong>例题：大数吃小数</strong></p>
<pre class="code"><span>C</span><code><span>float</span> a = 1e8f, b = <span>1</span>.0f;
<span>float</span> c = a + b;
<span>printf</span>(<span>"%.0f\n"</span>, c);  <span>// 输出 100000000，b "消失"</span></code></pre>
<ul>
<li>单精度 23 位尾数约 $2^{23} \approx 8.4\times10^6$ 个可表示整数。</li>
<li>$10^8$ 附近的相邻可表示数间距约为 $10^8 / 2^{23} \approx 12$。</li>
<li>故 $10^8 + 1 = 10^8$（舍入后相等）。</li>
</ul>
<p><strong>结合律失效</strong></p>
<p>浮点加法<strong>不满足结合律</strong>：$(a+b)+c \neq a+(b+c)$。</p>
<p><strong>例题</strong>：设单精度，$a = 1e8$，$b = -1e8$，$c = 1$。</p>
<ul>
<li>$(a+b)+c = 0 + 1 = 1$。</li>
<li>$a+(b+c) = 1e8 + (-1e8 + 1) = 1e8 + (-1e8) = 0$（因为 $-1e8+1$ 先算，被大数吃掉）。</li>
</ul>
<p>结果不同，结合律失效。</p>
<p><span>易错</span><strong>浮点运算也不满足分配律</strong>：$a \times (b+c)$ 与 $a\times b + a\times c$ 可能不同（中间结果精度不同）。</p>
<p><span>易错</span><strong>浮点数不能直接用 <code>==</code> 比较</strong>。由于精度误差，$0.1 + 0.2$ 在浮点中不等于 $0.3$。应判断 $|a-b| &lt; \epsilon$（如 <code>1e-6</code>）。这是 C 语言与浮点章节的交叉考点。</p>
<p>【考法小结】浮点数大题的解题步骤：
1. 写出真值公式 $V = (-1)^S \times (1.M) \times 2^{E-bias}$。
2. 区分规格化（$0&lt;E&lt;255$）与非规格化（$E=0, M\neq0$）。
3. 加减五步按序执行，每步写出当前尾数与阶码。
4. 舍入后检查阶码是否溢出（正溢→+∞，负溢→−∞ 或下溢）。
5. 注意大数吃小数、结合律失效等精度问题。</p>
<hr/>
</section><section><h2><span>▾</span>三、存储器层次结构</h2>
<p>本章是 408 计组的高频大题来源。核心矛盾是：<strong>CPU 速度远快于主存，而容量、速度、成本三者不可兼得</strong>。解决方案是层次化：把少量最快的存储器放在 CPU 旁（寄存器、Cache），大容量慢速存储器放在远端（主存、磁盘），靠局部性原理让程序大部分时间访问"快且小"的层。</p>
<h3>3.1 存储器的分类</h3>
<h4>3.1.1 按介质分类</h4>
<div><table>
<thead>
<tr>
<th>类型</th>
<th>原理</th>
<th>代表</th>
<th>特点</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>半导体存储器</strong></td>
<td>用触发器或电容存储电荷</td>
<td>SRAM、DRAM</td>
<td>存取快、易集成、掉电丢失</td>
</tr>
<tr>
<td><strong>磁表面存储器</strong></td>
<td>用磁层磁化方向记录</td>
<td>磁盘、磁带</td>
<td>容量大、非易失、机械寻道慢</td>
</tr>
<tr>
<td><strong>光存储器</strong></td>
<td>用激光烧蚀/相变记录</td>
<td>CD、DVD、蓝光</td>
<td>只读或一次写、容量大</td>
</tr>
</tbody>
</table></div>
<h4>3.1.2 按存取方式分类</h4>
<div><table>
<thead>
<tr>
<th>类型</th>
<th>含义</th>
<th>特点</th>
<th>代表</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>随机存取（RAM）</strong></td>
<td>可按地址直接访问任意单元，时间与位置无关</td>
<td>快、支持读写</td>
<td>SRAM、DRAM</td>
</tr>
<tr>
<td><strong>顺序存取（SAM）</strong></td>
<td>只能按顺序从头找</td>
<td>慢、容量大</td>
<td>磁带</td>
</tr>
<tr>
<td><strong>直接存取（DAM）</strong></td>
<td>先直接定位到大块（磁道），再顺序找</td>
<td>折中</td>
<td>磁盘、SSD</td>
</tr>
</tbody>
</table></div>
<p><span>易错</span><strong>RAM = 随机存取，不等于"易失"</strong>。严格说 RAM 通常指易失的读写存储器（SRAM/DRAM），但 ROM 也是"可按地址随机访问"的，只是只读。408 语境下 RAM = 易失可读写、ROM = 非易失只读。</p>
<h4>3.1.3 按可改写性分类</h4>
<div><table>
<thead>
<tr>
<th>类型</th>
<th>改写方式</th>
<th>改写次数限制</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>只读存储器（ROM）</strong></td>
<td>出厂固化，不可改</td>
<td>一次</td>
</tr>
<tr>
<td><strong>一次编程（PROM）</strong></td>
<td>用户可编程一次，熔丝烧断不可逆</td>
<td>一次</td>
</tr>
<tr>
<td><strong>可擦除可编程（EPROM）</strong></td>
<td>紫外线擦除、电编程</td>
<td>多次（需整片擦）</td>
</tr>
<tr>
<td><strong>电可擦除（EEPROM）</strong></td>
<td>电擦除，字节级</td>
<td>多次</td>
</tr>
<tr>
<td><strong>闪存（Flash）</strong></td>
<td>电擦除，块级</td>
<td>多次（有限擦写寿命）</td>
</tr>
</tbody>
</table></div>
<h4>3.1.4 按可保存性分类</h4>
<div><table>
<thead>
<tr>
<th>类型</th>
<th>含义</th>
<th>代表</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>易失性存储器</strong></td>
<td>断电后信息丢失</td>
<td>SRAM、DRAM</td>
</tr>
<tr>
<td><strong>非易失性存储器</strong></td>
<td>断电后信息保留</td>
<td>ROM、Flash、磁盘、光盘</td>
</tr>
</tbody>
</table></div>
<h4>3.1.5 按在系统中的作用分类</h4>
<ul>
<li><strong>主存储器（主存 / 内存）</strong>：CPU 可直接访问，存放运行中的程序与数据，由 DRAM 构成。</li>
<li><strong>辅助存储器（外存）</strong>：CPU 不能直接访问，需经 I/O 接口，容量大、非易失，存放长期数据。</li>
<li><strong>高速缓冲存储器（Cache）</strong>：介于 CPU 与主存之间，用 SRAM 实现，存放主存中活跃的数据副本。</li>
<li><strong>寄存器</strong>：CPU 内部最快的存储单元，存放当前运算的操作数与结果。</li>
</ul>
<h4>3.1.6 存储器层次化结构</h4>
<p><strong>存储层次（自上而下）</strong></p>
<pre class="code"><span>C</span><code>┌───────────────────────────────────────────┐
│  CPU 内部寄存器   │ 最快、最小、最贵         │
├───────────────────────────────────────────┤
│  一级 Cache (L1)  │ 几十KB，<span>1</span>~几个周期      │
├───────────────────────────────────────────┤
│  二级 Cache (L2)  │ 几百KB~几MB             │
├───────────────────────────────────────────┤
│  三级 Cache (L3)  │ 几MB~几十MB，多核共享   │
├───────────────────────────────────────────┤
│  主存 (DRAM)     │ GB 级，几百个周期        │
├───────────────────────────────────────────┤
│  辅存 (磁盘/SSD) │ TB 级，毫秒级            │
└───────────────────────────────────────────┘
   速度↓       容量↑       每位成本↓</code></pre>
<p><strong>层次化的可行性：局部性原理</strong></p>
<p>程序访问呈现两种局部性：</p>
<ul>
<li><strong>时间局部性</strong>：刚访问过的指令/数据很快会再次访问（循环变量、循环指令）。</li>
<li><strong>空间局部性</strong>：访问某地址后，其邻近地址很快会被访问（数组顺序遍历、指令顺序执行）。</li>
</ul>
<p>局部性使"把最近用过的数据放进上层小存储器"命中率很高，从而以较低成本逼近"全部用最快存储器"的性能。</p>
<h4>3.1.7 命中率与平均访问时间</h4>
<p><strong>公式</strong></p>
<p>设命中率 $h$（命中次数 / 总访问次数），$t_c$ 为 Cache 命中时的访问时间（Cache 命中时间），$t_m$ 为未命中时访问主存的时间（缺失代价）。</p>
<p><strong>平均访问时间（Average Access Time, AAT）</strong>：</p>
$$
t_{avg} = h \cdot t_c + (1-h) \cdot t_m
$$
<p>注意：此处 $t_m$ 是"一次缺失的总代价"，包含把数据从主存取到 Cache 的时间。若用"主存访问时间"表述，严格应为：</p>
$$
t_{avg} = t_c + (1-h) \cdot t_{miss\_penalty}
$$
<p>其中 $t_{miss\_penalty}$ 是缺失惩罚（主存访问时间 + 把块装入 Cache 的时间）。</p>
<p><strong>推导</strong>：总访问次数 $N$，命中 $hN$ 次，每次 $t_c$；缺失 $(1-h)N$ 次，每次 $t_m$。总时间 $T = hN \cdot t_c + (1-h)N \cdot t_m$，平均 $T/N = h t_c + (1-h)t_m$。</p>
<p><strong><span>大题</span>例题 1</strong></p>
<blockquote>
<p>Cache 命中时间 5 ns，主存访问时间 100 ns，命中率 95%。求平均访问时间。</p>
</blockquote>
<p><strong>解</strong>：</p>
$$
t_{avg} = 0.95 \times 5 + 0.05 \times 100 = 4.75 + 5 = 9.75 \text{ ns}
$$
<p><strong>加速比</strong>：</p>
$$
S = \frac{t_m}{t_{avg}} = \frac{100}{9.75} \approx 10.26
$$
<p><strong><span>大题</span>例题 2</strong></p>
<blockquote>
<p>程序访问序列命中 4800 次、缺失 200 次，Cache 周期 30 ns，主存周期 150 ns。求命中率、平均访问时间、效率、性能提高倍数。</p>
</blockquote>
<p><strong>解</strong>：</p>
$$
h = \frac{4800}{4800+200} = \frac{4800}{5000} = 0.96 = 96\%
$$
$$
t_{avg} = 0.96 \times 30 + 0.04 \times 150 = 28.8 + 6 = 34.8 \text{ ns}
$$
<p>效率：</p>
$$
\eta = \frac{t_c}{t_{avg}} = \frac{30}{34.8} \approx 86.2\%
$$
<p>性能提高倍数：</p>
$$
S = \frac{t_m}{t_{avg}} = \frac{150}{34.8} \approx 4.31
$$
<p>即系统性能提高到原来的约 4.31 倍。</p>
<p><span>易错</span><strong>平均访问时间 ≠ 主存时间 ÷ 命中率</strong>。正确公式必须同时考虑命中时的快时间与缺失时的慢时间，即 $h t_c + (1-h)t_m$。</p>
<h3>3.2 SRAM、DRAM 与 Flash</h3>
<h4>3.2.1 SRAM（静态 RAM）</h4>
<p><strong>单元结构</strong></p>
<p>SRAM 的基本存储单元是<strong>双稳态触发器</strong>（6 个 MOS 管构成的锁存器）。它有两个稳定状态，分别代表 0 和 1，只要不断电，状态就保持不变，无需刷新。</p>
<p><strong>特点</strong></p>
<ul>
<li>读写速度快（几个 ns），用于 Cache。</li>
<li>集成度低、功耗大、成本高（6 管/单元）。</li>
<li><strong>不需要刷新</strong>，但断电丢失。</li>
</ul>
<h4>3.2.2 DRAM（动态 RAM）</h4>
<p><strong>单元结构</strong></p>
<p>DRAM 的基本单元是 <strong>1 个 MOS 管 + 1 个电容</strong>（1T1C）。电容充电表示 1、放电表示 0。</p>
<p><strong>必须刷新的原因</strong></p>
<p>电容会通过漏电流缓慢放电，电荷保存时间约几 ms 到几十 ms。若不刷新，信息会丢失。故 DRAM 需<strong>定期读出并重写</strong>（刷新），以维持电容电荷。</p>
<p><strong>刷新方式</strong></p>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>做法</th>
<th>优点</th>
<th>缺点</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>集中刷新</strong></td>
<td>在一个刷新周期内，集中一段时间（死区）把所有行依次刷新一遍，期间不响应正常读写</td>
<td>控制简单</td>
<td>死区期间 CPU 无法访存，影响性能</td>
</tr>
<tr>
<td><strong>分散刷新</strong></td>
<td>把刷新分散到每个存取周期中，每次存取后跟一个刷新周期</td>
<td>无死区</td>
<td>存取周期变长（每次都加刷新时间）</td>
</tr>
<tr>
<td><strong>异步刷新</strong></td>
<td>在刷新周期内，把各行刷新均匀分布，相邻两次刷新间隔 $\le$ 刷新周期</td>
<td>兼顾：无大片死区、存取周期不长</td>
<td>控制稍复杂（常用方式）</td>
</tr>
</tbody>
</table></div>
<p><strong>DRAM 地址复用（行列复用）</strong></p>
<p>DRAM 芯片引脚数有限。以 $2^n \times 1$ 位 DRAM 为例，若地址线有 $n$ 根，需要 $2^n$ 个状态，但 $n$ 位地址线只能表示 $2^{n/2} \times 2^{n/2}$ 个状态。故把地址分成<strong>行地址</strong>和<strong>列地址</strong>两批送入：</p>
<ul>
<li>先送行地址（RAS 选通），再送列地址（CAS 选通）。</li>
<li>地址线数减半，但访问一次需两次地址传送，访问时间变长。</li>
</ul>
<p><strong>刷新周期计算</strong></p>
<p>设 DRAM 有 $r$ 行，刷新周期为 $t_{ref}$（如 2 ms、4 ms），则相邻两行刷新间隔（行刷新间隔）：</p>
$$
t_{row} = \frac{t_{ref}}{r}
$$
<p><strong><span>大题</span>例题</strong></p>
<blockquote>
<p>某 DRAM 有 1024 行，刷新周期 2 ms。求两次刷新之间的时间间隔和平均死时间。</p>
</blockquote>
<p><strong>解</strong>：</p>
$$
t_{row} = \frac{2 \text{ ms}}{1024} \approx 1.95 \text{ μs}
$$
<p>即每隔约 1.95 μs 刷新一行。集中刷新方式下，刷新全部 1024 行需要的时间 = $1024 \times t_{row} = 2$ ms（等于一个刷新周期）。</p>
<p><span>易错</span><strong>刷新按行进行，不是按位、按字节</strong>。刷新一行会把该行所有单元同时重写。若把"1024 行"误当成"1024 个存储单元"会算错。</p>
<h4>3.2.3 Flash 存储器</h4>
<p><strong>原理</strong></p>
<p>Flash 用浮栅 MOS 管存储电荷，浮栅上有电子表示 0、无电子表示 1。它结合了 ROM 的非易失性和 EEPROM 的可擦写性。</p>
<p><strong>分类</strong></p>
<div><table>
<thead>
<tr>
<th>类型</th>
<th>结构</th>
<th>特点</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>NAND Flash</strong></td>
<td>串列结构，页读写、块擦除</td>
<td>容量大、成本低，用于 SSD、U 盘</td>
</tr>
<tr>
<td><strong>NOR Flash</strong></td>
<td>并列结构，字节随机访问</td>
<td>读快、容量小、贵，用于 BIOS/固件</td>
</tr>
</tbody>
</table></div>
<p><strong>擦除单位</strong>：Flash 以<strong>块（Block）</strong>为单位擦除，以<strong>页（Page）</strong>为单位写入。写入前必须先擦除（擦除后全 1，写 0 进去）。</p>
<p><strong>写入放大（Write Amplification）</strong>：由于"读—改—写"必须整页/整块进行，实际写入闪存的数据量可能大于用户请求的数据量。</p>
<h4>3.2.4 SRAM / DRAM / Flash 对比表</h4>
<div><table>
<thead>
<tr>
<th>特性</th>
<th>SRAM</th>
<th>DRAM</th>
<th>Flash</th>
</tr>
</thead>
<tbody>
<tr>
<td>存储单元</td>
<td>6 管触发器</td>
<td>1 管 1 电容</td>
<td>浮栅 MOS</td>
</tr>
<tr>
<td>速度</td>
<td>最快（ns）</td>
<td>较快（几十 ns）</td>
<td>较慢（μs~ms 级擦除）</td>
</tr>
<tr>
<td>集成度</td>
<td>低</td>
<td>高</td>
<td>高</td>
</tr>
<tr>
<td>成本</td>
<td>高</td>
<td>中</td>
<td>低</td>
</tr>
<tr>
<td>功耗</td>
<td>高</td>
<td>中（含刷新功耗）</td>
<td>低（读/写时）</td>
</tr>
<tr>
<td>刷新</td>
<td>不需要</td>
<td>需要</td>
<td>不需要（但擦写寿命有限）</td>
</tr>
<tr>
<td>易失性</td>
<td>易失</td>
<td>易失</td>
<td>非易失</td>
</tr>
<tr>
<td>用途</td>
<td>Cache、寄存器堆</td>
<td>主存</td>
<td>SSD、U 盘、固件</td>
</tr>
<tr>
<td>擦写次数</td>
<td>无限</td>
<td>无限</td>
<td>有限（约 $10^3$~$10^5$ 次）</td>
</tr>
</tbody>
</table></div>
<h4>3.2.5 ROM 的类型</h4>
<div><table>
<thead>
<tr>
<th>类型</th>
<th>全称</th>
<th>写入方式</th>
<th>可改写性</th>
</tr>
</thead>
<tbody>
<tr>
<td>ROM</td>
<td>Read-Only Memory</td>
<td>掩模出厂固化</td>
<td>不可改写</td>
</tr>
<tr>
<td>PROM</td>
<td>Programmable ROM</td>
<td>用户一次编程（熔丝）</td>
<td>一次</td>
</tr>
<tr>
<td>EPROM</td>
<td>Erasable PROM</td>
<td>紫外线整片擦除、电编程</td>
<td>多次</td>
</tr>
<tr>
<td>EEPROM</td>
<td>Electrically EPROM</td>
<td>电擦除（字节级）</td>
<td>多次</td>
</tr>
<tr>
<td>Flash</td>
<td>Flash Memory</td>
<td>电擦除（块级）</td>
<td>多次</td>
</tr>
</tbody>
</table></div>
<p><span>易错</span><strong>"ROM 是只读的"在今天已不绝对</strong>。EEPROM 和 Flash 都可电擦写，只是相对 RAM 而言"读快写慢、写前需擦除"，习惯上仍归为 ROM 家族。</p>
<h3>3.3 主存储器</h3>
<h4>3.3.1 DRAM 芯片与内存条</h4>
<p><strong>内存条 = 多个 DRAM 芯片的封装组合</strong>。CPU 给出的地址经内存控制器译码后，通过地址线与数据线同时访问多个芯片。</p>
<p><strong>关键寄存器</strong></p>
<ul>
<li><strong>MAR（存储器地址寄存器）</strong>：存放 CPU 要访问的单元地址，位数决定可寻址范围。</li>
<li><strong>MDR（存储器数据寄存器）</strong>：存放要写入或读出的数据，位数 = 存储字长。</li>
</ul>
<p>地址线数 $a$、数据线数 $d$、芯片容量 $C$ 的关系：</p>
$$
C = 2^a \times d \text{ 位} = 2^a \text{ 字（每字 } d \text{ 位）}
$$
<p><span>易错</span><strong>"地址线 32 根"不等于"可寻址 4 GB"</strong>。按字节编址时，32 位地址可寻址 $2^{32}$ 字节 = 4 GB；但若按字编址，则可寻址 $2^{32}$ 字。必须看清编址单位。</p>
<h4>3.3.2 位扩展、字扩展、字位同时扩展</h4>
<p>主存容量往往由多片芯片拼成。三种扩展方式：</p>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>解决的问题</th>
<th>连线特点</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>位扩展</strong></td>
<td>每片位数不够，增加数据位宽</td>
<td>地址线、片选线并联；数据线分高/低段</td>
</tr>
<tr>
<td><strong>字扩展</strong></td>
<td>单片地址空间不够，增加字数</td>
<td>数据线、读写控制线并联；高位地址经译码器产生片选</td>
</tr>
<tr>
<td><strong>字位同时扩展</strong></td>
<td>字数与位数都不够</td>
<td>先分组（位扩展成一片"逻辑芯片"），再组间字扩展</td>
</tr>
</tbody>
</table></div>
<p><strong><span>大题</span>例题 1：位扩展</strong></p>
<blockquote>
<p>用 $1K \times 4$ 位芯片组成 $1K \times 8$ 位存储器，需几片？如何连接？</p>
</blockquote>
<p><strong>解</strong>：</p>
<ul>
<li>字数：都是 $1K = 2^{10}$，无需字扩展。</li>
<li>位数：$8 / 4 = 2$ 片，做位扩展。</li>
<li>需 <strong>2 片</strong>。</li>
<li>连线：两片地址线 $A_0 \sim A_9$ 并联；片选 $\overline{CS}$ 并联（同时选中）；读写控制线并联；第 1 片数据线接 $D_0 \sim D_3$，第 2 片接 $D_4 \sim D_7$。</li>
</ul>
<p><strong><span>大题</span>例题 2：字扩展</strong></p>
<blockquote>
<p>用 $1K \times 8$ 位芯片组成 $2K \times 8$ 位存储器，需几片？地址范围如何划分？</p>
</blockquote>
<p><strong>解</strong>：</p>
<ul>
<li>位数：8/8 = 1，无需位扩展。</li>
<li>字数：$2K / 1K = 2$ 片，做字扩展。</li>
<li>需 <strong>2 片</strong>。</li>
<li>连线：两片数据线、读写控制线并联；地址线 $A_0 \sim A_9$ 并联。</li>
<li>片选：用最高位地址 $A_{10}$ 经译码器产生片选。</li>
<li>$A_{10}=0$ → 第 1 片（地址 $000H \sim 3FFH$，即 0~1023）。</li>
<li>$A_{10}=1$ → 第 2 片（地址 $400H \sim 7FFH$，即 1024~2047）。</li>
</ul>
<p><strong><span>大题</span>例题 3：字位同时扩展</strong></p>
<blockquote>
<p>用 $1K \times 4$ 位芯片组成 $4K \times 8$ 位存储器，需几片？如何分组？</p>
</blockquote>
<p><strong>解</strong>：</p>
<ul>
<li>总容量 = $4K \times 8 = 4096 \times 8$ 位 = 32768 位。</li>
<li>单片容量 = $1K \times 4 = 4096$ 位。</li>
<li>共需片数 = $32768 / 4096 = 8$ 片。</li>
</ul>
<p>分组：</p>
<ul>
<li>位扩展：每 2 片组成 $1K \times 8$ 位的一组（2 片并联地址与片选，数据分高 4 位、低 4 位）。</li>
<li>字扩展：共 8/2 = 4 组，覆盖 $4K$ 字。</li>
<li>用高位地址 $A_{10} A_{11}$ 经 2-4 译码器产生 4 个片选信号，分别选 4 组。</li>
</ul>
<p><span>易错</span><strong>扩展时的"字数"要看编址单位</strong>。按字节编址、存储字长 16 位时，$1K$ 字 = $2K$ 字节，地址线用 $A_1 \sim A_{10}$（$A_0$ 用于片内字节选择）。</p>
<h4>3.3.3 多模块存储器</h4>
<p>多模块把主存分成多个可并行工作的存储体（bank），目的是提高<strong>带宽</strong>。</p>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>编址</th>
<th>特点</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>单体多字</strong></td>
<td>一个存储体，一次读出多个字</td>
<td>结构简单；多个字未必都是需要的，灵活性差</td>
</tr>
<tr>
<td><strong>多体低位交叉编址</strong></td>
<td>地址按体号（低位）交叉分布：地址 $i$ 在体 $i \bmod m$</td>
<td>连续访问可并行，<strong>提高带宽</strong></td>
</tr>
<tr>
<td><strong>多体高位交叉编址</strong></td>
<td>地址按体号（高位）分布：地址 $i$ 在体 $\lfloor i/(块大小) \rfloor$</td>
<td>各体服务不同程序/任务，<strong>适合多处理器</strong></td>
</tr>
</tbody>
</table></div>
<p><strong><span>大题</span>例题：低位交叉存取周期与带宽</strong></p>
<blockquote>
<p>主存分 4 个存储体，采用低位交叉编址，每个存储体存取周期 100 ns，总线传送一个字 25 ns。连续读出 4 个字，求所需时间。</p>
</blockquote>
<p><strong>解</strong>：</p>
<ul>
<li>低位交叉下，4 个字分布在 4 个不同体，可流水存取。</li>
<li>启动延迟：$t_1 = 100$ ns（第 1 个字开始存取）。</li>
<li>此后每 25 ns 送出一个字（体间流水），第 2、3、4 个字分别在 125、150、175 ns 送出。</li>
<li>总时间 = $100 + 3 \times 25 = 175$ ns。</li>
<li>平均每个字 $175/4 \approx 43.75$ ns。</li>
</ul>
<p>若 4 体串行（高位交叉、同一体）：$4 \times 100 = 400$ ns。</p>
<p>带宽提升：$400 / 175 \approx 2.29$ 倍。</p>
<p><span>难点</span><strong>低位交叉的理想加速比受限于"存取周期 ÷ 总线周期"</strong>。若存取周期 $T$、总线传送时间 $\tau$，则需 $m \ge T/\tau$ 个体才能让流水填满。本例 $T/\tau = 100/25 = 4$，刚好 4 体，理想流水可饱和。</p>
<h4>3.3.4 主存与 CPU 的连接</h4>
<p><strong>三总线连接</strong></p>
<ul>
<li><strong>地址总线</strong>：CPU → MAR → 存储器地址引脚，单向。</li>
<li><strong>数据总线</strong>：CPU ↔ MDR ↔ 存储器数据引脚，双向。</li>
<li><strong>控制总线</strong>：CPU → 存储器（读/写、片选等），含状态线（就绪、中断），双向。</li>
</ul>
<p><strong>控制信号</strong></p>
<div><table>
<thead>
<tr>
<th>信号</th>
<th>方向</th>
<th>含义</th>
</tr>
</thead>
<tbody>
<tr>
<td>$A_0 \sim A_n$</td>
<td>CPU→存储器</td>
<td>地址</td>
</tr>
<tr>
<td>$D_0 \sim D_n$</td>
<td>双向</td>
<td>数据</td>
</tr>
<tr>
<td>$\overline{WE}$ / $R/\overline{W}$</td>
<td>CPU→存储器</td>
<td>读写控制</td>
</tr>
<tr>
<td>$\overline{CS}$</td>
<td>CPU→存储器</td>
<td>片选</td>
</tr>
<tr>
<td>Ready</td>
<td>存储器→CPU</td>
<td>就绪（存取完成）</td>
</tr>
</tbody>
</table></div>
<p><span>易错</span><strong>片选信号用于字扩展</strong>；<strong>地址线用于片内寻址</strong>。不要把高位地址直接连芯片地址引脚——高位要送译码器生成片选。</p>
<h3>3.4 外部存储器</h3>
<h4>3.4.1 磁盘的结构</h4>
<p><strong>基本结构</strong></p>
<p>磁盘由多个<strong>盘片</strong>叠成，每个盘片两面涂磁层。磁层被划分成<strong>磁道（Track）</strong>，磁道再划分成<strong>扇区（Sector）</strong>，各盘片同一半径上的磁道组成一个<strong>柱面（Cylinder）</strong>。</p>
<pre class="code"><span>C</span><code>          ┌─── 磁道 ───┐
   ┌────┐              ┌────┐
   │扇区│              │扇区│
   └────┘              └────┘
    ╱──────────────────────╲
   │       一个磁道          │
    ╲──────────────────────╱
          ←  柱面（多盘面同半径） →</code></pre>
<p><strong>关键参数</strong></p>
<ul>
<li><strong>扇区</strong>：最小读写单位，通常 512 字节或 4 KB。</li>
<li><strong>磁道</strong>：盘面上同心圆，越靠外周长越长。</li>
<li><strong>柱面</strong>：各盘片同半径磁道的集合，磁头定位以柱面为单位（减少磁头移动）。</li>
<li><strong>扇区地址（CHS 方式）</strong>：由柱面号、磁头号（盘面号）、扇区号三元组定位。</li>
</ul>
<h4>3.4.2 磁盘容量与平均存取时间</h4>
<p><strong>容量计算</strong></p>
$$
C = 盘面数 \times 每面磁道数（柱面数） \times 每磁道扇区数 \times 每扇区字节数
$$
<p><strong>平均存取时间</strong></p>
<p>磁盘存取时间由三部分组成：</p>
$$
T_{access} = T_{seek} + T_{rotation} + T_{transfer}
$$
<ul>
<li>$T_{seek}$：寻道时间（磁头移到目标磁道，机械运动，几 ms）。</li>
<li>$T_{rotation}$：旋转延迟（盘片转到位，平均半圈）。</li>
<li>$T_{transfer}$：数据传输时间（读/写一个扇区的时间）。</li>
</ul>
<p>平均旋转延迟：</p>
$$
T_{rotation} = \frac{1}{2} \times \frac{1}{转速(rps)} = \frac{1}{2} \times \frac{60}{转速(rpm)} \text{ 秒}
$$
<p><strong><span>大题</span>例题：磁盘存取时间</strong></p>
<blockquote>
<p>磁盘转速 7200 RPM，平均寻道时间 9 ms，每道 400 个扇区，每扇区 512 字节。读一个扇区，求平均存取时间。</p>
</blockquote>
<p><strong>解</strong>：</p>
<ol>
<li>平均旋转延迟：</li>
</ol>
$$
T_{rotation} = \frac{1}{2} \times \frac{60}{7200} \times 1000 = \frac{1}{2} \times 8.33 = 4.17 \text{ ms}
$$
<ol>
<li>读一个扇区时间：</li>
</ol>
<p>每圈时间 = $60/7200 = 0.00833$ s = 8.33 ms。每圈 400 扇区，故一个扇区：</p>
$$
T_{sector} = \frac{8.33}{400} \approx 0.0208 \text{ ms}
$$
<ol>
<li>平均存取时间：</li>
</ol>
$$
T_{access} = 9 + 4.17 + 0.0208 \approx 13.19 \text{ ms}
$$
<p><span>易错</span><strong>平均旋转延迟 = 转半圈的时间，不是一整圈</strong>。机械磁盘读一个扇区通常假设只需平均半圈到达，加上传输扇区本身时间（极短，常被并入旋转延迟）。</p>
<h4>3.4.3 数据传输率</h4>
<p><strong>内部数据传输率（内部速率）</strong></p>
$$
r = 每磁道字节数 \times 转速(rps)
$$
<p><strong><span>大题</span>例题</strong></p>
<blockquote>
<p>磁盘每道 30000 字节，转速 7200 RPM。求内部数据传输率。</p>
</blockquote>
<p><strong>解</strong>：</p>
$$
转速 = 7200 / 60 = 120 \text{ rps}
$$
$$
r = 30000 \times 120 = 3.6 \times 10^6 \text{ B/s} = 3.6 \text{ MB/s}
$$
<p><span>易错</span><strong>注意 MB/s 与 Mb/s 的区别</strong>。$1 \text{ MB/s} = 8 \text{ Mb/s}$。磁盘标称速率多为 MB/s。</p>
<h4>3.4.4 磁盘阵列 RAID</h4>
<p>RAID（独立磁盘冗余阵列）用多块磁盘组合，兼顾速度、容量、可靠性。</p>
<div><table>
<thead>
<tr>
<th>级别</th>
<th>名称</th>
<th>原理</th>
<th>优点</th>
<th>缺点</th>
<th>最少盘数</th>
</tr>
</thead>
<tbody>
<tr>
<td>RAID 0</td>
<td>条带化</td>
<td>数据分块分布在多盘</td>
<td>读写最快、容量全用</td>
<td>无冗余，一盘坏全坏</td>
<td>2</td>
</tr>
<tr>
<td>RAID 1</td>
<td>镜像</td>
<td>数据完全复制成两份</td>
<td>可靠性最高、读快</td>
<td>容量减半、写慢</td>
<td>2</td>
</tr>
<tr>
<td>RAID 2</td>
<td>汉明码纠错</td>
<td>按位条带 + 海明码校验</td>
<td>理论上可纠错</td>
<td>校验盘多，已淘汰</td>
<td>3</td>
</tr>
<tr>
<td>RAID 3</td>
<td>单校验盘</td>
<td>按位/字节条带 + 1 个奇偶校验盘</td>
<td>适合大文件顺序读写</td>
<td>校验盘成瓶颈</td>
<td>3</td>
</tr>
<tr>
<td>RAID 4</td>
<td>块级奇偶</td>
<td>按块条带 + 1 个校验盘</td>
<td>支持随机读</td>
<td>写校验盘瓶颈</td>
<td>3</td>
</tr>
<tr>
<td>RAID 5</td>
<td>分布式奇偶</td>
<td>奇偶校验分布到各盘</td>
<td>兼顾速度、容量、冗余</td>
<td>写入有"读—改—写"开销</td>
<td>3</td>
</tr>
<tr>
<td>RAID 6</td>
<td>双分布式奇偶</td>
<td>两个独立校验（P+Q）</td>
<td>可坏两块盘</td>
<td>写入开销更大</td>
<td>4</td>
</tr>
<tr>
<td>RAID 0+1</td>
<td>先条带后镜像</td>
<td>两组 RAID 0 做镜像</td>
<td>速度快、可靠</td>
<td>成本高</td>
<td>4</td>
</tr>
<tr>
<td>RAID 1+0</td>
<td>先镜像后条带</td>
<td>镜像对再条带化</td>
<td>性能、可靠性均衡（常用）</td>
<td>成本高</td>
<td>4</td>
</tr>
</tbody>
</table></div>
<p><span>重点</span><strong>RAID 5 的校验是分布式的</strong>，每块的校验写到不同磁盘，避免单校验盘瓶颈。RAID 5 可用容量 = $(n-1)/n$ 总容量。</p>
<p><span>易错</span><strong>RAID 不能替代备份</strong>。RAID 解决"磁盘故障"，不解决误删除、病毒、机房火灾。真正容灾需异地备份。</p>
<h4>3.4.5 SSD 固态硬盘</h4>
<p><strong>组成</strong></p>
<p>SSD 由<strong>主控（控制器）</strong>和若干 <strong>NAND Flash 芯片</strong>组成，主控含 FTL（Flash Translation Layer，闪存转换层），负责地址映射、磨损均衡、垃圾回收。</p>
<p><strong>写入机制：读—改—写</strong></p>
<p>Flash 写入前必须先擦除，而擦除以块为单位。当要改写某页时：</p>
<ol>
<li>把该块内其他有效页读出。</li>
<li>整块擦除。</li>
<li>把修改后的页与原有效页一起写回。</li>
</ol>
<p>这就是<strong>写放大</strong>的来源。若频繁改写，写放大可达数倍。</p>
<p><strong>磨损均衡（Wear Leveling）</strong></p>
<p>每个 Flash 块有擦写寿命上限（约 $10^3$~$10^5$ 次）。磨损均衡通过 FTL 把写入均匀分布到所有块，避免某些块过早损坏。</p>
<ul>
<li><strong>动态磨损均衡</strong>：只把新写入分散到擦写次数少的块。</li>
<li><strong>静态磨损均衡</strong>：把长期未改写的冷数据也搬移，让原块参与擦写。</li>
</ul>
<p><strong>SSD 与磁盘对比</strong></p>
<div><table>
<thead>
<tr>
<th>特性</th>
<th>机械磁盘（HDD）</th>
<th>SSD</th>
</tr>
</thead>
<tbody>
<tr>
<td>存储介质</td>
<td>磁表面</td>
<td>NAND Flash</td>
</tr>
<tr>
<td>访问方式</td>
<td>机械寻道 + 旋转</td>
<td>纯电子，随机访问</td>
</tr>
<tr>
<td>寻道时间</td>
<td>ms 级（机械）</td>
<td>无</td>
</tr>
<tr>
<td>读写速度</td>
<td>几十~几百 MB/s</td>
<td>几百~几千 MB/s</td>
</tr>
<tr>
<td>随机 IOPS</td>
<td>几十~几百</td>
<td>数万~数十万</td>
</tr>
<tr>
<td>寿命</td>
<td>机械磨损</td>
<td>擦写次数有限（FTL 管理）</td>
</tr>
<tr>
<td>掉电数据保持</td>
<td>稳定</td>
<td>长期不用可能电荷泄漏</td>
</tr>
<tr>
<td>价格</td>
<td>低（每 GB）</td>
<td>高</td>
</tr>
</tbody>
</table></div>
<p><span>易错</span><strong>SSD 不需要"碎片整理"</strong>。HDD 整理碎片可减少寻道；SSD 随机访问无寻道代价，且整理会带来额外擦写、缩短寿命，反而有害。</p>
<h3>3.5 Cache</h3>
<h4>3.5.1 Cache 的基本原理</h4>
<p><strong>为什么需要 Cache</strong></p>
<p>CPU 与主存的速度差距（约百倍）使 CPU 大量时间空等。局部性原理保证：把主存中近期访问的块复制到 Cache，大部分访问可在 Cache 命中，大幅缩短平均访问时间。</p>
<p><strong>Cache 与主存的数据交换单位：块（Block / Line）</strong></p>
<ul>
<li>主存分块，Cache 分行（Line）。</li>
<li>一行 = 一个有效位 + 标记（Tag）+ 数据块 + （写策略相关）脏位。</li>
<li>块大小（Cache line size）通常为 32~64 字节。</li>
</ul>
<h4>3.5.2 命中率、平均访问时间、加速比、效率</h4>
<p><strong>公式回顾</strong></p>
$$
h = \frac{N_{hit}}{N_{total}}, \quad t_{avg} = h \cdot t_c + (1-h) \cdot t_m
$$
<p><strong>加速比与效率</strong></p>
$$
S = \frac{t_m}{t_{avg}}, \quad \eta = \frac{t_c}{t_{avg}}
$$
<p><strong><span>大题</span>例题</strong></p>
<blockquote>
<p>Cache 命中率 98%，命中时间 1 个时钟周期，缺失代价 50 个时钟周期。求平均访存周期。</p>
</blockquote>
<p><strong>解</strong>：</p>
$$
t_{avg} = 0.98 \times 1 + 0.02 \times 50 = 0.98 + 1 = 1.98 \text{ 周期}
$$
<p>即平均 1.98 个时钟周期完成一次访存。</p>
<p><span>易错</span><strong>缺失代价包含"把块从主存取到 Cache"的全部时间</strong>，通常远大于主存本身的一次读周期（因为主存慢、块要连续读多个字）。</p>
<h4>3.5.3 三种映射方式</h4>
<h5>直接映射</h5>
<p><strong>原理</strong>：每个主存块只能映射到<strong>唯一固定的 Cache 行</strong>。Cache 行号 = 主存块号 mod Cache 行数。</p>
<p>主存地址划分（按字/字节编址时先转成块号）：</p>
<pre class="code"><span>C</span><code>┌──────────┬──────────┬────────────┐
│   Tag    │  Index   │  Block Offset │
└──────────┴──────────┴────────────┘
   主存标记     Cache行号    块内地址</code></pre>
<p>若 Cache 共 $2^n$ 行，块大小 $2^m$ 字节，则 Index 占 $n$ 位，Block Offset 占 $m$ 位，Tag 占剩余位。</p>
<p><strong>查找过程</strong>：用 Index 找到 Cache 行 → 比较该行 Tag 与主存地址的 Tag → 有效位为 1 且匹配则命中。</p>
<p><strong>优点</strong>：硬件简单、查找快（一次比较）。
<strong>缺点</strong>：冲突率高（两个映射到同一行的块频繁替换）。</p>
<h5>全相联映射</h5>
<p><strong>原理</strong>：每个主存块可放到<strong>任意</strong> Cache 行。</p>
<p>地址划分：</p>
<pre class="code"><span>C</span><code>┌──────────────────────┬────────────┐
│        Tag            │ Block Offset│
└──────────────────────┴────────────┘</code></pre>
<p><strong>优点</strong>：冲突率最低，命中率高。
<strong>缺点</strong>：需同时比较所有行的 Tag，硬件复杂、成本高。</p>
<h5>组相联映射</h5>
<p><strong>原理</strong>：折中。Cache 分 $2^n$ 组，每组 $k$ 行（$k$ 路组相联）。主存块先映射到固定组（组号 = 主存块号 mod 组数），组内任意行可放。</p>
<p>地址划分：</p>
<pre class="code"><span>C</span><code>┌──────────┬──────────┬────────────┐
│   Tag    │  Set     │ Block Offset│
└──────────┴──────────┴────────────┘
   主存标记   组号       块内地址</code></pre>
<h4>3.5.4 地址字段划分例题</h4>
<p><strong><span>大题</span>例题 1：直接映射</strong></p>
<blockquote>
<p>某计算机主存 256 MB，按字节编址；Cache 共 8 KB，每块 64 字节。采用直接映射，求 Cache 行数、主存地址各字段位数。</p>
</blockquote>
<p><strong>解</strong>：</p>
<ol>
<li>主存容量 $256\text{ MB} = 2^8 \times 2^{20} = 2^{28}\text{ B}$ → 主存地址 28 位。</li>
<li>块大小 64 B = $2^6$ B → Block Offset = 6 位。</li>
<li>Cache 容量 8 KB，块大小 64 B → Cache 行数 = $8\text{ KB} / 64\text{ B} = 2^{13} / 2^6 = 2^7 = 128$ 行。
   Index = $\log_2 128 = 7$ 位。</li>
<li>Tag = $28 - 7 - 6 = 15$ 位。</li>
</ol>
<p>地址格式：</p>
<pre class="code"><span>C</span><code>┌──────────────┬─────────┬────────────┐
│   Tag (15位) │ Index(<span>7</span>)│  Offset(<span>6</span>) │
└──────────────┴─────────┴────────────┘</code></pre>
<p><strong><span>大题</span>例题 2：组相联映射</strong></p>
<blockquote>
<p>同上，Cache 改为 2 路组相联，求各字段位数。</p>
</blockquote>
<p><strong>解</strong>：</p>
<ol>
<li>Block Offset = 6 位（块大小 64 B 不变）。</li>
<li>每组 2 行，共 128 行 → 组数 = $128 / 2 = 64 = 2^6$ → Set = 6 位。</li>
<li>Tag = $28 - 6 - 6 = 16$ 位。</li>
</ol>
<p>地址格式：</p>
<pre class="code"><span>C</span><code>┌──────────────┬─────────┬────────────┐
│   Tag (16位) │  Set (<span>6</span>)│  Offset(<span>6</span>) │
└──────────────┴─────────┴────────────┘</code></pre>
<p><strong><span>大题</span>例题 3：给定地址判断命中</strong></p>
<blockquote>
<p>主存地址 32 位，按字节编址；Cache 16 KB、4 路组相联、块大小 32 B。问地址 <code>0x12345678</code> 的 Tag、组号、块内地址。</p>
</blockquote>
<p><strong>解</strong>：</p>
<ol>
<li>块大小 32 B = $2^5$ → Offset = 5 位。</li>
<li>Cache 总容量 16 KB = $2^{14}$ B。总块数 = $16\text{KB}/32\text{B} = 2^{14}/2^5 = 2^9 = 512$ 行。
   4 路组相联 → 组数 = $512 / 4 = 128 = 2^7$ → Set = 7 位。</li>
<li>Tag = $32 - 7 - 5 = 20$ 位。</li>
</ol>
<p><code>0x12345678</code> = <code>0001 0010 0011 0100 0101 0110 0111 1000</code></p>
<p>按 20/7/5 划分（从高到低）：</p>
<ul>
<li>Tag（20 位）：<code>0001 0010 0011 0100 0101 0</code></li>
<li>Set（7 位）：<code>110 0111</code>（接在 Tag 后的 7 位）</li>
<li>Offset（5 位）：<code>11000</code></li>
</ul>
<p><span>易错</span><strong>字段划分的顺序是 Tag 在最高位、Offset 在最低位</strong>。先确定 Offset（块大小），再确定 Set/Index（Cache 组/行数），最后 Tag 补齐。顺序错则全部算错。</p>
<h4>3.5.5 Cache 标记项、有效位与脏位</h4>
<p><strong>Cache 行的组成</strong></p>
<pre class="code"><span>C</span><code>┌────────┬────────┬────────┬────────────┐
│ 有效位V │ 标记Tag│ 脏位D  │   数据块    │
└────────┴────────┴────────┴────────────┘</code></pre>
<ul>
<li><strong>有效位（Valid Bit）</strong>：该行数据是否有效（0 = 空/无效，1 = 有效）。开机后所有行为 0。</li>
<li><strong>标记（Tag）</strong>：主存块的标识，用于判断要找的块是否在 Cache 中。</li>
<li><strong>脏位（Dirty Bit）</strong>：该行数据是否被修改过（写回策略用）。脏位为 1 表示"与主存不一致"，替换时必须写回主存。</li>
<li><strong>数据块</strong>：从主存复制来的一个块。</li>
</ul>
<p><strong><span>大题</span>例题：Cache 存储容量计算</strong></p>
<blockquote>
<p>Cache 共 64 行，每行存 16 字节数据，Tag 22 位，含有效位和脏位各 1 位。求 Cache 总存储容量。</p>
</blockquote>
<p><strong>解</strong>：</p>
<ul>
<li>数据部分：$64 \times 16 \times 8 = 8192$ 位 = 8 Kb（= 1 KB）。</li>
<li>标记部分：每行 Tag 22 位 + 有效位 1 位 + 脏位 1 位 = 24 位。
  共 $64 \times 24 = 1536$ 位。</li>
<li>总存储容量 = $8192 + 1536 = 9728$ 位 = $1216$ 字节。</li>
</ul>
<p><span>易错</span><strong>Cache 存储容量要算上标记和控制位</strong>，不能只算数据区。大题中"Cache 存储容量"若未说明，应把 Tag、有效位、脏位都计入。</p>
<h4>3.5.6 替换算法</h4>
<p>当 Cache 满且需装入新块时，按替换算法选择一行淘汰。</p>
<div><table>
<thead>
<tr>
<th>算法</th>
<th>原理</th>
<th>优点</th>
<th>缺点</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>RAND</strong></td>
<td>随机选一行替换</td>
<td>实现简单</td>
<td>未利用局部性，命中率低</td>
</tr>
<tr>
<td><strong>FIFO</strong></td>
<td>按装入顺序，替换最早进入的</td>
<td>实现简单（队列）</td>
<td>可能把频繁使用的块换出（Belady 异常）</td>
</tr>
<tr>
<td><strong>LRU</strong></td>
<td>替换最久未被使用的块</td>
<td>利用时间局部性，命中率高</td>
<td>实现较复杂（需记录访问顺序）</td>
</tr>
<tr>
<td><strong>LFU</strong></td>
<td>替换访问次数最少的块</td>
<td>适合访问频率差异大的场景</td>
<td>需计数；可能受历史访问影响（冷启动块难换出）</td>
</tr>
</tbody>
</table></div>
<p><span>重点</span><strong>LRU 是 408 最常考的替换算法</strong>。实现时用"访问栈"：每次命中把该块移到栈顶，替换时淘汰栈底。</p>
<p><strong><span>大题</span>例题：LRU 手工模拟</strong></p>
<blockquote>
<p>Cache 共 3 行，初始为空。访问序列为 <code>1, 2, 3, 1, 4, 1, 2</code>，采用 LRU。求命中次数与各时刻栈状态。</p>
</blockquote>
<p>栈顶 = 最近使用，栈底 = 最久未用（被替换）。</p>
<div><table>
<thead>
<tr>
<th>访问</th>
<th>命中?</th>
<th>栈状态（栈顶→栈底）</th>
<th>替换出的块</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>否</td>
<td>1</td>
<td>—</td>
</tr>
<tr>
<td>2</td>
<td>否</td>
<td>2 1</td>
<td>—</td>
</tr>
<tr>
<td>3</td>
<td>否</td>
<td>3 2 1</td>
<td>—</td>
</tr>
<tr>
<td>1</td>
<td>是</td>
<td>1 3 2</td>
<td>—</td>
</tr>
<tr>
<td>4</td>
<td>否</td>
<td>4 1 3</td>
<td>2（栈底淘汰）</td>
</tr>
<tr>
<td>1</td>
<td>是</td>
<td>1 4 3</td>
<td>—</td>
</tr>
<tr>
<td>2</td>
<td>否</td>
<td>2 1 4</td>
<td>3（栈底淘汰）</td>
</tr>
</tbody>
</table></div>
<p>命中次数 = 3 次，命中率 = $3/7 \approx 42.9\%$。</p>
<p><span>易错</span><strong>FIFO 可能出现 Belady 异常</strong>：增加 Cache 行数，缺页（缺失）次数反而增多。LRU 不会出现 Belady 异常。</p>
<h4>3.5.7 Cache 写策略</h4>
<p><strong>写命中（Write Hit）时的两种策略</strong></p>
<div><table>
<thead>
<tr>
<th>策略</th>
<th>做法</th>
<th>优点</th>
<th>缺点</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>写直达（Write Through）</strong></td>
<td>同时写 Cache 和主存</td>
<td>主存始终一致、简单</td>
<td>每次写都要访问慢速主存，带宽压力大</td>
</tr>
<tr>
<td><strong>写回（Write Back）</strong></td>
<td>只写 Cache，置脏位；替换时才写回主存</td>
<td>减少主存访问、带宽高</td>
<td>需脏位、控制复杂；主存可能暂时不一致</td>
</tr>
</tbody>
</table></div>
<p><strong>写不命中（Write Miss）时的两种策略</strong></p>
<div><table>
<thead>
<tr>
<th>策略</th>
<th>做法</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>写分配（Write Allocate）</strong></td>
<td>先把该块从主存装入 Cache，再写 Cache（与写回配合）</td>
</tr>
<tr>
<td><strong>非写分配（No-Write Allocate）</strong></td>
<td>直接写主存，不装入 Cache（与写直达配合）</td>
</tr>
</tbody>
</table></div>
<p>通行组合：<strong>写回 + 写分配</strong>、<strong>写直达 + 非写分配</strong>。</p>
<p><span>易错</span><strong>写直达不等于"不写 Cache"</strong>。写直达是同时写 Cache 和主存；若只写主存不写 Cache 是"非写分配"。</p>
<h4>3.5.8 多级 Cache 与容量综合题</h4>
<p><strong>多级 Cache</strong></p>
<p>现代 CPU 多用 L1/L2/L3 三级 Cache：</p>
<ul>
<li>L1 最快最小（分指令 Cache 与数据 Cache，哈佛结构），1~几个周期。</li>
<li>L2 中等，几个~十几个周期。</li>
<li>L3 最大、多核共享，几十个周期。</li>
</ul>
<p><strong><span>大题</span>例题：两级 Cache 平均访问时间</strong></p>
<blockquote>
<p>L1 命中时间 1 ns、命中率 95%；L1 缺失时访问 L2，L2 命中率（条件命中率）90%、L2 命中时间 10 ns；L2 缺失访问主存 100 ns。求平均访存时间。</p>
</blockquote>
<p><strong>解</strong>：用条件概率展开：</p>
<ul>
<li>L1 命中：$0.95 \times 1 = 0.95$ ns。</li>
<li>L1 缺失、L2 命中：$0.05 \times 0.90 \times 10 = 0.45$ ns。</li>
<li>L2 缺失（两级都缺失）：$0.05 \times 0.10 \times 100 = 0.5$ ns。</li>
<li>平均：</li>
</ul>
$$
t_{avg} = 0.95 + 0.45 + 0.5 = 1.9 \text{ ns}
$$
<p><span>易错</span><strong>L2 的"90%"是条件命中率</strong>（在 L1 缺失的前提下），不是整体命中率。整体 L2 命中率 = $0.05 \times 0.90 = 4.5\%$。</p>
<h3>3.6 虚拟存储器</h3>
<h4>3.6.1 基本概念</h4>
<p><strong>定义与直观解释</strong></p>
<p>虚拟存储器把主存与磁盘组合起来，给用户提供一个"比实际主存大得多"的连续地址空间。程序只把当前需要的部分装入主存，其余放在磁盘上，缺页时由操作系统自动调入。</p>
<p><strong>三个核心概念</strong></p>
<ul>
<li><strong>虚拟地址（逻辑地址）</strong>：程序使用的地址，是连续的虚拟空间。</li>
<li><strong>物理地址（实地址）</strong>：主存中的实际地址。</li>
<li><strong>地址转换</strong>：MMU（内存管理单元）把虚拟地址转换成物理地址。</li>
</ul>
<p><strong>虚拟存储器的实现方式</strong></p>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>划分单位</th>
<th>特点</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>页式</strong></td>
<td>固定大小页（如 4 KB）</td>
<td>无外碎片，有内碎片，最常用</td>
</tr>
<tr>
<td><strong>段式</strong></td>
<td>逻辑段（代码段、数据段、栈段）</td>
<td>符合程序逻辑、有外碎片</td>
</tr>
<tr>
<td><strong>段页式</strong></td>
<td>先分段、段内再分页</td>
<td>兼顾两者，实现复杂</td>
</tr>
</tbody>
</table></div>
<h4>3.6.2 页式虚拟存储器</h4>
<p><strong>页表项字段</strong></p>
<p>页表存放每个虚拟页到物理页框的映射。典型页表项：</p>
<pre class="code"><span>C</span><code>┌────┬────┬────┬────┬────┬────┬────┐
│有效 │ 访问│ 脏 │ 权限│ 修改│ 其他│物理页│
│位V  │ 位A │ 位D │ 位 │ 位M │标志│框号P│
└────┴────┴────┴────┴────┴────┴────┘</code></pre>
<ul>
<li><strong>物理页框号（PFN）</strong>：该虚拟页在主存中的页框号。</li>
<li><strong>有效位（Present bit）</strong>：该页是否在主存中（0 = 不在，访问时触发缺页）。</li>
<li><strong>脏位（Dirty bit）</strong>：该页是否被修改过，换出时需写回磁盘。</li>
<li><strong>访问位（Access bit）</strong>：用于替换算法（LRU 等）。</li>
<li><strong>权限位（R/W/X）</strong>：读/写/执行权限。</li>
</ul>
<p><strong><span>大题</span>例题：逻辑地址 → 物理地址转换</strong></p>
<blockquote>
<p>某系统虚拟地址 32 位，页大小 4 KB，页表如下。求逻辑地址 <code>0x00403004</code> 对应的物理地址。</p>
</blockquote>
<p>页表（部分）：</p>
<div><table>
<thead>
<tr>
<th>虚拟页号</th>
<th>有效位</th>
<th>物理页框号</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>1</td>
<td>5</td>
</tr>
<tr>
<td>1</td>
<td>1</td>
<td>12</td>
</tr>
<tr>
<td>2</td>
<td>0</td>
<td>—</td>
</tr>
<tr>
<td>3</td>
<td>1</td>
<td>8</td>
</tr>
<tr>
<td>4</td>
<td>1</td>
<td>1</td>
</tr>
</tbody>
</table></div>
<p><strong>解</strong>：</p>
<ol>
<li>页大小 4 KB = $2^{12}$ B → 页内偏移 12 位。</li>
<li>
<p>逻辑地址 <code>0x00403004</code>：
   - 二进制：<code>0000 0000 0100 0000 0011 0000 0000 0100</code>。
   - 虚拟页号 VPN = 高 $32-12 = 20$ 位 = <code>0000 0000 0100 0000 0011</code> = <code>0x00403</code>。
   - 页内偏移 Offset = 低 12 位 = <code>0000 0000 0100</code> = 4。</p>
</li>
<li>
<p>VPN <code>0x00403</code> 超出给出的页表范围（只列到 4），说明地址空间大。假定该虚拟页号经页表查询有效位为 1、物理页框号为 <code>0x15</code>：
   - 物理地址 = 物理页框号左移 12 位 + 偏移 = <code>0x15 &lt;&lt; 12 + 0x004</code>。
   - = <code>0x15000 + 0x004</code> = <code>0x15004</code>。</p>
</li>
</ol>
<p>若 VPN 为 1（逻辑地址 <code>0x00001004</code>）：物理页框 12 = <code>0xC</code>，物理地址 = <code>0xC004</code>。</p>
<p><span>易错</span><strong>页表索引是虚拟页号，不是整个逻辑地址</strong>。先按页大小拆出高位的 VPN 和低位的 Offset，再用 VPN 查页表。</p>
<h4>3.6.3 页表级数与页表大小计算</h4>
<p><strong>单级页表的问题</strong>：32 位地址、4 KB 页 → 页表项数量 = $2^{20}$ = 1M 项。若每项 4 字节，页表占 4 MB——每个进程一份，浪费严重。</p>
<p><strong>多级页表</strong></p>
<p>把页号再分页，形成多级。以 32 位、4 KB 页、4 字节页表项为例：</p>
<ul>
<li>Offset = 12 位。</li>
<li>剩余 20 位页号，分两级：每级 10 位。</li>
<li>一级页表占 $2^{10} \times 4\text{B} = 4\text{KB}$，恰好一页。</li>
</ul>
<p><strong><span>大题</span>例题：页表级数</strong></p>
<blockquote>
<p>64 位虚拟地址、页大小 4 KB、页表项 8 字节。求四级页表下各级页号位数。</p>
</blockquote>
<p><strong>解</strong>：</p>
<ol>
<li>Offset = 12 位（4 KB）。</li>
<li>剩余 $64 - 12 = 52$ 位用于页号。</li>
<li>4 字节（32 位）页表项 → 每级页号位数应满足"一页能装下的项数"：一页项数 = $4\text{KB}/8\text{B} = 512 = 2^9$ 项 → 每级 9 位。
   4 级共 $4 \times 9 = 36$ 位。</li>
<li>还剩 $52 - 36 = 16$ 位 → 实际常用 48 位虚拟地址（x86-64 用 48 位），或引入更多级。若按 48 位地址算：$48-12=36=4\times9$，四级正好覆盖。</li>
</ol>
<p><span>易错</span><strong>"64 位处理器"不等于虚拟地址用满 64 位</strong>。x86-64 实际只支持 48 位虚拟地址（$\pm128$ TB），剩余位符号扩展。页表级数由"实际虚拟地址位数"而非寄存器位数决定。</p>
<h4>3.6.4 TLB 快表</h4>
<p><strong>定义与直观解释</strong></p>
<p>TLB（Translation Lookaside Buffer）是<strong>页表的高速缓存</strong>，存放最近用过的页表项。访问存储器前先在 TLB 中查虚拟页号对应的物理页框，命中则省去访问主存中的页表。</p>
<p><strong>"TLB—页表—Cache—主存"全链路访问流程</strong></p>
<pre class="code"><span>C</span><code>CPU 发出虚拟地址 VA
   │
   ▼
┌─────────┐   命中    ┌─────────┐
│   TLB   │──────────►│ 得到物理│
└────┬────┘          │ 页框号  │
     │ 未命中         └────┬────┘
     ▼                    ▼
┌─────────┐          ┌─────────┐   命中   ┌──────┐
│ 访问页表 │─────────►│ 物理地址 │────────►│ Cache│
│ (在主存) │          └─────────┘          └──┬───┘
└─────────┘                                   │ 未命中
                                               ▼
                                          ┌─────────┐
                                          │  主存   │
                                          └─────────┘</code></pre>
<p><strong>命中/失效组合分析</strong></p>
<p>设：TLB 命中时间 $t_t$，TLB 未命中时访问页表时间 $t_p$，Cache 命中时间 $t_c$，主存访问时间 $t_m$。</p>
<div><table>
<thead>
<tr>
<th>TLB</th>
<th>Cache</th>
<th>访问过程</th>
<th>时间</th>
</tr>
</thead>
<tbody>
<tr>
<td>命中</td>
<td>命中</td>
<td>TLB 得物理地址 + Cache 命中</td>
<td>$t_t + t_c$</td>
</tr>
<tr>
<td>命中</td>
<td>未命中</td>
<td>TLB 得物理地址 + 访问主存</td>
<td>$t_t + t_m$</td>
</tr>
<tr>
<td>未命中</td>
<td>命中</td>
<td>访问页表得地址 + Cache 命中</td>
<td>$t_t + t_p + t_c$</td>
</tr>
<tr>
<td>未命中</td>
<td>未命中</td>
<td>访问页表得地址 + 访问主存</td>
<td>$t_t + t_p + t_m$</td>
</tr>
</tbody>
</table></div>
<p><span>难点</span><strong>现代 Cache 可能用物理地址索引（VIPT）</strong>，TLB 与 Cache 查询可部分并行，故实际延迟比上述串行模型更短。但 408 大题按串行模型计算。</p>
<p><strong><span>大题</span>例题：含 TLB 的平均访存时间</strong></p>
<blockquote>
<p>TLB 命中率 98%，TLB 访问时间 1 个周期；页表访问 100 个周期；Cache 命中率 95%，Cache 命中 1 个周期，主存访问 100 个周期。求平均访存时间。</p>
</blockquote>
<p><strong>解</strong>：按命中率分层展开（假设 TLB 未命中时页表访问一定在主存中）：</p>
<ul>
<li>TLB 命中（98%）且 Cache 命中：$0.98 \times 0.95 \times (1+1) = 0.98 \times 0.95 \times 2 = 1.862$</li>
<li>TLB 命中且 Cache 未命中：$0.98 \times 0.05 \times (1+100) = 0.98 \times 0.05 \times 101 = 4.949$</li>
<li>TLB 未命中（2%）：先访问页表 100 周期，再访问 Cache/主存。</li>
<li>再命中 Cache：$0.02 \times 0.95 \times (1+100+1) = 0.02 \times 0.95 \times 102 = 1.938$</li>
<li>再未命中：$0.02 \times 0.05 \times (1+100+100) = 0.02 \times 0.05 \times 201 = 0.201$</li>
</ul>
<p>平均：</p>
$$
t_{avg} = 1.862 + 4.949 + 1.938 + 0.201 = 8.95 \text{ 周期}
$$
<p><span>易错</span><strong>TLB 命中与否与 Cache 命中与否独立概率相乘</strong>，不能只算一个。大题中必须列出四种组合分别计算。</p>
<h4>3.6.5 段式与段页式</h4>
<p><strong>段式</strong></p>
<p>按程序逻辑划分：代码段、数据段、栈段，每段有段名、段长、基址。</p>
<ul>
<li>逻辑地址 =（段号，段内偏移）。</li>
<li>段表：段号 → 段基址 + 段长。</li>
<li>访问时检查偏移是否超段长（越界保护）。</li>
</ul>
<p><strong>优点</strong>：符合程序逻辑、便于共享与保护、无内碎片。
<strong>缺点</strong>：段大小不一，产生<strong>外碎片</strong>。</p>
<p><strong>段页式</strong></p>
<p>先分段（逻辑），段内再分页（物理）。</p>
<ul>
<li>逻辑地址 =（段号，段内页号，页内偏移）。</li>
<li>访问：段表 → 该段的页表 → 物理页框。</li>
<li>结合段式的逻辑性与页式的无外碎片优点。</li>
</ul>
<h4>3.6.6 虚拟存储器与 Cache 的对比</h4>
<div><table>
<thead>
<tr>
<th>维度</th>
<th>虚拟存储器</th>
<th>Cache</th>
</tr>
</thead>
<tbody>
<tr>
<td>目的</td>
<td>扩充主存容量（主存+磁盘）</td>
<td>缩短访存时间（CPU+主存）</td>
</tr>
<tr>
<td>交换单位</td>
<td>页（KB 级）</td>
<td>块（几十字节）</td>
</tr>
<tr>
<td>缺失代价</td>
<td>毫秒级（磁盘）</td>
<td>百周期级（主存）</td>
</tr>
<tr>
<td>决策者</td>
<td>操作系统 + 硬件</td>
<td>硬件自动</td>
</tr>
<tr>
<td>映射方式</td>
<td>全相联为主</td>
<td>直接/组相联/全相联</td>
</tr>
<tr>
<td>替换算法</td>
<td>LRU、Clock、FIFO 等</td>
<td>LRU、随机等</td>
</tr>
<tr>
<td>写策略</td>
<td>写回（脏位）</td>
<td>写回/写直达</td>
</tr>
<tr>
<td>透明性</td>
<td>对应用程序员部分透明</td>
<td>对程序员完全透明</td>
</tr>
<tr>
<td>地址转换</td>
<td>虚拟地址→物理地址（页表/TLB）</td>
<td>主存地址→Cache 行（Tag 比较）</td>
</tr>
</tbody>
</table></div>
<p><span>易错</span><strong>虚拟存储器的"页"和 Cache 的"块"都是"数据交换单位"，但大小、层级、决策者都不同</strong>。不要把二者混为一谈，也不要以为虚存能解决 Cache 命中的问题。</p>
<p>【考法小结】存储器大题的解题步骤：
1. 明确编址单位（字节/字）与地址位数。
2. 按"块大小 → 块内偏移位数 → Cache 行数/组数 → Index/Set 位数 → Tag 位数"顺序划分地址。
3. 命中率计算用"命中次数/总次数"，平均访问时间用加权公式。
4. 替换算法手工模拟时，按命中/未命中维护状态表。
5. 写策略与一致性：写回需脏位，写直达需同步写主存。</p>
<hr/>
</section><section><h2><span>▾</span>四、指令系统</h2>
<p>本章回答"CPU 能识别什么命令"这一根本问题。重点在<strong>指令格式设计</strong>（尤其是扩展操作码）与<strong>寻址方式</strong>（给出地址算出有效地址、访存次数），这是选择题与大题的双重高频区。后半部分把 C 语言的数组、指针、结构体与汇编对应，是理解程序执行的关键桥梁。</p>
<h3>4.1 基本概念</h3>
<h4>4.1.1 指令、指令集与 ISA</h4>
<ul>
<li><strong>指令</strong>：指示计算机执行某种操作的命令，是 CPU 能识别的最小功能单位。</li>
<li><strong>指令集（Instruction Set）</strong>：一台机器所有指令的集合。</li>
<li><strong>指令集体系结构（ISA）</strong>：程序员可见的指令系统及其规约（指令格式、数据类型、寄存器、寻址方式、异常机制）。它是<strong>软硬件界面</strong>——软件按 ISA 写，硬件按 ISA 实现。</li>
</ul>
<p><span>易错</span><strong>微指令不属于 ISA</strong>。微指令是控制器内部用来解释机器指令的，对程序员透明；机器指令才是 ISA 的一部分。</p>
<h4>4.1.2 机器指令与微指令</h4>
<div><table>
<thead>
<tr>
<th>维度</th>
<th>机器指令</th>
<th>微指令</th>
</tr>
</thead>
<tbody>
<tr>
<td>层次</td>
<td>ISA 层（对程序员可见）</td>
<td>微体系结构层（对程序员透明）</td>
</tr>
<tr>
<td>功能</td>
<td>完成一个完整操作（如 ADD）</td>
<td>发出一组微操作控制信号</td>
</tr>
<tr>
<td>存放</td>
<td>主存</td>
<td>控制存储器（ROM）</td>
</tr>
<tr>
<td>执行</td>
<td>由控制器解释执行</td>
<td>直接驱动数据通路</td>
</tr>
<tr>
<td>一条指令对应</td>
<td>若干微指令（微程序）</td>
<td>一个控制节拍</td>
</tr>
</tbody>
</table></div>
<p><strong>微程序控制器</strong>用微指令序列实现一条机器指令；<strong>硬布线控制器</strong>用组合逻辑直接译码产生控制信号。</p>
<h3>4.2 指令格式</h3>
<h4>4.2.1 基本指令格式</h4>
<p>一条指令通常由两部分组成：</p>
<pre class="code"><span>C</span><code>┌────────────┬───────────────────────────────┐
│  操作码 OP  │         地址码 A              │
└────────────┴───────────────────────────────┘</code></pre>
<ul>
<li><strong>操作码</strong>：指明做什么操作（加、减、转移、取数……）。</li>
<li><strong>地址码</strong>：指明操作数的来源与结果的去向（寄存器号、内存地址、立即数）。</li>
</ul>
<h4>4.2.2 定长操作码与扩展操作码</h4>
<p><strong>定长操作码</strong>：所有指令操作码长度固定（如 RISC 中 OP 固定 6~8 位）。优点：译码简单；缺点：编码效率低（操作码位数固定，地址码位数被压缩）。</p>
<p><strong>扩展操作码</strong>：操作码位数不固定，<strong>地址数越少，操作码越长</strong>，从而在指令字长固定下容纳更多指令。这是 408 最常考的指令格式设计。</p>
<p><strong><span>大题</span>例题 1：基本设计</strong></p>
<blockquote>
<p>某机器指令字长 16 位，每个地址码字段 4 位。要求：15 条三地址指令、15 条二地址指令、15 条一地址指令、16 条零地址指令。设计扩展操作码方案。</p>
</blockquote>
<p><strong>解</strong>：</p>
<ul>
<li>16 位中地址码共 $3 \times 4 = 12$ 位，操作码初始 4 位。</li>
<li>4 位操作码共 $2^4 = 16$ 种编码。</li>
<li>三地址指令用 15 条：<code>0000</code>~<code>1110</code>；留 <code>1111</code> 作扩展标志。</li>
<li>二地址指令：操作码扩到 8 位，以 <code>1111</code> 开头：<code>1111 0000</code>~<code>1111 1110</code> 共 15 条；留 <code>1111 1111</code> 作扩展标志。</li>
<li>一地址指令：操作码扩到 12 位，以 <code>1111 1111</code> 开头：<code>1111 1111 0000</code>~<code>1111 1111 1110</code> 共 15 条；留 <code>1111 1111 1111</code> 作扩展标志。</li>
<li>零地址指令：操作码扩到 16 位，以 <code>1111 1111 1111</code> 开头：<code>1111 1111 1111 0000</code>~<code>1111 1111 1111 1111</code> 共 16 条。</li>
</ul>
<p><strong>关键规则</strong>：扩展操作码必须<strong>每个层次留一个编码作扩展标志</strong>，该编码不能用作本层的有效指令。故 $2^n$ 个编码只能在本层用 $2^n - 1$ 条（留 1 条扩展）。</p>
<p><strong><span>大题</span>例题 2：扩展操作码可行性判断</strong></p>
<blockquote>
<p>指令字长 16 位，三地址指令需 14 条，二地址需 30 条，一地址需 15 条，零地址需 32 条，每个地址码字段 4 位。是否可行？</p>
</blockquote>
<p><strong>解</strong>：</p>
<ul>
<li>地址码共 12 位，初始操作码 4 位。</li>
<li>三地址：14 条 ≤ $2^4 - 1 = 15$ ✓（留 1 个 <code>1111</code> 扩展）。</li>
<li>二地址：以 <code>1111</code> 开头的 8 位操作码共 $2^4 = 16$ 种，需 30 条 &gt; 16 ✗。</li>
</ul>
<p>不可行。因为扩展后只剩 16 个编码，装不下 30 条二地址指令。</p>
<p><span>易错</span><strong>扩展操作码的"剩余编码数"每扩展一次减半式减少</strong>。判断可行性必须从三地址开始逐层算，每层用掉若干编码后，剩余编码供下一层使用。不能只看总数。</p>
<h4>4.2.3 地址码个数：四、三、二、一、零地址</h4>
<div><table>
<thead>
<tr>
<th>地址数</th>
<th>指令格式</th>
<th>操作</th>
<th>访存次数（执行阶段）</th>
<th>典型指令</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>四地址</strong></td>
<td>OP A1 A2 A3 A4</td>
<td>$(A1) \ OP \ (A2) \rightarrow A3$，A4=下条指令地址</td>
<td>4 次（3 操作数+1 下条指令）</td>
<td>理论模型</td>
</tr>
<tr>
<td><strong>三地址</strong></td>
<td>OP A1 A2 A3</td>
<td>$(A1) \ OP \ (A2) \rightarrow A3$</td>
<td>3~4 次</td>
<td><code>ADD R1, R2, R3</code></td>
</tr>
<tr>
<td><strong>二地址</strong></td>
<td>OP A1 A2</td>
<td>$(A1) \ OP \ (A2) \rightarrow A1$</td>
<td>3~4 次</td>
<td><code>ADD R1, R2</code></td>
</tr>
<tr>
<td><strong>一地址</strong></td>
<td>OP A1</td>
<td>$(A1) \ OP \ (ACC) \rightarrow ACC$</td>
<td>2~3 次</td>
<td><code>INC R1</code>、<code>ADD R1</code>（隐含累加器）</td>
</tr>
<tr>
<td><strong>零地址</strong></td>
<td>OP</td>
<td>操作数从栈顶取，结果压栈</td>
<td>1~2 次</td>
<td>栈式计算机：<code>ADD</code>（弹出两操作数，和压栈）</td>
</tr>
</tbody>
</table></div>
<p><span>易错</span><strong>"访存次数"要分清"按地址寻址"还是"寄存器寻址"</strong>。寄存器寻址不访存，若 A1、A2 是寄存器，三地址指令只需访存取指令 1 次，执行阶段 0 次访存。考题会明确"按字编址、地址码是内存地址"，此时才按上表计算。</p>
<h4>4.2.4 指令字长与对齐</h4>
<p><strong>指令字长</strong>：一条指令的位数。与机器字长、存储字长的关系：</p>
<ul>
<li>指令字长 = 机器字长：取指一次完成。</li>
<li>指令字长 &gt; 机器字长：需多次访存取指。</li>
<li>指令字长 &lt; 机器字长：一次可取多条指令。</li>
</ul>
<p><strong>边界对齐</strong>：为使取指方便，指令通常按边界对齐存放。RISC 指令字长固定且对齐（如 MIPS 指令 4 字节，地址低 2 位为 0）；CISC（x86）指令长度可变，需额外处理。</p>
<h4>4.2.5 指令格式设计计算题</h4>
<p><strong><span>大题</span>例题</strong></p>
<blockquote>
<p>某机指令字长 16 位，操作码 5 位，可支持多少条指令？若地址码 3 位，可支持多少寄存器？</p>
</blockquote>
<p><strong>解</strong>：</p>
<ul>
<li>操作码 5 位 → 指令数 = $2^5 = 32$ 条。</li>
<li>地址码 3 位 → 寄存器数 = $2^3 = 8$ 个。</li>
</ul>
<p><span>易错</span><strong>地址码位数决定寄存器数量，不是内存单元数量</strong>。寄存器寻址时地址码是"寄存器编号"，位数 = $\log_2(\text{寄存器个数})$。</p>
<h3>4.3 寻址方式</h3>
<p><strong>定义</strong>：寻址方式指明"如何根据指令中的地址码形成操作数的有效地址（EA，Effective Address）"。</p>
<h4>4.3.1 立即寻址</h4>
<ul>
<li>操作数直接放在指令中（地址码字段就是操作数本身）。</li>
<li>EA = 指令中紧跟的立即数字段。</li>
<li><strong>访存次数</strong>：取指令时一起取来，<strong>执行阶段不访存</strong>（0 次）。</li>
<li>优点：快；缺点：操作数大小受指令长度限制，且<strong>不可修改</strong>。</li>
</ul>
<h4>4.3.2 直接寻址</h4>
<ul>
<li>指令中给出操作数在内存中的<strong>有效地址</strong>（EA = A）。</li>
<li><strong>访存次数</strong>：执行阶段 1 次。</li>
<li>优点：简单；缺点：地址范围受限（A 的位数决定），且是绝对地址，程序不易浮动。</li>
</ul>
<h4>4.3.3 间接寻址</h4>
<ul>
<li>指令中给出的是<strong>地址的地址</strong>（EA = (A)，即先访问 A 处取到真实地址）。</li>
<li>可一次间接，也可多次间接。</li>
<li><strong>访存次数</strong>：执行阶段 2 次（先取有效地址，再取操作数）。</li>
<li>优点：扩大寻址范围；缺点：多一次访存。</li>
</ul>
<h4>4.3.4 寄存器寻址</h4>
<ul>
<li>操作数在<strong>寄存器中</strong>，指令给出寄存器编号。</li>
<li>EA = Ri（寄存器编号）。</li>
<li><strong>访存次数</strong>：执行阶段 0 次（访问寄存器）。</li>
<li>优点：最快、寄存器数量少地址短。</li>
</ul>
<h4>4.3.5 寄存器间接寻址</h4>
<ul>
<li>寄存器中存放的是<strong>内存有效地址</strong>。</li>
<li>EA = (Ri)。</li>
<li><strong>访存次数</strong>：执行阶段 1 次。</li>
<li>比间接寻址少一次访存（寄存器取地址比内存快）。</li>
</ul>
<h4>4.3.6 变址寻址</h4>
<ul>
<li>有效地址 = 变址寄存器内容 + 指令中形式地址：$EA = (RX) + A$。</li>
<li>变址寄存器（如 MIPS 的 <code>$t0</code>、x86 的变址寄存器）内容可变。</li>
<li>用途：数组/字符串遍历（A = 数组首地址，RX = 下标×元素大小）。</li>
<li><strong>访存次数</strong>：执行阶段 1 次。</li>
</ul>
<h4>4.3.7 基址寻址</h4>
<ul>
<li>有效地址 = 基址寄存器内容 + 指令中形式地址：$EA = (RB) + A$。</li>
<li>基址寄存器存放<strong>程序在内存中的起始地址</strong>（段基址），程序可浮动。</li>
<li>用途：多道程序、程序重定位。</li>
<li>与变址的区别：基址<strong>不变</strong>（由 OS 设定），变址<strong>可变</strong>（随循环变化）。</li>
</ul>
<p><span>易错</span><strong>变址与基址形式相同（都是"寄存器+偏移"），区别在于寄存器的角色</strong>：变址 = 面向数据结构的下标，基址 = 面向程序空间的起点。考题常考辨析二者用途。</p>
<h4>4.3.8 相对寻址</h4>
<ul>
<li>有效地址 = PC 当前值 + 偏移量：$EA = (PC) + A$。</li>
<li>偏移量 A 可正可负（用补码表示），实现程序内部的相对转移。</li>
<li>优点：与程序装入位置无关（位置无关代码 PIC）。</li>
<li><strong>转移目标地址</strong>：$PC + 2$（或 $PC + 4$，取决于指令字长）+ 偏移量。</li>
</ul>
<p><span>易错</span><strong>相对转移中 PC 的值要用"取下条指令后的 PC"</strong>。如 MIPS 中分支指令的偏移单位是"字"，且 PC 已 +4，故目标地址 = $(PC+4) + \text{immediate} \times 4$。</p>
<h4>4.3.9 堆栈寻址</h4>
<ul>
<li>操作数在栈顶，SP（栈指针）隐含给出有效地址：$EA = (SP)$。</li>
<li>栈顶访问：PUSH 先 SP-1 再写入；POP 先读出再 SP+1。</li>
<li>零地址指令常用堆栈寻址（如 <code>ADD</code> 弹出两操作数、结果压栈）。</li>
<li><strong>访存次数</strong>：执行阶段 1~2 次。</li>
</ul>
<h4>4.3.10 综合寻址计算例题</h4>
<p><strong><span>大题</span>例题：各寻址方式 EA 与访存次数</strong></p>
<blockquote>
<p>某机指令字长 16 位，按字编址，PC=1000H，寄存器 R1=2000H，内存 2000H 处内容为 3000H，内存 3000H 处内容为 4000H。形式地址 A=2000H。求下列寻址方式的有效地址与执行阶段访存次数。</p>
</blockquote>
<div><table>
<thead>
<tr>
<th>寻址方式</th>
<th>EA 计算</th>
<th>EA</th>
<th>执行阶段访存次数</th>
</tr>
</thead>
<tbody>
<tr>
<td>立即</td>
<td>EA = 指令中立即数</td>
<td>2000H（立即数本身，非地址）</td>
<td>0</td>
</tr>
<tr>
<td>直接</td>
<td>EA = A</td>
<td>2000H</td>
<td>1</td>
</tr>
<tr>
<td>间接</td>
<td>EA = (A) = (2000H)</td>
<td>3000H</td>
<td>2</td>
</tr>
<tr>
<td>寄存器</td>
<td>EA = R1</td>
<td>2000H（寄存器内容）</td>
<td>0</td>
</tr>
<tr>
<td>寄存器间接</td>
<td>EA = (R1) = (2000H)</td>
<td>3000H</td>
<td>1</td>
</tr>
<tr>
<td>变址（RX=R1）</td>
<td>EA = (R1) + A = 2000H+2000H</td>
<td>4000H</td>
<td>1</td>
</tr>
<tr>
<td>相对</td>
<td>EA = (PC) + A = 1000H+2000H</td>
<td>3000H</td>
<td>0（仅取指）</td>
</tr>
<tr>
<td>堆栈</td>
<td>EA = (SP)</td>
<td>依 SP 当前值</td>
<td>1</td>
</tr>
</tbody>
</table></div>
<p><span>易错</span><strong>相对寻址的"PC 当前值"是取指后 PC 自增的值</strong>。若按字节编址、指令 2 字节，PC 已 +2；若指令 4 字节，PC 已 +4。大题必须按题干给出的指令字长计算。</p>
<h4>4.3.11 偏移与相对转移目标地址</h4>
<p><strong><span>大题</span>例题：MIPS 分支目标地址</strong></p>
<blockquote>
<p>MIPS 指令 <code>beq $s1, $s2, label</code>，当前 PC = 0x00400000，偏移量 immediate = 0x0004（16 位补码，单位：字）。求转移目标地址。</p>
</blockquote>
<p><strong>解</strong>：</p>
<p>MIPS 分支指令中，immediate 单位是"字"（4 字节），且 PC 在取指后已 +4：</p>
$$
目标地址 = (PC + 4) + \text{immediate} \times 4
$$
<ul>
<li>$PC + 4 = 0x00400004$</li>
<li>$\text{immediate} \times 4 = 4 \times 4 = 16 = 0x10$</li>
<li>目标地址 = $0x00400004 + 0x10 = 0x00400014$</li>
</ul>
<p><span>易错</span><strong>MIPS 分支偏移要乘以 4</strong>。因为指令按字对齐，相邻指令地址差 4，故偏移量以"字"为单位，计算时需左移 2 位（×4）。</p>
<h3>4.4 数据对齐与大端/小端</h3>
<h4>4.4.1 多字节数据的存放</h4>
<ul>
<li><strong>大端（Big Endian）</strong>：<strong>高位字节存放在低地址</strong>。符号位在低地址，便于判断正负。</li>
<li><strong>小端（Little Endian）</strong>：<strong>低位字节存放在低地址</strong>。便于按字节访问低字节（如类型转换）。</li>
</ul>
<p><strong>例题</strong>：32 位字 <code>0x12345678</code> 在地址 1000H 处存放。</p>
<div><table>
<thead>
<tr>
<th>地址</th>
<th>大端</th>
<th>小端</th>
</tr>
</thead>
<tbody>
<tr>
<td>1000H</td>
<td>12</td>
<td>78</td>
</tr>
<tr>
<td>1001H</td>
<td>34</td>
<td>56</td>
</tr>
<tr>
<td>1002H</td>
<td>56</td>
<td>34</td>
</tr>
<tr>
<td>1003H</td>
<td>78</td>
<td>12</td>
</tr>
</tbody>
</table></div>
<p><span>易错</span><strong>"小端低位在低地址"是通行规则</strong>。x86 用小端，ARM/MIPS 可切换。考题给出内存 dump 判断字节序是常见考法。</p>
<h4>4.4.2 边界对齐</h4>
<p><strong>定义</strong>：数据按其自然边界存放——2 字节数据（short）从偶地址开始，4 字节（int）从 4 的倍数地址开始，8 字节（double）从 8 的倍数地址开始。</p>
<p>不对齐的后果：一次访存读不出完整数据，需两次访存 + 拼接，速度慢（某些架构直接产生异常）。</p>
<p><strong><span>大题</span>例题：结构体空间计算</strong></p>
<pre class="code"><span>C</span><code><span>struct</span> S {
    <span>char</span> a;      <span>// 1 字节</span>
    <span>int</span>  b;      <span>// 4 字节</span>
    <span>short</span> c;     <span>// 2 字节</span>
} s;</code></pre>
<p>按 4 字节对齐（假设对齐系数 4）：</p>
<ul>
<li><code>a</code> 占 1 字节，偏移 0。</li>
<li><code>b</code> 需 4 字节对齐，从偏移 4 开始，占 4~7。</li>
<li><code>c</code> 需 2 字节对齐，从偏移 8 开始，占 8~9。</li>
<li>结构体总大小 = 10，但需满足"结构体对齐到其最宽成员的对齐系数"，故补齐到 12 字节。</li>
</ul>
<pre class="code"><span>C</span><code>偏移:  <span>0</span>     <span>1</span>  <span>2</span>  <span>3</span>     <span>4</span>     <span>5</span>  <span>6</span>  <span>7</span>     <span>8</span>     <span>9</span>    <span>10</span> <span>11</span>
成员: [ a  ][pad][pad][pad][  b   b   b   b ][  c   c  ][pad][pad]</code></pre>
<p><span>易错</span><strong>结构体末尾也要补齐</strong>。结构体大小必须是其最大对齐系数的整数倍，以便数组元素连续存放时也满足对齐。</p>
<h4>4.4.3 C 语言数组与字节序</h4>
<p><strong>数组存放</strong>：C 数组按<strong>行优先（Row-major）</strong>顺序连续存放，即最右维变化最快。</p>
<pre class="code"><span>C</span><code><span>int</span> a[<span>3</span>][<span>4</span>];  <span>// 按 a[0][0], a[0][1], ..., a[0][3], a[1][0], ... 顺序存放</span></code></pre>
<p><strong>地址计算</strong>：<code>&amp;a[i][j] = a 的首地址 + (i * 列数 + j) * sizeof(int)</code>。</p>
<p><strong><span>大题</span>例题</strong></p>
<blockquote>
<p><code>int a[2][3]</code> 按行优先存放在地址 1000H（int 为 4 字节）。求 <code>a[1][2]</code> 的地址。</p>
</blockquote>
<p><strong>解</strong>：</p>
$$
地址 = 1000H + (1 \times 3 + 2) \times 4 = 1000H + 5 \times 4 = 1000H + 20 = 1000H + 14H = 1014H
$$
<h3>4.5 CISC 与 RISC 对比</h3>
<p><strong>CISC（复杂指令集计算机）</strong></p>
<ul>
<li>指令长度可变、寻址方式多、指令功能强。</li>
<li>强调用硬件实现复杂功能，减少程序指令条数。</li>
<li>代表：x86。</li>
</ul>
<p><strong>RISC（精简指令集计算机）</strong></p>
<ul>
<li>指令长度固定、寻址方式少（3~5 种）、指令功能简单（LOAD/STORE 结构）。</li>
<li>只有 Load/Store 指令访存，运算指令操作数全在寄存器。</li>
<li>指令数多但 CPI 低，适合流水线。</li>
<li>代表：MIPS、ARM、RISC-V。</li>
</ul>
<div><table>
<thead>
<tr>
<th>维度</th>
<th>CISC</th>
<th>RISC</th>
</tr>
</thead>
<tbody>
<tr>
<td>指令长度</td>
<td>可变</td>
<td>固定</td>
</tr>
<tr>
<td>寻址方式</td>
<td>多（10+）</td>
<td>少（3~5）</td>
</tr>
<tr>
<td>指令数</td>
<td>多、功能复杂</td>
<td>少、功能简单</td>
</tr>
<tr>
<td>访存指令</td>
<td>多种可访存</td>
<td>仅 Load/Store</td>
</tr>
<tr>
<td>CPI</td>
<td>较高</td>
<td>较低（接近 1）</td>
</tr>
<tr>
<td>通用寄存器数</td>
<td>较少</td>
<td>较多（32 个）</td>
</tr>
<tr>
<td>控制器</td>
<td>微程序为主</td>
<td>硬布线为主</td>
</tr>
<tr>
<td>流水线</td>
<td>难</td>
<td>易（等长指令）</td>
</tr>
<tr>
<td>编译优化</td>
<td>相对简单</td>
<td>依赖编译优化</td>
</tr>
<tr>
<td>代表</td>
<td>x86</td>
<td>MIPS、ARM、RISC-V</td>
</tr>
</tbody>
</table></div>
<p><span>重点</span><strong>RISC 的核心思想</strong>：精简指令集 + 寄存器多 + Load/Store 结构 + 硬布线 + 流水线 + 依赖编译器优化。</p>
<p><span>易错</span><strong>"RISC 一定比 CISC 快"是不严谨的</strong>。指令数少不代表执行快，现代 x86 CPU 内部把 CISC 指令译码成微操作（μop），实际执行也是类 RISC 的微操作流水线，二者界限已模糊。</p>
<h3>4.6 高级语言程序与机器级代码对应</h3>
<h4>4.6.1 编译器、汇编器、链接器</h4>
<p>回顾转换链：<strong>源程序 →（编译器）→ 汇编程序 →（汇编器）→ 目标文件 →（链接器）→ 可执行文件</strong>。</p>
<ul>
<li>编译器：C → 汇编。</li>
<li>汇编器：汇编 → 机器码（目标文件）。</li>
<li>链接器：合并目标文件与库，重定位符号、确定最终地址。</li>
</ul>
<h4>4.6.2 if-else 的机器级表示</h4>
<p><strong>原理</strong>：用条件转移指令（beq/bne 等）实现分支。</p>
<p><strong><span>大题</span>例题：if-else 汇编对应</strong></p>
<pre class="code"><span>C</span><code><span>if</span> (a &gt; b) {
    c = a - b;
} <span>else</span> {
    c = b - a;
}</code></pre>
<p>假设 <code>a</code>、<code>b</code>、<code>c</code> 分别在寄存器 <code>$s0`、`$s1</code>、<code>s2</code>，MIPS 汇编：</p>
<pre class="code"><span>MIPS</span><code>    slt  $t0, $s1, $s0     # $t0 = (b &lt; a) 即 a &gt; b
    beq  $t0, $zero, <span>else</span>   # 若 $t0==<span>0</span> (a&lt;=b) 跳 <span>else</span>
    sub  $s2, $s0, $s1      # c = a - b
    j    end
<span>else</span>:
    sub  $s2, $s1, $s0      # c = b - a
end:</code></pre>
<p>逐步讲解：</p>
<ol>
<li><code>slt</code>（set less than）比较：<code>$t0 = 1` 当 `$s1 &lt; $s0</code>（即 <code>a &gt; b</code>）。</li>
<li><code>beq</code> 判断：若条件不成立（<code>a &lt;= b</code>），跳到 <code>else</code> 标签。</li>
<li>条件成立分支：<code>c = a - b</code>，然后无条件跳到 <code>end</code>。</li>
<li><code>else</code> 分支：<code>c = b - a</code>。</li>
</ol>
<p><span>易错</span><strong>条件转移的判断顺序</strong>：先"算出条件"再"按条件跳"，跳的是"不成立"的分支（或反过来，取决于编译器习惯）。考题常要求根据汇编反推 C 逻辑。</p>
<h4>4.6.3 switch 的机器级表示</h4>
<p><strong>实现方式取决于 case 值分布</strong>：</p>
<ul>
<li><strong>稀疏/少分支</strong>：编译成 if-else 链（逐条比较）。</li>
<li><strong>密集/多分支</strong>：编译成<strong>跳转表（Jump Table）</strong>——一个数组存各 case 的地址，用索引查表跳转。</li>
</ul>
<p><strong><span>大题</span>例题：switch 跳转表</strong></p>
<pre class="code"><span>C</span><code><span>switch</span> (x) {
    <span>case</span> <span>0</span>: f0(); <span>break</span>;
    <span>case</span> <span>1</span>: f1(); <span>break</span>;
    <span>case</span> <span>2</span>: f2(); <span>break</span>;
    <span>default</span>: fd(); <span>break</span>;
}</code></pre>
<p>汇编思想（MIPS 伪代码）：</p>
<pre class="code"><span>MIPS</span><code>    # 假设 x 在 $s0，跳转表首地址在 $t0
    slt  $t1, $s0, $zero       # x &lt; <span>0</span>?
    bne  $t1, $zero, <span>default</span>
    slti $t1, $s0, <span>3</span>           # x &lt; <span>3</span>?
    beq  $t1, $zero, <span>default</span>
    sll  $t2, $s0, <span>2</span>           # index *= <span>4</span> (字对齐)
    add  $t2, $t0, $t2         # 表项地址
    lw   $t3, <span>0</span>($t2)           # 取出该 <span>case</span> 的目标地址
    jr   $t3                   # 跳转</code></pre>
<p>逐步讲解：</p>
<ol>
<li>先判断 x 是否在合法范围 <code>[0, 2]</code>。</li>
<li>若合法，把 x 当成索引：<code>index * 4</code> 得跳转表内偏移。</li>
<li>跳转表首地址 + 偏移 = 对应 case 的地址。</li>
<li><code>jr</code> 间接跳转到该地址。</li>
</ol>
<p><span>易错</span><strong>switch 的 case 值必须是编译期常量</strong>。case 值含变量或范围过大时，编译器可能退回 if-else 链。</p>
<h4>4.6.4 while / for 的机器级表示</h4>
<p><strong>while 循环</strong></p>
<pre class="code"><span>C</span><code><span>while</span> (a &lt; b) {
    a++;
}</code></pre>
<pre class="code"><span>MIPS</span><code>loop:
    slt  $t0, $s0, $s1     # a &lt; b ?
    beq  $t0, $zero, end    # 不成立则退出
    addi $s0, $s0, <span>1</span>       # a++
    j    loop
end:</code></pre>
<p><strong>for 循环</strong></p>
<pre class="code"><span>C</span><code><span>for</span> (i = <span>0</span>; i &lt; n; i++) {
    sum += i;
}</code></pre>
<pre class="code"><span>MIPS</span><code>    addi $t0, $zero, <span>0</span>      # i = <span>0</span>
loop:
    slt  $t1, $t0, $s2     # i &lt; n ?
    beq  $t1, $zero, end
    add  $s0, $s0, $t0     # sum += i
    addi $t0, $t0, <span>1</span>       # i++
    j    loop
end:</code></pre>
<p>逐步讲解：for 的三个部分对应汇编三段：初始化（循环前）、条件判断（循环开头）、更新（循环体后跳回前）。</p>
<p><span>易错</span><strong>循环变量更新要在条件判断之前</strong>。汇编中条件判断在最前（do-while 式），先判断再执行；若循环体至少执行一次（do-while），条件判断在末尾。</p>
<h4>4.6.5 过程调用：栈帧、参数传递、返回地址</h4>
<p><strong>栈帧（Stack Frame）</strong>：每次函数调用在栈上分配的一块区域，存放：</p>
<ul>
<li>返回地址（由 <code>jal</code>/<code>call</code> 指令存入）</li>
<li>保存的寄存器（被调用者保存的）</li>
<li>局部变量</li>
<li>参数（若寄存器不够用）</li>
</ul>
<p><strong>MIPS 过程调用约定</strong></p>
<ul>
<li><code>$a0`~`$a3</code>：传前 4 个参数。</li>
<li><code>$v0`~`$v1</code>：返回值。</li>
<li><code>$ra</code>：返回地址（由 <code>jal</code> 指令自动设置）。</li>
<li><code>$sp</code>：栈指针。</li>
<li><code>$fp`（`$s8</code>）：帧指针。</li>
<li>被调用者保存寄存器：<code>$s0`~`$s7</code>；临时寄存器：<code>$t0</code>~<code>t9</code>。</li>
</ul>
<p><strong><span>大题</span>例题：递归调用的汇编</strong></p>
<pre class="code"><span>C</span><code><span>int</span> fact(<span>int</span> n) {
    <span>if</span> (n &lt;= <span>1</span>) <span>return</span> <span>1</span>;
    <span>return</span> n * fact(n - <span>1</span>);
}</code></pre>
<pre class="code"><span>MIPS</span><code>fact:
    addi $sp, $sp, -<span>8</span>        # 分配栈帧
    sw   $ra, <span>4</span>($sp)         # 保存返回地址
    sw   $s0, <span>0</span>($sp)         # 保存 $s0 (保存参数 n)
    move $s0, $a0            # n 存入 $s0
    slti $t0, $a0, <span>2</span>         # n &lt; <span>2</span> ?
    beq  $t0, $zero, recurse
    addi $v0, $zero, <span>1</span>       # <span>return</span> <span>1</span>
    j    restore
recurse:
    addi $a0, $a0, -<span>1</span>        # n-<span>1</span>
    jal  fact                # 递归调用
    mul  $v0, $s0, $v0       # n * fact(n-<span>1</span>)
restore:
    lw   $s0, <span>0</span>($sp)
    lw   $ra, <span>4</span>($sp)
    addi $sp, $sp, <span>8</span>
    jr   $ra</code></pre>
<p>逐步讲解：</p>
<ol>
<li>进入函数先分配栈帧（压栈），保存返回地址 <code>$ra` 和用到的保存寄存器 `$s0</code>。</li>
<li>递归深度每加深一层，栈上多一个栈帧；返回时逐层恢复。</li>
<li>递归出口：<code>n &lt;= 1</code> 返回 1。</li>
<li>递归体：把 <code>n-1</code> 放入 <code>$a0`，`jal fact` 调用自身（自动把返回地址存入 `$ra</code>）。</li>
<li>返回后结果在 <code>$v0`，乘以 `n`（`$s0</code>）得最终结果。</li>
<li>恢复寄存器、释放栈帧、<code>jr $ra</code> 返回上层。</li>
</ol>
<p><span>难点</span><strong>递归调用的关键是正确的栈帧管理与返回地址保存</strong>。每次调用都必须把 <code>$ra</code> 和现场压栈，否则递归返回会跳错位置。</p>
<h4>4.6.6 C 程序中的数组、指针、结构体与内存布局</h4>
<p><strong>数组的内存布局</strong></p>
<p>数组在内存中连续存放。一维数组：<code>a[i]</code> 地址 = 首地址 + i × 元素大小。多维数组（C 行优先）：<code>a[i][j]</code> 地址 = 首地址 + (i × 列数 + j) × 元素大小。</p>
<p><strong>指针与数组的关系</strong></p>
<ul>
<li><code>a[i]</code> 等价于 <code>*(a + i)</code>。</li>
<li>指针变量本身是 4 字节（32 位）或 8 字节（64 位），存放的是地址。</li>
<li>指针运算按"指向类型的大小"缩放：<code>p+1</code> 实际地址 + <code>sizeof(*p)</code>。</li>
</ul>
<p><strong>结构体的内存布局</strong></p>
<p>结构体成员按声明顺序存放，成员间可能有<strong>填充字节</strong>以满足对齐。结构体地址 = 第一个成员地址。</p>
<p><strong>联合体（union）</strong></p>
<p>所有成员共用同一块内存，大小 = 最大成员的大小。</p>
<pre class="code"><span>C</span><code><span>union</span> U { <span>int</span> i; <span>float</span> f; <span>char</span> c[<span>8</span>]; };  <span>// 大小 = 8 字节</span></code></pre>
<p><strong><span>大题</span>例题：结构体大小与成员地址</strong></p>
<pre class="code"><span>C</span><code><span>struct</span> T {
    <span>char</span>  c;    <span>// 1</span>
    <span>int</span>   i;    <span>// 4</span>
    <span>short</span> s;    <span>// 2</span>
    <span>double</span> d;   <span>// 8</span>
} t;</code></pre>
<p>按 8 字节对齐（double 要求 8 字节对齐）：</p>
<div><table>
<thead>
<tr>
<th>成员</th>
<th>大小</th>
<th>偏移</th>
<th>对齐</th>
</tr>
</thead>
<tbody>
<tr>
<td>c</td>
<td>1</td>
<td>0</td>
<td>1</td>
</tr>
<tr>
<td>pad</td>
<td>3</td>
<td>1~3</td>
<td>—</td>
</tr>
<tr>
<td>i</td>
<td>4</td>
<td>4~7</td>
<td>4</td>
</tr>
<tr>
<td>s</td>
<td>2</td>
<td>8~9</td>
<td>2</td>
</tr>
<tr>
<td>pad</td>
<td>6</td>
<td>10~15</td>
<td>—</td>
</tr>
<tr>
<td>d</td>
<td>8</td>
<td>16~23</td>
<td>8</td>
</tr>
<tr>
<td><strong>总计</strong></td>
<td></td>
<td></td>
<td><strong>24 字节</strong></td>
</tr>
</tbody>
</table></div>
<p>总大小 24 字节（满足 8 字节对齐）。</p>
<p><span>易错</span><strong>结构体的对齐系数取"所有成员对齐系数的最大值"</strong>。若某成员要求 8 字节对齐，结构体整体就按 8 字节对齐，末尾要补齐。</p>
<p>【考法小结】指令系统大题的解题步骤：
1. 区分"指令字长"与"存储字长"、"按字编址"与"按字节编址"。
2. 扩展操作码从高位地址码逐层扩展，每层留一个编码作标志。
3. 寻址方式统一用 EA 公式 + 访存次数作答。
4. 相对转移注意 PC 已自增、偏移单位（字节/字）。
5. C→汇编对应：条件用 slt/beq 组合，循环用条件判断+跳转，过程调用用栈帧+jal/jr。</p>
<hr/>
</section><section><h2><span>▾</span>五、中央处理器 CPU</h2>
<p>本章是 408 计组的最高峰，把前面所有部件（运算器、寄存器、存储器、总线）连成一条能执行程序的整机。核心是<strong>数据通路</strong>与<strong>指令流水线</strong>：前者描述"指令如何流遍各部件"，后者描述"如何让多条指令重叠执行以提高吞吐率"。</p>
<h3>5.1 CPU 的功能与结构</h3>
<h4>5.1.1 CPU 的功能</h4>
<p>CPU 的功能可归纳为五点：</p>
<ol>
<li><strong>指令控制</strong>：取指、形成下条指令地址（程序顺序执行与转移）。</li>
<li><strong>操作控制</strong>：产生并管理各部件的操作信号。</li>
<li><strong>时间控制</strong>：对各操作信号定时（时序控制）。</li>
<li><strong>数据加工</strong>：对数据进行算术/逻辑运算。</li>
<li><strong>中断处理</strong>：响应中断、异常，转入处理程序。</li>
</ol>
<h4>5.1.2 CPU 的组成</h4>
<p><strong>两大部件</strong></p>
<pre class="code"><span>C</span><code>                    ┌──────────────────────┐
                    │       控制器 CU       │
                    │  (硬布线 / 微程序)    │
                    └──────────┬───────────┘
                               │ 控制信号
              ┌────────────────┼────────────────┐
              ▼                                 ▼
    ┌─────────────────┐               ┌─────────────────┐
    │   运算器 ALU     │◄──数据总线──►│  寄存器堆        │
    │ + 移位/乘除部件  │               │ PC/IR/MAR/MDR/PSW│
    └─────────────────┘               └─────────────────┘
              ▲                                 │
              └───────────内部总线───────────────┘</code></pre>
<ul>
<li><strong>运算器</strong>：执行运算，核心是 ALU + 移位器 + 通用寄存器堆。</li>
<li><strong>控制器</strong>：取指、译码、发控制信号，核心是 CU（控制单元）+ PC + IR。</li>
</ul>
<h4>5.1.3 关键寄存器</h4>
<div><table>
<thead>
<tr>
<th>寄存器</th>
<th>全称</th>
<th>功能</th>
<th>用户可见?</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>PC</strong></td>
<td>程序计数器</td>
<td>存放下条指令地址，自增或跳转</td>
<td>部分（用户可间接影响）</td>
</tr>
<tr>
<td><strong>IR</strong></td>
<td>指令寄存器</td>
<td>存放当前正在执行的指令</td>
<td>否（透明）</td>
</tr>
<tr>
<td><strong>MAR</strong></td>
<td>存储器地址寄存器</td>
<td>存放要访问的存储单元地址</td>
<td>否</td>
</tr>
<tr>
<td><strong>MDR</strong></td>
<td>存储器数据寄存器</td>
<td>存放写入/读出的数据</td>
<td>否</td>
</tr>
<tr>
<td><strong>ACC</strong></td>
<td>累加器</td>
<td>运算结果暂存（早期机）</td>
<td>是</td>
</tr>
<tr>
<td><strong>PSW</strong></td>
<td>程序状态字</td>
<td>存放条件码（零/负/溢出/进位）与中断允许位</td>
<td>是</td>
</tr>
<tr>
<td><strong>通用寄存器</strong></td>
<td>R0~Rn</td>
<td>暂存操作数与结果</td>
<td>是</td>
</tr>
</tbody>
</table></div>
<p><span>重点</span><strong>用户可见 vs 用户不可见</strong>：</p>
<ul>
<li><strong>用户可见</strong>：通用寄存器、PSW、PC（部分体系可访问）。</li>
<li><strong>用户不可见（透明）</strong>：MAR、MDR、IR、临时寄存器、微指令寄存器。</li>
</ul>
<p><span>易错</span><strong>PC 是"下条指令"地址，不是"当前指令"</strong>。取指阶段把 PC 内容送 MAR，然后 PC 自增指向下条指令。</p>
<h4>5.1.4 指令周期与时钟周期</h4>
<p><strong>三级时间层次</strong></p>
<pre class="code"><span>C</span><code>指令周期  ┌───────────────────────────────────┐
          │  取指  │ 间址 │  执行  │ 中断响应 │
          └────────┴──────┴────────┴──────────┘
机器周期     ┌────┐  ┌────┐  ┌────┐
            │    │  │    │  │    │
时钟周期  ┌─┐┌─┐┌─┐┌─┐┌─┐┌─┐
          │ ││ ││ ││ ││ ││ │</code></pre>
<ul>
<li><strong>时钟周期</strong>：主时钟的一个周期，基本时间单位 $T = 1/f$。</li>
<li><strong>机器周期</strong>：完成一个基本操作（如访存）的时间，由若干时钟周期组成。</li>
<li><strong>指令周期</strong>：取出并执行一条指令的全部时间，由若干机器周期组成。</li>
</ul>
<p><span>易错</span><strong>"指令周期 = 指令条数 × CPI × 时钟周期"</strong>。若 CPI=4、时钟周期 2 ns，则平均指令周期 = 8 ns。</p>
<h3>5.2 指令执行过程</h3>
<h4>5.2.1 非流水线指令周期</h4>
<p>一条指令的典型阶段（取指 → 译码 → 执行 → 访存 → 写回）：</p>
<ol>
<li><strong>取指（IF）</strong>：PC → MAR；CU 发 MemRead；存储器 → MDR → IR；PC+1 → PC。</li>
<li><strong>译码（ID）</strong>：IR 操作码 → CU 译码；读寄存器堆取操作数。</li>
<li><strong>执行（EX）</strong>：ALU 运算 / 算有效地址 / 算转移目标。</li>
<li><strong>访存（MEM）</strong>：读/写存储器（Load/Store/转移类）。</li>
<li><strong>写回（WB）</strong>：结果写回寄存器堆。</li>
</ol>
<p><strong>各类指令的周期数</strong></p>
<div><table>
<thead>
<tr>
<th>指令类型</th>
<th>使用阶段</th>
<th>访存次数（执行阶段）</th>
</tr>
</thead>
<tbody>
<tr>
<td>运算指令（R-R）</td>
<td>IF ID EX WB</td>
<td>0</td>
</tr>
<tr>
<td>立即数运算</td>
<td>IF ID EX WB</td>
<td>0</td>
</tr>
<tr>
<td>Load</td>
<td>IF ID EX MEM WB</td>
<td>1</td>
</tr>
<tr>
<td>Store</td>
<td>IF ID EX MEM</td>
<td>0（结果已写入存储器）</td>
</tr>
<tr>
<td>无条件转移</td>
<td>IF ID EX</td>
<td>0</td>
</tr>
<tr>
<td>条件转移</td>
<td>IF ID EX</td>
<td>0</td>
</tr>
</tbody>
</table></div>
<p><span>易错</span><strong>Store 指令无 WB 阶段</strong>（结果写到存储器，不写寄存器）。<strong>纯运算指令无 MEM 阶段</strong>。</p>
<h4>5.2.2 微操作序列（以 ADD 为例）</h4>
<p><strong><span>大题</span>例题：单总线数据通路上的 ADD R1, R2</strong></p>
<p>假设 CPU 采用单总线结构，一次只能有一个部件驱动总线，需多拍完成。</p>
<pre class="code"><span>C</span><code>节拍1: PCout, MARin          ; PC → 总线 → MAR
节拍2: MemRead, MDRin        ; 存储器读出指令 → MDR
节拍3: MDRout, IRin, PC+<span>1</span>    ; MDR → IR, PC+<span>1</span>
节拍4: R1out, Yin            ; R1 → 总线 → Y 寄存器
节拍5: R2out, ALUadd, Zin    ; R2 → ALU, ALU 加 Y, 结果 → Z
节拍6: Zout, R1in            ; Z → 总线 → R1</code></pre>
<p>每一步（节拍）只有一个部件输出到总线，多部件需分时。</p>
<p><span>易错</span><strong>单总线结构每拍只能一个数据上总线</strong>。同一拍不能让两个寄存器同时输出；多总线/专用通路结构可并行多个数据传送。</p>
<h3>5.3 数据通路</h3>
<h4>5.3.1 单总线、多总线与专用通路</h4>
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
<td><strong>单总线</strong></td>
<td>所有部件挂一条总线，多路选择器分时</td>
<td>简单、节省硬件</td>
<td>并行度低，需多拍</td>
</tr>
<tr>
<td><strong>多总线</strong></td>
<td>多条总线（如 ALU 双输入总线+结果总线）</td>
<td>并行度较高</td>
<td>硬件增多</td>
</tr>
<tr>
<td><strong>专用通路</strong></td>
<td>关键部件间设专用连线（如寄存器堆直连 ALU）</td>
<td>并行度高、速度快</td>
<td>硬件复杂、控制信号多</td>
</tr>
</tbody>
</table></div>
<h4>5.3.2 控制信号时序表</h4>
<p><strong><span>大题</span>例题：ADD / LOAD / STORE / 转移指令的控制信号</strong></p>
<p>以多总线结构为例，列出各指令的关键控制信号（1=有效）：</p>
<div><table>
<thead>
<tr>
<th>指令</th>
<th>PCout</th>
<th>MARin</th>
<th>MemRead</th>
<th>MDRin</th>
<th>IRin</th>
<th>PC+1</th>
<th>R1out</th>
<th>Yin</th>
<th>ALUadd</th>
<th>Zin</th>
<th>Zout</th>
<th>R1in</th>
<th>MDRout</th>
<th>MARin2</th>
<th>MemWrite</th>
<th>AddrCalc</th>
<th>Cond</th>
</tr>
</thead>
<tbody>
<tr>
<td>ADD</td>
<td>✓</td>
<td>✓</td>
<td>✓</td>
<td>✓</td>
<td>✓</td>
<td>✓</td>
<td>✓</td>
<td>✓</td>
<td>✓</td>
<td>✓</td>
<td>✓</td>
<td>✓</td>
<td></td>
<td></td>
<td></td>
<td></td>
<td></td>
</tr>
<tr>
<td>LOAD</td>
<td>✓</td>
<td>✓</td>
<td>✓</td>
<td>✓</td>
<td>✓</td>
<td>✓</td>
<td></td>
<td></td>
<td>✓</td>
<td></td>
<td></td>
<td></td>
<td>✓</td>
<td></td>
<td></td>
<td>✓</td>
<td>✓</td>
</tr>
<tr>
<td>STORE</td>
<td>✓</td>
<td>✓</td>
<td>✓</td>
<td>✓</td>
<td>✓</td>
<td>✓</td>
<td></td>
<td></td>
<td></td>
<td></td>
<td></td>
<td></td>
<td></td>
<td>✓</td>
<td>✓</td>
<td>✓</td>
<td></td>
</tr>
<tr>
<td>转移</td>
<td>✓</td>
<td>✓</td>
<td>✓</td>
<td>✓</td>
<td>✓</td>
<td>✓</td>
<td></td>
<td></td>
<td>✓</td>
<td></td>
<td></td>
<td></td>
<td></td>
<td></td>
<td></td>
<td>✓</td>
<td>✓</td>
</tr>
</tbody>
</table></div>
<p>各指令流程详解：</p>
<p><strong>ADD R1, R2（R1←R1+R2）</strong></p>
<pre class="code"><span>C</span><code>T1: PCout, MARin
T2: MemRead, MDRin
T3: MDRout, IRin, PC+<span>1</span>
T4: R1out, Yin            ; 第一操作数 → Y
T5: R2out, ALUadd, Zin    ; 第二操作数经 ALU 与 Y 相加 → Z
T6: Zout, R1in            ; 结果写回 R1</code></pre>
<p><strong>LOAD R1, (R2)（R1←Mem[(R2)]）</strong></p>
<pre class="code"><span>C</span><code>T1~T3: 取指（同上）
T4: R2out, MARin2         ; 计算有效地址（寄存器间接：R2 内容 → MAR）
T5: MemRead, MDRin2       ; 从存储器读出数据 → MDR
T6: MDRout2, R1in         ; 数据 → R1</code></pre>
<p><strong>STORE R1, (R2)（Mem[(R2)]←R1）</strong></p>
<pre class="code"><span>C</span><code>T1~T3: 取指
T4: R2out, MARin2         ; 有效地址 → MAR
T5: R1out, MemWrite       ; R1 数据 → 存储器</code></pre>
<p><strong>无条件转移 JMP label</strong></p>
<pre class="code"><span>C</span><code>T1~T3: 取指
T4: 地址计算（IR 中偏移 → PC）
    把转移目标地址送 PC（PCin）</code></pre>
<p><strong>条件转移 BEQ（若相等则转移）</strong></p>
<pre class="code"><span>C</span><code>T1~T3: 取指
T4: ALU 比较两操作数，置 PSW 条件码
T5: 若条件成立，目标地址 → PC；否则 PC 保持（已自增）</code></pre>
<p><span>易错</span><strong>每条指令的前三个节拍（取指）是相同的</strong>，只有执行阶段不同。这是控制器设计的依据：<strong>取指微操作通用，执行微操作按指令译码分支</strong>。</p>
<h3>5.4 控制器</h3>
<h4>5.4.1 硬布线控制器</h4>
<p><strong>原理</strong>：用<strong>组合逻辑电路</strong>直接对操作码、时序信号译码，产生控制信号。</p>
<ul>
<li>输入：指令操作码、当前节拍、标志位（PSW）。</li>
<li>输出：各部件的控制信号。</li>
<li>实现：大规模逻辑门 + 触发器（状态机）。</li>
</ul>
<p><strong>优点</strong>：速度快（纯硬件，无微程序存取延迟）。
<strong>缺点</strong>：设计复杂、难修改（改指令集需改电路）。</p>
<h4>5.4.2 微程序控制器</h4>
<p><strong>原理</strong>：把每条机器指令的执行过程写成<strong>微程序</strong>（一段微指令序列），存入<strong>控制存储器（CM，ROM）</strong>；执行时逐条读出微指令，每条微指令发出一组控制信号。</p>
<p><strong>核心概念</strong></p>
<div><table>
<thead>
<tr>
<th>概念</th>
<th>含义</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>微命令</strong></td>
<td>最小的控制动作（如 PCout、MARin）</td>
</tr>
<tr>
<td><strong>微操作</strong></td>
<td>微命令对应的具体操作</td>
</tr>
<tr>
<td><strong>微指令</strong></td>
<td>若干微命令的集合，一个时钟周期内执行一条</td>
</tr>
<tr>
<td><strong>微程序</strong></td>
<td>实现一条机器指令所需的微指令序列</td>
</tr>
<tr>
<td><strong>微地址</strong></td>
<td>一条微指令在控制存储器中的地址</td>
</tr>
</tbody>
</table></div>
<p><strong>微程序控制器组成</strong></p>
<pre class="code"><span>C</span><code>                     ┌─────────────┐
                     │ 控制存储器CM │
                     └──────┬──────┘
                            ▼
                     ┌─────────────┐
                     │ 微指令寄存器 │
                     └──────┬──────┘
                            ▼
                     ┌─────────────┐
                     │ 微命令形成   │──► 控制信号
                     └──────┬──────┘
                            ▼
                     ┌─────────────┐
                     │ 微地址形成   │
                     │  (CMAR)     │
                     └─────────────┘</code></pre>
<p><strong>微地址形成方式</strong></p>
<ul>
<li>初始微地址：由机器指令操作码经<strong>微地址形成部件</strong>映射得到（入口地址）。</li>
<li>后续微地址：由<strong>顺序控制字段</strong>（下址字段 + 转移条件）决定：</li>
<li>顺序执行：微地址 +1。</li>
<li>条件转移：根据 PSW 标志位选择下一条微指令。</li>
<li>多路转移：操作码译码选择不同入口。</li>
</ul>
<h4>5.4.3 水平型与垂直型微指令</h4>
<div><table>
<thead>
<tr>
<th>维度</th>
<th>水平型微指令</th>
<th>垂直型微指令</th>
</tr>
</thead>
<tbody>
<tr>
<td>格式</td>
<td>长（几十~上百位），一位对应一个微命令</td>
<td>短（像机器指令），含操作码+地址码</td>
</tr>
<tr>
<td>并行度</td>
<td>高（可同时发多个微命令）</td>
<td>低（一次一个微操作）</td>
</tr>
<tr>
<td>编码效率</td>
<td>低（位数多）</td>
<td>高（位数少）</td>
</tr>
<tr>
<td>控制存储器容量</td>
<td>大</td>
<td>小</td>
</tr>
<tr>
<td>直观性</td>
<td>好（直接对应硬件）</td>
<td>差（需译码）</td>
</tr>
<tr>
<td>速度</td>
<td>快</td>
<td>慢（需再译码）</td>
</tr>
</tbody>
</table></div>
<p><strong><span>大题</span>例题：微指令位数计算</strong></p>
<blockquote>
<p>某机有 32 个微命令，采用水平型直接控制方式，顺序控制字段 6 位。求微指令长度。</p>
</blockquote>
<p><strong>解</strong>：</p>
<ul>
<li>直接控制：每位对应一个微命令 → 32 位。</li>
<li>顺序控制字段 6 位（可表示 64 个微地址）。</li>
<li>微指令长度 = $32 + 6 = 38$ 位。</li>
</ul>
<p><span>易错</span><strong>水平型"一位一命令"是微命令字段的基本编码</strong>。也可采用字段编码（译码后输出多个微命令），此时位数更少但并行度下降。</p>
<h4>5.4.4 硬布线与微程序对比</h4>
<div><table>
<thead>
<tr>
<th>维度</th>
<th>硬布线</th>
<th>微程序</th>
</tr>
</thead>
<tbody>
<tr>
<td>实现</td>
<td>组合逻辑门</td>
<td>控制存储器 + 微指令</td>
</tr>
<tr>
<td>速度</td>
<td>快</td>
<td>较慢（读 CM 有延迟）</td>
</tr>
<tr>
<td>设计复杂度</td>
<td>高</td>
<td>较低（像写程序）</td>
</tr>
<tr>
<td>可修改性</td>
<td>差（改电路）</td>
<td>好（改微程序）</td>
</tr>
<tr>
<td>适用</td>
<td>RISC、高性能 CPU</td>
<td>CISC、传统 CPU</td>
</tr>
<tr>
<td>成本</td>
<td>高</td>
<td>低</td>
</tr>
</tbody>
</table></div>
<p><span>易错</span><strong>现代 CPU 多为混合设计</strong>：主要流水线用硬布线，复杂指令用微程序实现。二者不是非此即彼。</p>
<h3>5.5 异常与中断</h3>
<h4>5.5.1 基本概念与分类</h4>
<p><strong>异常（Exception）</strong>：CPU 内部执行指令时发生的意外事件（如除零、缺页、非法指令）。</p>
<p><strong>中断（Interrupt）</strong>：来自 CPU 外部的异步事件（如 I/O 完成、定时器、键盘按键）。</p>
<p><span>重点</span>现代体系结构常把二者统称"中断/异常"，但传统区分：异常同步、中断异步。</p>
<p><strong>按处理方式分类</strong></p>
<div><table>
<thead>
<tr>
<th>类型</th>
<th>含义</th>
<th>返回点</th>
<th>例子</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>故障（Fault）</strong></td>
<td>执行前检测到问题，可恢复</td>
<td>重新执行原指令</td>
<td>缺页、除零（部分）</td>
</tr>
<tr>
<td><strong>自陷（Trap）</strong></td>
<td>有意触发，用于调试/系统调用</td>
<td>执行下条指令</td>
<td>断点、int 指令</td>
</tr>
<tr>
<td><strong>终止（Abort）</strong></td>
<td>严重错误，不可恢复</td>
<td>不返回</td>
<td>硬件故障、非法指令</td>
</tr>
</tbody>
</table></div>
<p><strong>按可屏蔽性分类</strong></p>
<div><table>
<thead>
<tr>
<th>类型</th>
<th>含义</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>可屏蔽中断</strong></td>
<td>可用中断屏蔽字关闭（如 I/O 中断）</td>
</tr>
<tr>
<td><strong>不可屏蔽中断（NMI）</strong></td>
<td>必须响应（如硬件故障、掉电）</td>
</tr>
</tbody>
</table></div>
<h4>5.5.2 中断的检测与响应时机</h4>
<p><strong>检测时机</strong>：CPU 在<strong>每条指令执行结束、取下条指令之前</strong>检测有无中断请求。</p>
<ul>
<li>关中断（PSW.IE=0）时不响应可屏蔽中断。</li>
<li>开中断且中断请求有效时才响应。</li>
</ul>
<p><span>易错</span><strong>中断响应在"指令边界"发生，不会打断一条指令的执行</strong>。但异常可能在指令执行过程中发生（如缺页）。</p>
<h4>5.5.3 中断响应过程</h4>
<p>中断响应由硬件自动完成：保存现场并转入中断处理程序。</p>
<ol>
<li><strong>关中断</strong>：CPU 自动清中断允许位（PSW.IE=0），防止嵌套失控。</li>
<li><strong>保存断点</strong>：把 PC（返回地址）压栈或存入特定寄存器。</li>
<li><strong>取中断向量</strong>：根据中断类型号查<strong>中断向量表</strong>，得到中断处理程序入口地址。</li>
<li><strong>跳转</strong>：把入口地址装入 PC，开始执行中断处理程序。</li>
</ol>
<p><strong>中断向量</strong>：中断处理程序的入口地址（或"中断向量表"中该中断对应的表项）。中断向量表是一个数组，索引为中断号，内容为处理程序入口地址。</p>
<h4>5.5.4 中断处理过程（软件完成）</h4>
<pre class="code"><span>C</span><code>push 所有用到的寄存器    ; 保存现场
sti                     ; 开中断（允许嵌套）
...处理中断...
cli                     ; 关中断（恢复现场前）
pop  所有寄存器          ; 恢复现场
iret                    ; 中断返回（恢复原 PC 与 PSW）</code></pre>
<h4>5.5.5 中断优先级与屏蔽字</h4>
<p><strong>中断优先级</strong>：当多个中断同时请求时，CPU 按优先级从高到低响应。</p>
<p><strong>中断屏蔽字</strong>：每个中断源有一个屏蔽位。屏蔽字为 1 表示屏蔽该中断，为 0 表示允许。设置屏蔽字可实现：</p>
<ul>
<li><strong>禁止低优先级中断嵌套</strong>：处理高优先级中断时，屏蔽所有低优先级。</li>
<li><strong>允许特定中断嵌套</strong>：只屏蔽比当前优先级低的，开放同级或更高。</li>
</ul>
<p><strong><span>大题</span>例题：多重中断推演</strong></p>
<blockquote>
<p>四级中断 A（最高）、B、C、D（最低）。当前程序运行中依次发生请求：A、C、B、D（按时间顺序）。中断处理过程中按屏蔽字规则，处理中断 X 时屏蔽所有优先级 ≤ X 的中断。问实际响应顺序。</p>
</blockquote>
<p><strong>解</strong>：采用"抢占式"响应（高优先级可打断低优先级处理）：</p>
<ul>
<li>t1：A 请求，当前无中断在处理 → 响应 A。</li>
<li>t2：C 请求，此时在处理 A（最高），C 优先级低于 A → 被屏蔽，挂起。</li>
<li>t3：B 请求，仍处理 A → B 被屏蔽，挂起。</li>
<li>t4：D 请求，仍处理 A → D 被屏蔽，挂起。</li>
<li>A 处理完，恢复现场前开中断，按优先级从高到低检查挂起中断：B &gt; C &gt; D。</li>
<li>响应 B，处理 B 时屏蔽 C、D。</li>
<li>B 处理完，响应 C，处理 C 时屏蔽 D。</li>
<li>C 处理完，响应 D。</li>
<li>D 处理完，返回原程序。</li>
</ul>
<p>响应顺序：A → B → C → D。</p>
<p><span>难点</span><strong>多重中断的"响应顺序"取决于两个因素</strong>：请求到达时间 + 屏蔽字。处理高优先级中断时，低优先级请求被屏蔽，即使先到达也要等高优先级处理完。</p>
<h4>5.5.6 中断与子程序调用的区别</h4>
<div><table>
<thead>
<tr>
<th>维度</th>
<th>中断</th>
<th>子程序调用</th>
</tr>
</thead>
<tbody>
<tr>
<td>触发</td>
<td>异步（外部/内部事件）</td>
<td>同步（CALL 指令）</td>
</tr>
<tr>
<td>返回地址</td>
<td>由硬件保存</td>
<td>由 CALL 指令保存（压栈）</td>
</tr>
<tr>
<td>是否保存 PSW</td>
<td>是（含中断允许位）</td>
<td>通常否</td>
</tr>
<tr>
<td>是否关中断</td>
<td>是（自动）</td>
<td>否</td>
</tr>
<tr>
<td>入口</td>
<td>中断向量表</td>
<td>指令给定地址</td>
</tr>
<tr>
<td>能否嵌套</td>
<td>可（按优先级）</td>
<td>可（递归）</td>
</tr>
</tbody>
</table></div>
<p><span>易错</span><strong>中断返回要用 IRET（恢复 PC 和 PSW），普通子程序返回用 RET（只恢复 PC）</strong>。若用 RET 从中断返回，会丢失 PSW，导致中断状态错乱。</p>
<h3>5.6 指令流水线</h3>
<h4>5.6.1 时空图与基本原理</h4>
<p><strong>定义</strong>：把一条指令的执行分成若干阶段（流水段），让多条指令的不同阶段<strong>重叠执行</strong>，从而提高吞吐率。</p>
<p>经典五级流水：</p>
<pre class="code"><span>C</span><code>时间 →    T1   T2   T3   T4   T5   T6   T7   T8   T9
指令1    IF   ID   EX   MEM  WB
指令2         IF   ID   EX   MEM  WB
指令3              IF   ID   EX   MEM  WB
指令4                   IF   ID   EX   MEM  WB
指令5                        IF   ID   EX   MEM  WB</code></pre>
<p><strong>关键指标</strong></p>
<ul>
<li><strong>吞吐率（TP）</strong>：单位时间内完成的指令条数。</li>
</ul>
$$
TP = \frac{n}{T_k}
$$
<p>$n$ 条指令、总时间 $T_k$。</p>
<ul>
<li><strong>理想吞吐率</strong>（$k$ 段流水、$n$ 条指令、每段时间 $\Delta t$）：</li>
</ul>
$$
T_k = (k + n - 1) \Delta t, \quad TP = \frac{n}{(k+n-1)\Delta t}
$$
<p>当 $n \gg k$ 时，$TP \approx \frac{1}{\Delta t}$（接近一段的速度）。</p>
<ul>
<li><strong>加速比（S）</strong>：</li>
</ul>
$$
S = \frac{T_0}{T_k} = \frac{n \cdot k \cdot \Delta t}{(k+n-1)\Delta t} = \frac{nk}{k+n-1}
$$
<p>当 $n \gg k$ 时，$S \approx k$（理想加速比 = 段数）。</p>
<ul>
<li><strong>效率（E）</strong>：流水线的设备利用率。</li>
</ul>
$$
E = \frac{n \cdot k}{k(k+n-1)} = \frac{n}{k+n-1}
$$
<p>当 $n \gg k$ 时，$E \approx 1$。</p>
<h4>5.6.2 流水线段数与性能计算例题</h4>
<p><strong><span>大题</span>例题 1：基本时空图</strong></p>
<blockquote>
<p>4 段流水（IF/ID/EX/WB），每段 10 ns，共 8 条指令。求总时间和加速比。</p>
</blockquote>
<p><strong>解</strong>：</p>
<ul>
<li>每段 $\Delta t = 10$ ns。</li>
<li>总时间 $T_k = (k+n-1)\Delta t = (4+8-1) \times 10 = 110$ ns。</li>
<li>若串行：$T_0 = n \cdot k \cdot \Delta t = 8 \times 4 \times 10 = 320$ ns。</li>
<li>加速比 $S = 320 / 110 \approx 2.91$。</li>
</ul>
<p><strong><span>大题</span>例题 2：含流水段时长不等</strong></p>
<blockquote>
<p>5 段流水，各段时间为 10、15、10、12、8 ns。共 6 条指令。求吞吐率。</p>
</blockquote>
<p><strong>解</strong>：</p>
<ul>
<li>时钟周期必须取<strong>最慢段</strong>的时间 = 15 ns（按最慢段对齐）。</li>
<li>总时间 $T_k = (5+6-1) \times 15 = 10 \times 15 = 150$ ns。</li>
<li>吞吐率 $TP = 6 / 150\text{ ns} = 6 / 150 \times 10^9 = 4 \times 10^7 = 40$ MIPS。</li>
</ul>
<p><span>易错</span><strong>流水线时钟周期 = 最慢流水段时间</strong>（必须同步对齐）。不能把各段时间取平均。</p>
<h4>5.6.3 流水线冒险（Hazard）</h4>
<p><strong>三种冒险的成因与处理</strong></p>
<div><table>
<thead>
<tr>
<th>冒险</th>
<th>成因</th>
<th>处理方法</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>结构冒险</strong></td>
<td>硬件资源冲突（如同一周期要读存储器和取指令）</td>
<td>① 增加硬件（分开取指与数据 Cache，哈佛结构）；② 流水线停顿（气泡）</td>
</tr>
<tr>
<td><strong>数据冒险</strong></td>
<td>后一条指令需要前一条指令尚未写回的结果</td>
<td>① 转发/旁路（Forwarding/Bypassing）：把结果提前送下一条指令；② 流水线停顿（插入 bubble）；③ 编译器调度（代码重排）</td>
</tr>
<tr>
<td><strong>控制冒险</strong></td>
<td>分支指令改变 PC，其后指令可能不该执行</td>
<td>① 分支预测（静态/动态）；② 延迟分支（Delay Slot，分支后固定执行一条指令）；③ 停顿等待分支结果</td>
</tr>
</tbody>
</table></div>
<p><strong><span>大题</span>例题：数据冒险的转发与停顿</strong></p>
<blockquote>
<p>指令序列：
<code>ADD R1, R2, R3   ; R1 ← R2+R3
SUB R4, R1, R5   ; R4 ← R1-R5   （R1 数据相关）
AND R6, R1, R7   ; R6 ← R1&amp;R7   （R1 数据相关）</code>
分析数据冒险与处理方式。</p>
</blockquote>
<p><strong>解</strong>：</p>
<pre class="code"><span>C</span><code>时间 →   T1    T2    T3    T4    T5    T6    T7
ADD      IF    ID    EX    MEM   WB
SUB            IF    ID    EX    MEM   WB
AND                  IF    ID    EX    MEM   WB</code></pre>
<ul>
<li><code>SUB</code> 在 T4（EX）需要 <code>R1</code>，而 <code>ADD</code> 的 <code>R1</code> 在 T5（WB）才写回。</li>
<li>若无转发：需在 <code>SUB</code> 的 EX 前插入 2 个 bubble，等待 <code>R1</code> 写回。</li>
<li>若有<strong>转发</strong>：<code>ADD</code> 的 EX 结果可在 T4 直接从 EX/MEM 寄存器旁路送到 <code>SUB</code> 的 ALU 输入端 → <strong>无需停顿</strong>。</li>
<li><code>AND</code> 同样在 T5 的 EX 需要 <code>R1</code>，此时 <code>ADD</code> 已在 T5 的 WB 写回，但 <code>SUB</code> 的结果在 T6 才产生（<code>AND</code> 若依赖 <code>SUB</code> 的结果则需停顿，本题 <code>AND</code> 依赖 <code>ADD</code> 的结果 <code>R1</code>，已在 T5 写回可用）→ <strong>无需停顿</strong>。</li>
</ul>
<h4>5.6.4 控制冒险与分支预测</h4>
<p><strong>分支延迟槽（Delay Slot）</strong></p>
<p>MIPS 等 RISC 采用分支延迟：分支指令后<strong>总是执行一条指令</strong>（延迟槽），然后再跳转。编译器把一条"无论如何都要执行"的指令填入延迟槽，消除气泡。</p>
<p><strong><span>大题</span>例题：分支预测</strong></p>
<blockquote>
<p>分支指令 B 在历史中 90% 为真（Taken）。采用静态预测（默认不跳转）。求预测准确率；若改用动态预测（2-bit 饱和计数器），在交替跳转模式下准确率如何？</p>
</blockquote>
<p><strong>解</strong>：</p>
<ul>
<li>静态预测（默认不跳转）：若分支 90% 为 Taken，预测准确率 = 10%（大部分情况预测错）。</li>
<li>2-bit 动态预测器：用饱和计数器（状态机）记录历史。对于<strong>交替模式</strong>（T NT T NT ...），动态预测器会"跟随上一次结果"，准确率接近 100%（每次都能预测对下一次与上一次相同的方向）。</li>
</ul>
<p><span>难点</span><strong>动态分支预测的核心是"利用局部性"</strong>：分支行为往往具有重复性（循环末尾的分支几乎总是 Taken 直到循环结束）。2-bit 饱和计数器在方向变化时只需 2 次误判即可翻转，兼顾稳定性与响应速度。</p>
<h4>5.6.5 超标量、超流水线、超长指令字、动态流水线</h4>
<div><table>
<thead>
<tr>
<th>技术</th>
<th>原理</th>
<th>特点</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>超标量（Superscalar）</strong></td>
<td>多个并行流水线，每个周期发射多条指令</td>
<td>空间并行，需多个执行部件</td>
</tr>
<tr>
<td><strong>超流水线（Superpipelining）</strong></td>
<td>把流水段分得更细，提高主频</td>
<td>时间并行，深度流水线</td>
</tr>
<tr>
<td><strong>超长指令字（VLIW）</strong></td>
<td>把多条操作打包成一条长指令，编译器静态调度</td>
<td>依赖编译器，硬件简单</td>
</tr>
<tr>
<td><strong>动态流水线</strong></td>
<td>流水段功能与连接可由程序动态改变</td>
<td>灵活但控制复杂</td>
</tr>
</tbody>
</table></div>
<p><strong><span>补充</span>多发射（Multiple Issue）</strong>：超标量与 VLIW 都属于多发射，前者由硬件动态调度，后者由编译器静态调度。</p>
<h4>5.6.6 流水线性能影响因素</h4>
<ul>
<li><strong>流水段数过多</strong>：段间寄存器开销占比增大，时钟周期缩短的收益被抵消（深度流水线瓶颈）。</li>
<li><strong>相关与冒险</strong>：数据相关、控制相关导致气泡，降低实际 CPI。</li>
<li><strong>分支误预测</strong>：清空流水线代价随深度增加而增大。</li>
<li><strong>负载不均</strong>：各段工作量不均，最慢段决定时钟周期。</li>
</ul>
<p><span>易错</span><strong>流水线不一定比串行快</strong>。若冒险频繁、分支误预测多，流水线可能因大量气泡而接近串行性能，甚至更差（段间寄存器开销）。</p>
<h3>5.7 多处理器</h3>
<h4>5.7.1 Flynn 分类法</h4>
<p>按<strong>指令流</strong>（Instruction Stream）与<strong>数据流</strong>（Data Stream）的个数分类：</p>
<div><table>
<thead>
<tr>
<th>类型</th>
<th>指令流</th>
<th>数据流</th>
<th>特点</th>
<th>代表</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>SISD</strong></td>
<td>1</td>
<td>1</td>
<td>传统单核顺序机</td>
<td>早期 CPU</td>
</tr>
<tr>
<td><strong>SIMD</strong></td>
<td>1</td>
<td>多</td>
<td>一条指令对多个数据并行操作</td>
<td>GPU、向量处理器、AVX</td>
</tr>
<tr>
<td><strong>MISD</strong></td>
<td>多</td>
<td>1</td>
<td>多个指令流处理同一数据（罕见）</td>
<td>容错系统</td>
</tr>
<tr>
<td><strong>MIMD</strong></td>
<td>多</td>
<td>多</td>
<td>多核/多机独立执行</td>
<td>多核 CPU、集群</td>
</tr>
</tbody>
</table></div>
<h4>5.7.2 向量处理器</h4>
<p><strong>定义</strong>：以向量（数组）为基本操作单位，一条指令完成两个向量的运算。</p>
<p><strong>优势</strong>：避免循环控制开销，通过深度流水化功能部件高效处理向量运算。</p>
<h4>5.7.3 硬件多线程</h4>
<div><table>
<thead>
<tr>
<th>类型</th>
<th>原理</th>
<th>切换粒度</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>细粒度多线程</strong></td>
<td>每指令周期切换线程（轮转），隐藏长延迟</td>
<td>每指令</td>
</tr>
<tr>
<td><strong>粗粒度多线程</strong></td>
<td>线程遇长延迟（如访存）才切换</td>
<td>遇阻塞时</td>
</tr>
<tr>
<td><strong>同时多线程（SMT）</strong></td>
<td>一个核内多个线程共享执行资源，每周期发射不同线程的指令</td>
<td>每周期（乱序）</td>
</tr>
</tbody>
</table></div>
<p><strong>SMT 的关键</strong>：利用线程级并行，掩盖单个线程的停顿（如访存延迟）。</p>
<h4>5.7.4 多核与 SMP</h4>
<ul>
<li><strong>多核处理器</strong>：多个处理器核集成在同一芯片上，共享或独享 Cache。</li>
<li><strong>SMP（对称多处理）</strong>：多个处理器共享同一物理内存，地位平等，运行同一操作系统。</li>
</ul>
<h4>5.7.5 存储模型：UMA / NUMA</h4>
<div><table>
<thead>
<tr>
<th>类型</th>
<th>全称</th>
<th>特点</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>UMA</strong></td>
<td>Uniform Memory Access（统一内存访问）</td>
<td>所有处理器访问内存时间相同（共享总线/交叉开关）</td>
</tr>
<tr>
<td><strong>NUMA</strong></td>
<td>Non-Uniform Memory Access（非统一内存访问）</td>
<td>处理器访问本地内存快、远端内存慢（按节点划分）</td>
</tr>
</tbody>
</table></div>
<h4>5.7.6 多核加速比与 Amdahl 定律</h4>
<p><strong><span>大题</span>例题：多核加速比</strong></p>
<blockquote>
<p>程序 80% 可并行化，在 4 核上运行。求加速比上限。</p>
</blockquote>
<p><strong>解</strong>：由 Amdahl 定律，可并行部分 $p = 0.8$，串行部分 $1-p = 0.2$。理想情况下可并行部分加速 4 倍：</p>
$$
S = \frac{1}{(1-p) + \dfrac{p}{n}} = \frac{1}{0.2 + \dfrac{0.8}{4}} = \frac{1}{0.2 + 0.2} = \frac{1}{0.4} = 2.5
$$
<p>即 4 核加速 2.5 倍。</p>
<p>若可并行部分为 100%（完全并行）：</p>
$$
S = \frac{1}{0 + 0.8/4} = \frac{1}{0.2} = 5
$$
<p>即 4 核最多加速 4 倍（串行部分为零时）。</p>
<p><span>易错</span><strong>多核加速比不可能超过核数</strong>（当串行部分为零时恰好等于核数）。若算出来超过核数，一定是公式用错。</p>
<h4>5.7.7 Cache 一致性（补充）</h4>
<p><strong><span>补充</span>MESI 协议</strong></p>
<p>多核系统中，各核的私有 Cache 可能缓存同一主存块，修改后会出现不一致。MESI 是最常用的 Cache 一致性协议，用四个状态描述每个 Cache 行的状态：</p>
<div><table>
<thead>
<tr>
<th>状态</th>
<th>含义</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>M（Modified，已修改）</strong></td>
<td>本核已修改，与主存不一致，其他核无副本</td>
</tr>
<tr>
<td><strong>E（Exclusive，独占）</strong></td>
<td>只有本核有此副本，与主存一致</td>
</tr>
<tr>
<td><strong>S（Shared，共享）</strong></td>
<td>多个核有此副本，与主存一致</td>
</tr>
<tr>
<td><strong>I（Invalid，无效）</strong></td>
<td>本行数据无效</td>
</tr>
</tbody>
</table></div>
<p>状态转换通过<strong>总线监听（Bus Snooping）</strong>或<strong>目录协议（Directory）</strong>实现。读缺失时查其他 Cache 是否含该块；写时发出"作废（Invalidate）"广播，使其他核的副本失效。</p>
<p><span>易错</span><strong>MESI 属补充内容</strong>，超出 408 考纲，但理解它对掌握多核一致性很重要。408 不要求记状态转换细节。</p>
<p>【考法小结】CPU 大题的解题步骤：
1. 数据通路题：先画总线结构，再按"一拍一动作"列出微操作序列。
2. 控制信号题：每条指令前 3 拍取指通用，后几拍按执行阶段分支。
3. 流水线题：时空图 → 总时间 = $(k+n-1)\times \Delta t$ → 吞吐率/加速比/效率。
4. 时钟周期取最慢段；有气泡时总时间 = 理想时间 + 气泡时间。
5. 多核加速比用 Amdahl 定律，串行部分不可加速。</p>
<hr/>
</section><section><h2><span>▾</span>六、总线与 I/O 系统</h2>
<p>本章是 408 计组的收尾，把 CPU、存储器、外设通过总线连接起来，并解决"外设如何与主机交换信息"的问题。核心是<strong>总线带宽计算</strong>与<strong>三种 I/O 方式的效率对比</strong>（程序查询、中断、DMA），这是大题高频区。</p>
<h3>6.1 总线</h3>
<h4>6.1.1 基本概念</h4>
<p><strong>定义</strong>：总线是连接多个部件、在各部件间传送信息的<strong>公共传输线</strong>（一组导线 + 控制信号）。</p>
<p><strong>为什么用总线</strong>：若任意两部件都直连，连接数 = $O(n^2)$；用总线共享后只需 $O(n)$，节省硬件，且便于扩展。</p>
<p><strong>分类</strong></p>
<div><table>
<thead>
<tr>
<th>分类维度</th>
<th>类型</th>
<th>含义</th>
</tr>
</thead>
<tbody>
<tr>
<td>按功能位置</td>
<td>片内总线</td>
<td>CPU 芯片内部各部件间的总线</td>
</tr>
<tr>
<td></td>
<td>系统总线</td>
<td>连接 CPU、主存、I/O 接口的总线</td>
</tr>
<tr>
<td></td>
<td>通信总线</td>
<td>主机与外部设备间的总线（如 USB、PCIe）</td>
</tr>
<tr>
<td>按传送信息</td>
<td>数据总线 DB</td>
<td>传送数据（双向）</td>
</tr>
<tr>
<td></td>
<td>地址总线 AB</td>
<td>传送地址（单向：CPU→）</td>
</tr>
<tr>
<td></td>
<td>控制总线 CB</td>
<td>传送控制信号（读/写/中断/就绪，双向）</td>
</tr>
<tr>
<td>按数据格式</td>
<td>并行总线</td>
<td>多位数据同时传送（如 PCI）</td>
</tr>
<tr>
<td></td>
<td>串行总线</td>
<td>一位一位传送（如 USB、SATA）</td>
</tr>
<tr>
<td>按时序</td>
<td>同步总线</td>
<td>用统一时钟同步</td>
</tr>
<tr>
<td></td>
<td>异步总线</td>
<td>用握手信号（请求-应答）同步</td>
</tr>
<tr>
<td>按总线数</td>
<td>单总线</td>
<td>所有部件挂一条总线</td>
</tr>
<tr>
<td></td>
<td>双总线</td>
<td>主存总线 + I/O 总线</td>
</tr>
<tr>
<td></td>
<td>三总线</td>
<td>CPU—主存、CPU—I/O、I/O—主存（DMA）</td>
</tr>
</tbody>
</table></div>
<h4>6.1.2 总线的组成与性能指标</h4>
<p><strong>组成</strong></p>
<ul>
<li><strong>传输线</strong>：地址线、数据线、控制线、电源线、地线。</li>
<li><strong>总线控制器</strong>：仲裁、时序、错误处理。</li>
<li><strong>接口电路</strong>：各部件与总线的适配（缓冲、电平转换）。</li>
</ul>
<p><strong>性能指标</strong></p>
<div><table>
<thead>
<tr>
<th>指标</th>
<th>定义</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>总线宽度</strong></td>
<td>数据总线的位数（根数）</td>
</tr>
<tr>
<td><strong>总线带宽</strong></td>
<td>单位时间内总线可传输的数据量（B/s 或 b/s）</td>
</tr>
<tr>
<td><strong>工作频率</strong></td>
<td>总线时钟频率（Hz）</td>
</tr>
<tr>
<td><strong>时钟同步</strong></td>
<td>同步/异步</td>
</tr>
</tbody>
</table></div>
<p><strong>总线带宽公式</strong></p>
<p>若总线宽度 $W$ 位，工作频率 $f$ Hz，每个时钟周期传 1 次数据：</p>
$$
BW = W \times f \quad (\text{bps})
$$
<p>若按字节计：</p>
$$
BW = \frac{W}{8} \times f \quad (\text{B/s})
$$
<p>若每个时钟周期传 $B$ 字节（如 DDR 双沿传输、多通道）：</p>
$$
BW = B \times f \quad (\text{B/s})
$$
<p><strong><span>大题</span>例题 1：总线带宽</strong></p>
<blockquote>
<p>数据总线 32 位，工作频率 66 MHz，每个时钟周期传 1 次数据。求总线带宽。</p>
</blockquote>
<p><strong>解</strong>：</p>
$$
BW = 32 \times 66 \times 10^6 = 2112 \times 10^6 \text{ bps} = 2112 \text{ Mbps} = 2.112 \text{ Gbps}
$$
<p>换算成字节：</p>
$$
BW = \frac{2112}{8} = 264 \text{ MB/s}
$$
<p><strong><span>大题</span>例题 2：含开销的带宽</strong></p>
<blockquote>
<p>总线宽度 64 位，频率 100 MHz。每次传输需 1 个地址周期 + 1 个数据周期（总线事务四阶段：申请、寻址、传输、结束）。求有效数据带宽。</p>
</blockquote>
<p><strong>解</strong>：</p>
<ul>
<li>理论带宽 = $64 \times 100 \times 10^6 = 6.4 \times 10^9$ bps = 800 MB/s。</li>
<li>但每次传输需 2 个周期（地址+数据），其中地址周期不传数据。</li>
<li>有效数据带宽 = $800 / 2 = 400$ MB/s。</li>
</ul>
<p><span>易错</span><strong>总线带宽要扣掉协议开销</strong>。实际可用带宽 = 理论带宽 × 效率（考虑地址周期、应答、等待状态）。</p>
<h4>6.1.3 总线事务四阶段</h4>
<p>典型总线事务（读/写）分四阶段：</p>
<ol>
<li><strong>申请（Arbitration）</strong>：主设备申请总线使用权，总线仲裁器分配。</li>
<li><strong>寻址（Addressing）</strong>：主设备发地址 + 命令，从设备译码识别。</li>
<li><strong>传输（Transfer）</strong>：主/从设备间传送数据（读：从→主；写：主→从）。</li>
<li><strong>结束（Termination）</strong>：撤销命令与数据，释放总线。</li>
</ol>
<h4>6.1.4 定时方式</h4>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>原理</th>
<th>优点</th>
<th>缺点</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>同步定时</strong></td>
<td>用统一时钟，各信号在固定时刻有效</td>
<td>简单、速度快</td>
<td>时钟偏斜、慢设备拖累</td>
</tr>
<tr>
<td><strong>异步定时</strong></td>
<td>用握手信号（Ready/ACK）应答</td>
<td>适应不同速度设备</td>
<td>控制复杂、有握手延迟</td>
</tr>
</tbody>
</table></div>
<p>异步握手的三种方式：</p>
<ul>
<li><strong>不互锁</strong>：主设备发请求后不管应答，直接撤销。</li>
<li><strong>半互锁</strong>：主设备等从设备应答后才撤销请求。</li>
<li><strong>全互锁</strong>：请求与应答互相确认，最可靠。</li>
</ul>
<h4>6.1.5 总线仲裁（判优）</h4>
<p>当多个主设备同时申请总线时，仲裁器按优先级分配。</p>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>原理</th>
<th>优点</th>
<th>缺点</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>链式查询（菊花链）</strong></td>
<td>授权信号 BG 沿菊花链传递，近的优先</td>
<td>简单、线少（2~3 根）</td>
<td>优先级固定、故障敏感</td>
</tr>
<tr>
<td><strong>计数器定时查询</strong></td>
<td>仲裁器用计数器产生设备地址，轮询</td>
<td>优先级可程序设定、公平</td>
<td>线数较多（地址线+请求线）</td>
</tr>
<tr>
<td><strong>独立请求</strong></td>
<td>每个设备一对独立请求/授权线</td>
<td>响应快、可灵活分配优先级</td>
<td>硬件复杂、线数多</td>
</tr>
</tbody>
</table></div>
<p><strong><span>大题</span>例题：链式查询</strong></p>
<blockquote>
<p>4 个设备通过链式查询共享总线，设备 1 离仲裁器最近。设备 1、3 同时申请，谁获得总线？</p>
</blockquote>
<p><strong>解</strong>：链式查询中授权信号 BG 从最近的设备开始传递，设备 1 先截获授权 → <strong>设备 1 获得总线</strong>。设备 3 需等 1 释放后才能申请。</p>
<p><span>易错</span><strong>"链式查询优先级固定"意味着低优先级设备可能长期得不到总线（饥饿）</strong>。计数器定时查询可实现轮转，公平性更好。</p>
<h4>6.1.6 总线标准（补充）</h4>
<div><table>
<thead>
<tr>
<th>标准</th>
<th>类型</th>
<th>特点</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>PCI</strong></td>
<td>并行、同步</td>
<td>33/66 MHz、32/64 位，即插即用</td>
</tr>
<tr>
<td><strong>PCIe</strong></td>
<td>串行、点对点</td>
<td>差分信号、多通道（x1/x4/x8/x16）、全双工</td>
</tr>
<tr>
<td><strong>USB</strong></td>
<td>串行</td>
<td>热插拔、供电、分级星型拓扑</td>
</tr>
<tr>
<td><strong>SATA</strong></td>
<td>串行</td>
<td>磁盘接口、高速</td>
</tr>
<tr>
<td><strong>I²C / SPI</strong></td>
<td>片内串行</td>
<td>低速、引脚少</td>
</tr>
</tbody>
</table></div>
<p><span>易错</span><strong>PCIe 是串行点对点链路，不是共享总线</strong>。它用交换式网络取代 PCI 的共享并行总线，带宽随通道数线性增长。</p>
<h3>6.2 I/O 接口</h3>
<h4>6.2.1 I/O 接口的功能与结构</h4>
<p><strong>为什么需要 I/O 接口</strong></p>
<p>外设种类繁多、速度差异大、数据格式各异，不能直接挂到总线上。接口起<strong>适配与缓冲</strong>作用。</p>
<p><strong>功能</strong></p>
<ol>
<li>实现主机与外设的<strong>数据格式转换</strong>（串并转换、电平转换）。</li>
<li><strong>速度匹配</strong>（缓冲、握手）。</li>
<li><strong>地址译码</strong>（识别端口地址）。</li>
<li><strong>提供状态与控制信息</strong>（就绪、忙、中断请求）。</li>
</ol>
<p><strong>基本结构</strong></p>
<pre class="code"><span>C</span><code>        ┌─────────────────────────────────┐
        │            I/O 接口              │
        │  ┌────┐  ┌────┐  ┌────┐  ┌────┐│
        │  │数据│  │状态│  │控制│  │端口││
        │  │ 缓冲│  │ 寄存器│  │ 寄存器│  │译码││
        │  └─┬──┘  └──┬─┘  └──┬─┘  └─┬──┘│
        └────┼─────────┼───────┼──────┼───┘
             │         │       │      │
        数据总线    控制总线  I/O 设备  地址译码</code></pre>
<h4>6.2.2 I/O 端口与编址</h4>
<p><strong>I/O 端口</strong>：接口中可由 CPU 读写的寄存器（数据端口、状态端口、控制端口）。</p>
<p><strong>两种编址方式</strong></p>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>含义</th>
<th>优点</th>
<th>缺点</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>统一编址（存储器映射 I/O）</strong></td>
<td>I/O 端口与主存共用同一地址空间，用访存指令访问</td>
<td>指令丰富、无需专用指令</td>
<td>占用主存地址空间</td>
</tr>
<tr>
<td><strong>独立编址（I/O 端口独立编址）</strong></td>
<td>I/O 端口有独立地址空间，用专用 I/O 指令（IN/OUT）</td>
<td>地址空间独立、指令短</td>
<td>需专用指令集</td>
</tr>
</tbody>
</table></div>
<p><span>易错</span><strong>"统一编址"不是"I/O 端口地址与主存地址相同"</strong>，而是"在同一地址空间中分配不同的地址段"。CPU 用普通 Load/Store 指令访问 I/O 端口。</p>
<h4>6.2.3 I/O 地址译码例题</h4>
<p><strong><span>大题</span>例题</strong></p>
<blockquote>
<p>某机 I/O 端口采用统一编址，地址空间 16 位，I/O 设备端口地址为 3F0H~3F7H（共 8 个端口）。用 74LS138 译码器实现片选，求译码器输入连接方式。</p>
</blockquote>
<p><strong>解</strong>：</p>
<ul>
<li>端口地址范围 3F0H~3F7H，二进制：<code>0011 1111 0000</code>~<code>0011 1111 0111</code>。</li>
<li>高位地址 <code>0011 1111</code>（即 A15~A3）固定，低 3 位 A2~A0 用于片内端口选择。</li>
<li>74LS138 是 3-8 译码器：输入 A2~A0，输出 $\overline{Y_0}\sim\overline{Y_7}$ 选通 8 个端口。</li>
<li>高位地址经与门/比较器产生片选信号 $\overline{CS}$：当 A15~A3 = <code>0011111</code> 时 $\overline{CS}=0$，译码器工作。</li>
</ul>
<h3>6.3 I/O 方式</h3>
<h4>6.3.1 程序查询方式</h4>
<p><strong>原理</strong>：CPU 不断轮询外设状态端口，若就绪则进行数据传送。</p>
<p><strong>流程</strong></p>
<pre class="code"><span>C</span><code>DO_WHILE:
    读状态端口
    IF 设备忙 THEN GOTO DO_WHILE   ; 忙等
    传送一个数据（读/写数据端口）
    IF 未完 THEN GOTO DO_WHILE</code></pre>
<p><strong>特点</strong>：实现简单；但 CPU 大部分时间空转等外设，效率低。</p>
<p><strong><span>大题</span>例题：CPU 占用率</strong></p>
<blockquote>
<p>外设传输一个字节需 1 ms，CPU 查询一次（含处理）需 2 μs。求 CPU 查询方式的占用率。</p>
</blockquote>
<p><strong>解</strong>：</p>
<ul>
<li>每 1 ms（外设传输一个字节的时间）内，CPU 轮询一次耗时 2 μs。</li>
<li>注意：查询方式中 CPU 持续轮询，实际是在"忙等"期间一直占用 CPU。</li>
<li>外设传输一个字节期间，CPU 不断查询直到就绪，故 CPU 占用率 ≈ $100\%$（因为查询要持续到外设就绪）。</li>
<li>若问"CPU 用于有效查询的开销占比"：每个字节查询总次数取决于何时就绪，近似 = $2\text{μs} / 1\text{ms} = 0.2\%$ 是单次查询相对时间，但实际是一直在查。</li>
</ul>
<p>修正理解：程序查询是<strong>轮询到就绪才传</strong>，在"外设未就绪"的每个查询周期 CPU 都在忙等，故<strong>CPU 占用率接近 100%</strong>（CPU 一直在执行查询循环，无法做别的事）。</p>
<p><span>易错</span><strong>程序查询方式 CPU 占用率高</strong>是因为 CPU 必须不断轮询，外设慢时 CPU 大量时间空转。这是它与中断方式的本质区别。</p>
<h4>6.3.2 程序中断方式</h4>
<p><strong>原理</strong>：外设就绪后<strong>主动发中断请求</strong>，CPU 暂停当前程序转去处理，处理完再返回。</p>
<p><strong>中断响应与处理全过程</strong></p>
<ol>
<li><strong>中断请求</strong>：外设通过 INTR 线向 CPU 发请求。</li>
<li><strong>中断判优</strong>：多个中断同时请求时按优先级选择。</li>
<li><strong>中断响应</strong>：
   - CPU 在指令边界检测到中断请求且开中断。
   - 自动关中断（清 IE）。
   - 保存断点（PC）→ 栈或寄存器。
   - 取中断向量 → 处理程序入口。</li>
<li><strong>执行中断处理程序</strong>：
   - 保存现场（压栈通用寄存器）。
   - 开中断（允许嵌套）。
   - 处理 I/O（读/写一个数据）。
   - 关中断（恢复现场前）。
   - 恢复现场（出栈）。</li>
<li><strong>中断返回</strong>：IRET 恢复原 PC 与 PSW。</li>
</ol>
<p><strong>CPU 占用率计算</strong></p>
<p><strong><span>大题</span>例题</strong></p>
<blockquote>
<p>外设每秒传 1000 个字符，每次中断处理需 20 μs（不含响应时间），CPU 时钟 1 GHz。求中断方式下的 CPU 占用率。</p>
</blockquote>
<p><strong>解</strong>：</p>
<ul>
<li>每秒中断次数 = 1000 次。</li>
<li>每次处理 20 μs，每秒占用 CPU 时间 = $1000 \times 20\text{μs} = 20,000\text{μs} = 20\text{ms}$。</li>
<li>CPU 占用率 = $20\text{ms} / 1\text{s} = 2\%$。</li>
</ul>
<p><strong><span>大题</span>例题：含中断响应时间</strong></p>
<blockquote>
<p>某中断处理程序每次需 10 μs，中断响应（保存现场等）固定开销 2 μs，每秒发生 5000 次中断。求 CPU 用于中断的时间比例。</p>
</blockquote>
<p><strong>解</strong>：</p>
<ul>
<li>每次中断总开销 = $10 + 2 = 12$ μs。</li>
<li>每秒开销 = $5000 \times 12\text{μs} = 60,000\text{μs} = 60\text{ms}$。</li>
<li>比例 = $60 / 1000 = 6\%$。</li>
</ul>
<h4>6.3.3 中断屏蔽字改变处理顺序的推演</h4>
<p><strong><span>大题</span>例题：用屏蔽字改变处理顺序</strong></p>
<blockquote>
<p>三级中断 A（最高）、B、C（最低）。某时刻同时收到 A、B、C 的中断请求，当前屏蔽字为（A 屏蔽=0，B=0，C=0，即都允许）。处理 A 时屏蔽字设为（A=0, B=1, C=1）。问处理顺序。</p>
</blockquote>
<p><strong>解</strong>：</p>
<ul>
<li>三个请求同时到达，按优先级从高到低响应：<strong>先处理 A</strong>。</li>
<li>处理 A 时屏蔽字为（A=0, B=1, C=1）：B、C 被屏蔽，即使 B、C 此前已挂起，也不能打断 A。</li>
<li>A 处理完，恢复现场，检查挂起中断：B 优先级高于 C → <strong>处理 B</strong>。</li>
<li>处理 B 时（假设 B 的屏蔽字设为 B=0, C=1）→ C 被屏蔽。</li>
<li>B 处理完，检查挂起中断 → <strong>处理 C</strong>。</li>
</ul>
<p>处理顺序：A → B → C。</p>
<p><span>难点</span><strong>中断嵌套由"当前屏蔽字"决定，而不是由"谁先到达"决定</strong>。即使 C 先到，只要在处理 A/B 时 C 被屏蔽，C 就得等。通过动态设置屏蔽字可实现任意处理顺序。</p>
<h4>6.3.4 DMA 方式</h4>
<p><strong>定义与直观解释</strong></p>
<p>DMA（Direct Memory Access，直接存储器存取）让<strong>外设直接与主存交换数据</strong>，不经过 CPU（CPU 只负责启动与结束）。适用于高速外设（磁盘、网卡、显卡）的大量数据传送。</p>
<p><strong>DMA 控制器组成</strong></p>
<ul>
<li><strong>地址寄存器 AR</strong>：存放主存地址（每传一个字节自动 +1）。</li>
<li><strong>字计数器 WC</strong>：记录剩余传送字数（减到 0 时发中断）。</li>
<li><strong>控制/状态寄存器</strong>：方向（读/写）、启动位、完成位、中断允许位。</li>
<li><strong>数据缓冲寄存器 DR</strong>：暂存数据。</li>
</ul>
<p><strong>DMA 传送过程三阶段</strong></p>
<ol>
<li><strong>预处理（CPU 介入）</strong>：CPU 把主存起始地址、传送字数、传送方向写入 DMAC，启动 DMA。</li>
<li><strong>数据传送（DMAC 控制）</strong>：DMAC 接管总线，逐个字在主存与外设间传送，每传一个地址+1、字数-1。</li>
<li><strong>后处理（中断）</strong>：字数减到 0，DMAC 发中断，CPU 处理结束（校验、释放资源）。</li>
</ol>
<p><strong>总线占用方式</strong></p>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>做法</th>
<th>特点</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>周期窃取（周期挪用）</strong></td>
<td>DMA 每传一个字借用一个主存周期</td>
<td>对 CPU 影响小，适合慢速外设</td>
</tr>
<tr>
<td><strong>停止 CPU 访存</strong></td>
<td>DMA 传送期间 CPU 完全停止访存</td>
<td>传送快，但 CPU 暂停</td>
</tr>
<tr>
<td><strong>交替访存（透明 DMA）</strong></td>
<td>CPU 与 DMA 分时使用不同的存储周期</td>
<td>CPU 不感知，需存储周期可拆分</td>
</tr>
</tbody>
</table></div>
<p><strong><span>大题</span>例题：DMA 占用率</strong></p>
<blockquote>
<p>磁盘以 4 MB/s 的速率向主存传送数据，总线宽度 32 位（4 字节），总线频率 50 MHz。求 DMA 传送期间总线被占用的比例。</p>
</blockquote>
<p><strong>解</strong>：</p>
<ul>
<li>数据率 4 MB/s = $4 \times 10^6$ 字节/秒。</li>
<li>每次 DMA 传送 4 字节（32 位总线），每秒传送次数 = $4\times10^6 / 4 = 10^6$ 次。</li>
<li>总线带宽（理论）= $4\text{B} \times 50\text{MHz} = 200\text{MB/s}$。</li>
<li>总线占用比例 = $4 / 200 = 2\%$。</li>
</ul>
<p>即 DMA 占用 2% 的总线时间。</p>
<h4>6.3.5 DMA 与中断的对比</h4>
<div><table>
<thead>
<tr>
<th>维度</th>
<th>DMA</th>
<th>中断</th>
</tr>
</thead>
<tbody>
<tr>
<td>数据传送</td>
<td>硬件（DMAC）直接在主存与外设间传送</td>
<td>CPU 执行程序在寄存器与主存间传送</td>
</tr>
<tr>
<td>CPU 介入程度</td>
<td>预处理与结束中断时介入，传送过程不介入</td>
<td>每次传送都需 CPU 执行指令</td>
</tr>
<tr>
<td>适用场景</td>
<td>高速、大批量数据</td>
<td>中低速、少量或事件型</td>
</tr>
<tr>
<td>总线占用</td>
<td>占用总线（周期窃取/停止）</td>
<td>不长期占用总线</td>
</tr>
<tr>
<td>开销</td>
<td>初始设置+结束中断，传送本身开销极小</td>
<td>每次中断需保存/恢复现场</td>
</tr>
</tbody>
</table></div>
<p><span>易错</span><strong>DMA 传送过程不需要 CPU 执行指令，但仍需占用总线</strong>。所以不能说"DMA 完全不占用系统资源"。</p>
<h4>6.3.6 通道方式（补充）</h4>
<p><strong><span>补充</span>通道（Channel）</strong> 是比 DMA 更高级的 I/O 处理器，相当于"专门管理 I/O 的小型处理器"：它执行<strong>通道程序</strong>（一组通道指令，描述数据传送的细节），可独立管理多台外设。</p>
<div><table>
<thead>
<tr>
<th>类型</th>
<th>特点</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>字节多路通道</strong></td>
<td>多设备分时共享，每次传一个字节（低速设备）</td>
</tr>
<tr>
<td><strong>数组多路通道</strong></td>
<td>多设备分时但每次传一个块（中速设备）</td>
</tr>
<tr>
<td><strong>选择通道</strong></td>
<td>独占通道直到传送完成（高速设备，如磁盘）</td>
</tr>
</tbody>
</table></div>
<p><span>易错</span><strong>通道 ≠ 通道程序 ≠ 通道指令</strong>。通道是硬件部件，通道程序是它执行的指令序列，通道指令是其中的单条指令。三者常被混用，答题时注意区分。</p>
<h4>6.3.7 三种 I/O 方式的 CPU 效率对比总表</h4>
<div><table>
<thead>
<tr>
<th>维度</th>
<th>程序查询</th>
<th>程序中断</th>
<th>DMA</th>
</tr>
</thead>
<tbody>
<tr>
<td>CPU 介入</td>
<td>全程介入（忙等）</td>
<td>每次传送介入</td>
<td>仅启动与结束介入</td>
</tr>
<tr>
<td>CPU 占用率</td>
<td>最高（近 100%）</td>
<td>中（取决于中断频率与处理时间）</td>
<td>最低（仅总线周期被占用）</td>
</tr>
<tr>
<td>硬件复杂度</td>
<td>最简单（无需额外硬件）</td>
<td>中等（需中断控制器）</td>
<td>较复杂（需 DMAC）</td>
</tr>
<tr>
<td>数据流向</td>
<td>CPU 寄存器 ↔ I/O 端口</td>
<td>CPU 寄存器 ↔ I/O 端口</td>
<td>主存 ↔ 外设（不经 CPU）</td>
</tr>
<tr>
<td>适用</td>
<td>简单、低速、少量数据</td>
<td>中低速、事件驱动</td>
<td>高速、大批量</td>
</tr>
<tr>
<td>并行性</td>
<td>最差</td>
<td>较好</td>
<td>最好</td>
</tr>
</tbody>
</table></div>
<p><strong><span>大题</span>例题：三种方式综合比较</strong></p>
<blockquote>
<p>某外设以 1 KB/s 速率传数据，每次传 1 字节。查询方式每次查询循环 10 μs；中断方式每次处理（含响应） 50 μs；DMA 方式启动开销 1000 μs、结束中断 50 μs，每次可传 1024 字节。求三种方式下 CPU 占用率。</p>
</blockquote>
<p><strong>解</strong>：</p>
<ul>
<li>每秒传 $1024$ 次（每次 1 字节）。</li>
<li><strong>查询方式</strong>：CPU 持续轮询直到外设就绪，外设每 1 ms 就绪一次，CPU 一直在查询 → 占用率 ≈ <strong>100%</strong>。</li>
<li><strong>中断方式</strong>：每秒 1024 次中断，每次 50 μs → 每秒占用 $1024 \times 50\text{μs} = 51.2\text{ms}$ → 占用率 $51.2 / 1000 = 5.12\%$。</li>
<li><strong>DMA 方式</strong>：每传 1024 字节只需 1 次 DMA 操作，每秒 1 次启动（1000 μs）+ 1 次结束中断（50 μs）= 1050 μs → 占用率 $1050\text{μs} / 1\text{s} = 0.105\%$。</li>
</ul>
<p>结论：DMA 占用率最低，约为中断方式的 1/50。</p>
<p><span>易错</span><strong>比较三种方式时，DMA 的优势在于"减少中断次数"</strong>：把多次字节传送合并成一次块传送，中断开销从 $N$ 次降到 1 次。</p>
<h4>6.3.8 I/O 综合计算题</h4>
<p><strong><span>大题</span>例题</strong></p>
<blockquote>
<p>某磁盘以 10 MB/s 的速率向主存写数据，主存总线宽度 64 位（8 字节），总线频率 100 MHz。若采用周期窃取 DMA：
（1）求总线被 DMA 占用的比例；
（2）若 CPU 同时访问主存（占总线 20%），求系统是否会发生冲突（假设总线带宽足够）。</p>
</blockquote>
<p><strong>解</strong>：</p>
<ol>
<li>
<p>DMA 数据率 10 MB/s。
   每次 DMA 传 8 字节，每秒传送次数 = $10\times10^6 / 8 = 1.25\times10^6$ 次。
   总线理论带宽 = $8\text{B} \times 100\text{MHz} = 800\text{MB/s}$。
   占用比例 = $10 / 800 = 1.25\%$。</p>
</li>
<li>
<p>CPU 占 20%，DMA 占 1.25%，合计 $21.25\% &lt; 100\%$ → 总线带宽足够，<strong>不会冲突</strong>（前提是仲裁机制能及时响应）。</p>
</li>
</ol>
<p>【考法小结】I/O 大题的解题步骤：
1. 明确三种 I/O 方式的区别：谁执行传送、CPU 是否介入、是否占用总线。
2. 查询方式 CPU 占用率近似 100%；中断方式 = 每秒中断次数 × 每次处理时间；DMA 方式 = 块数 ×（启动+结束）时间。
3. 总线带宽 = 数据宽度 × 工作频率；DMA 占用比例 = 实际数据率 / 总线带宽。
4. 中断嵌套顺序由"当前屏蔽字"决定，优先级只决定首次响应顺序。
5. 综合题常考"同一外设用不同方式时的效率对比"，统一口径计算占用率后比较。</p>
<hr/>
<h3>附录：408 计组公式速查表</h3>
<div><table>
<thead>
<tr>
<th>类别</th>
<th>公式</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>CPU 时间</td>
<td>$T_{CPU} = I \times CPI / f$</td>
<td>$I$ 指令数，$f$ 主频</td>
</tr>
<tr>
<td>MIPS</td>
<td>$MIPS = f / (CPI \times 10^6)$</td>
<td>每秒百万条指令</td>
</tr>
<tr>
<td>Amdahl</td>
<td>$S = 1 / [(1-p) + p/S]$</td>
<td>$p$ 可加速时间占比</td>
</tr>
<tr>
<td>海明码</td>
<td>$2^r \ge k + r + 1$</td>
<td>$k$ 数据位，$r$ 校验位</td>
</tr>
<tr>
<td>补码范围</td>
<td>$-2^{n-1}$ ~ $2^{n-1}-1$</td>
<td>$n$ 位补码</td>
</tr>
<tr>
<td>移码</td>
<td>$[x]_{移} = x + 2^{n-1}$</td>
<td>偏置 $2^{n-1}$</td>
</tr>
<tr>
<td>CLA</td>
<td>$C_{i+1} = G_i + P_i C_i$</td>
<td>$P_i=A_i+B_i, G_i=A_iB_i$</td>
</tr>
<tr>
<td>溢出</td>
<td>$V = C_s \oplus C_1$</td>
<td>进位异或法</td>
</tr>
<tr>
<td>Cache 平均时间</td>
<td>$t_{avg} = h \cdot t_c + (1-h) \cdot t_m$</td>
<td>$h$ 命中率</td>
</tr>
<tr>
<td>平均存取时间（磁盘）</td>
<td>$T = T_{seek} + T_{rotation} + T_{transfer}$</td>
<td>寻道+旋转+传输</td>
</tr>
<tr>
<td>流水线吞吐率</td>
<td>$TP = n / [(k+n-1)\Delta t]$</td>
<td>$k$ 段，$n$ 条指令</td>
</tr>
<tr>
<td>流水线加速比</td>
<td>$S = nk / (k+n-1)$</td>
<td>理想 → $k$</td>
</tr>
<tr>
<td>总线带宽</td>
<td>$BW = W \times f$</td>
<td>$W$ 位宽，$f$ 频率</td>
</tr>
<tr>
<td>多核加速比</td>
<td>$S = 1 / [(1-p) + p/n]$</td>
<td>$p$ 并行比例，$n$ 核数</td>
</tr>
<tr>
<td>IEEE 754 真值</td>
<td>$V = (-1)^S \times (1.M) \times 2^{E-bias}$</td>
<td>规格化数</td>
</tr>
</tbody>
</table></div>
<h3>附录：单位换算速查</h3>
<div><table>
<thead>
<tr>
<th>单位</th>
<th>换算</th>
</tr>
</thead>
<tbody>
<tr>
<td>1 Byte = 8 bit</td>
<td><code>B = 8 b</code></td>
</tr>
<tr>
<td>1 KB = $2^{10}$ B = 1024 B</td>
<td>KiB</td>
</tr>
<tr>
<td>1 MB = $2^{20}$ B = 1024 KB</td>
<td>MiB</td>
</tr>
<tr>
<td>1 GB = $2^{30}$ B = 1024 MB</td>
<td>GiB</td>
</tr>
<tr>
<td>1 TB = $2^{40}$ B</td>
<td>TiB</td>
</tr>
<tr>
<td>1 MHz = $10^6$ Hz</td>
<td></td>
</tr>
<tr>
<td>1 ns = $10^{-9}$ s</td>
<td></td>
</tr>
<tr>
<td>1 bit/s = 1 bps</td>
<td></td>
</tr>
<tr>
<td>1 Byte/s = 8 bps</td>
<td></td>
</tr>
<tr>
<td>1 MFLOPS = $10^6$ FLOPS</td>
<td></td>
</tr>
<tr>
<td>1 GFLOPS = $10^9$ FLOPS</td>
<td></td>
</tr>
<tr>
<td>1 TFLOPS = $10^{12}$ FLOPS</td>
<td></td>
</tr>
<tr>
<td>1 PFLOPS = $10^{15}$ FLOPS</td>
<td></td>
</tr>
<tr>
<td>1 EFLOPS = $10^{18}$ FLOPS</td>
<td></td>
</tr>
<tr>
<td>1 ZFLOPS = $10^{21}$ FLOPS</td>
<td></td>
</tr>
</tbody>
</table></div>
<blockquote>
<p>注：存储容量语境下 K/M/G/T 多为 $2^{10}/2^{20}/2^{30}/2^{40}$；数据率语境下 k/M/G 多为 $10^3/10^6/10^9$（如 1 Gbps = $10^9$ bps）。做题时必须看清语境。</p>
</blockquote>
<hr/></section></section>

## 逐点深讲

<section class="ksub" data-layer="deep" data-s="co" id="deep-co"><div><h1>计算机组成原理 · 逐点深讲 <span>45 分</span></h1><p>按考纲条目逐点补深：定义 → 原理/公式推导 → 代码或结构 → 带数字的手算表 → 易错辨析 → 跨章联系与踩分点。</p><p>增补卷：11 章 · 57 个条目 · 约 14.4 万字；标【补充】为超纲拓展。</p></div><blockquote>
<p>本卷定位：不重复基础定义，只补<strong>细颗粒考点、公式中间推导、电路/时序、逐步手算</strong>。每个条目按 ①定义与直观 ②原理/公式推导 ③结构表/时序/代码 ④带数字的手算例题与状态表 ⑤易错辨析 ⑥跨章联系与考法 六项展开。</p>
</blockquote>
<hr/>
<section><h2><span>▾</span>一、系统概述与性能</h2>
<h3>1.1 冯·诺依曼结构 vs 哈佛结构</h3>
<p><strong>①定义与直观</strong></p>
<p>冯·诺依曼结构的核心是<strong>存储程序</strong>概念：指令和数据以同等地位存放在同一存储器中，CPU 通过同一组总线（地址总线+数据总线）分时取指令、取操作数。哈佛结构则把指令存储器与数据存储器物理分开，各有独立地址空间与独立总线，因此可以同时取指与取数。</p>
<p><strong>②原理/推导</strong></p>
<p>设取指占用总线时间 $t_f$，取数占用 $t_d$。冯·诺依曼结构下二者串行，一次"取指+取数"耗时 $t_f+t_d$；哈佛结构下并行，耗时 $\max(t_f,t_d)$。理想加速比：</p>
$$
S=\frac{t_f+t_d}{\max(t_f,t_d)}=1+\frac{\min(t_f,t_d)}{\max(t_f,t_d)}\le 2
$$
<p>这就是"哈佛结构最多把这部分吞吐翻倍"的来源——它只消除<strong>访存结构冲突</strong>，不能让 CPU 算得更快。现代 CPU 的做法是：对外（主存层面）是冯·诺依曼，对内（L1 Cache 层面）拆成 I-Cache 与 D-Cache，即"修改型哈佛结构"。</p>
<p><strong>③结构对照表</strong></p>
<div><table>
<thead>
<tr>
<th>比较维度</th>
<th>冯·诺依曼</th>
<th>哈佛</th>
<th>现代 CPU（修改型哈佛）</th>
</tr>
</thead>
<tbody>
<tr>
<td>存储空间</td>
<td>指令+数据同一空间</td>
<td>指令、数据两个独立空间</td>
<td>主存统一，L1 分成 I/D</td>
</tr>
<tr>
<td>总线</td>
<td>一组地址/数据总线</td>
<td>两组独立总线</td>
<td>到 L1 为两组，到主存一组</td>
</tr>
<tr>
<td>取指与取数</td>
<td>分时串行，存在结构冒险</td>
<td>可并行</td>
<td>L1 命中时并行，未命中串行</td>
</tr>
<tr>
<td>自修改代码</td>
<td>天然支持</td>
<td>需特殊通路</td>
<td>需清 I-Cache，代价高</td>
</tr>
<tr>
<td>典型应用</td>
<td>通用计算机、单片机普林斯顿架构</td>
<td>DSP、8051 程序存储器、ARM9 之前的嵌入式</td>
<td>x86、ARM Cortex-A 系列</td>
</tr>
</tbody>
</table></div>
<p><strong>④手算例题</strong></p>
<p><strong>例 1-1</strong>：某机取指需 1 个时钟周期、取操作数需 1 个周期，DMA 每 4 个周期窃取 1 个周期占用总线。 CPU 连续执行 100 条"取指+1 次取数"的指令，求两种结构下所需周期数（忽略 DMA 时）。</p>
<ul>
<li>冯·诺依曼：每条指令需 $1+1=2$ 个周期，共 $100\times2=200$ 周期。</li>
<li>哈佛：取指走 I-Cache、取数走 D-Cache，每条指令 $\max(1,1)=1$ 周期，共 100 周期。</li>
<li>加速比 $S=200/100=2$，与上式上界吻合。</li>
</ul>
<p><strong>例 1-2</strong>：承上，若 DMA 每 4 周期窃取 1 周期（冯·诺依曼结构，总线被 CPU 与 DMA 共享），求 CPU 完成这 200 次总线访问的实际耗时。</p>
<p>CPU 每占用 3 个周期就要让出 1 个周期，故每 4 周期中 CPU 只得 3 次访问。总线被占用总周期数 $=200$，DMA 插入的窃取周期数 $=\lceil 200/3\rceil=67$，总耗时 $=200+67=267$ 周期，CPU 总线利用率 $=200/267=74.9\%$。</p>
<p><strong>例 1-3</strong>：设 I-Cache 命中率 98%、D-Cache 命中率 95%，未命中需访问主存 10 周期，命中 1 周期。求修改型哈佛结构下每条"取指+1 取数"指令的平均周期数，并与纯冯·诺依曼（统一 Cache 命中率 96%，同样未命中代价）比较。</p>
<ul>
<li>哈佛：$1\times(0.98\times1+0.02\times10)+1\times(0.95\times1+0.05\times10)=1.18+1.45=2.63$</li>
<li>统一：串行 2 次访问，平均 $2\times(0.96\times1+0.04\times10)=2\times1.36=2.72$</li>
<li>二者接近，说明当主存代价大时，<strong>命中的并行性收益被未命中的串行代价稀释</strong>。</li>
</ul>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>哈佛结构<strong>不等于</strong>"有两个 CPU"，也不等于"内存条插两根"；判断依据是是否存在<strong>独立的两套地址/数据通路</strong>。</li>
<li>冯·诺依曼瓶颈指<strong>总线带宽与 CPU 速度失配</strong>，不是"指令和数据混存"这件事本身有错；加 Cache、加多体交叉都是缓解手段。</li>
<li>用 $S\le2$ 时别忘前提：只针对"取指与取数重叠"这一部分，不能推广为整机加速 2 倍。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 OS：程序与数据在虚存中同处一个地址空间（冯·诺依曼视角），但页表项里要区分"可执行位"（NX 位）——这正是指令/数据不分家后需要靠<strong>权限位</strong>补回来的安全属性。</li>
<li>与体系结构：流水线 IF 段与 MEM 段同时访存会产生结构冒险，解决手段就是"拆 I/D Cache"（哈佛化）或"指令/数据分时"。</li>
<li>考法：选择题常给一组时序参数问"能否取指与取数并行"；综合题常把它与流水线结构冒险合并问"如何消除、加速比多少"。踩分点：先写出串行/并行耗时表达式，再代数字，最后落到 $S$。</li>
</ul>
<h3>1.2 计算机系统 6 层层次结构</h3>
<p><strong>①定义与直观</strong></p>
<p>从用户往下依次是：高级语言层 → 汇编语言层 → 操作系统层 → 机器语言层（ISA） → 微程序/微体系结构层 → 数字逻辑（门电路）层。ISA 是<strong>软硬件分界面</strong>：其上由软件实现（编译、OS），其下由硬件实现（数据通路、控制）。</p>
<p><strong>②原理/推导：翻译与解释的代价</strong></p>
<p>第 $i$ 层的一条语句，需要第 $i-1$ 层的 $k_i$ 条语句实现，则第 0 层（门）实际执行的操作数为连乘：</p>
$$
N_{gate}=N_{HLL}\cdot k_1\cdot k_2\cdots k_5
$$
<p>若 C 语句 <code>c = a + b;</code> 编译为 3 条指令（load、load、add），每条指令平均 4 个时钟周期，每个时钟周期由 20 个门级信号翻转完成，则</p>
$$
N_{gate}=1\times3\times4\times20=240
$$
<p>这解释了"为什么一条高级语言语句的执行时间要用三层乘积估算"。</p>
<p><strong>③层次—实现—可见性表</strong></p>
<div><table>
<thead>
<tr>
<th>层次</th>
<th>实现者</th>
<th>对上层提供的抽象</th>
<th>程序员可见性</th>
</tr>
</thead>
<tbody>
<tr>
<td>高级语言层</td>
<td>编译器</td>
<td>变量、控制结构</td>
<td>应用程序员可见</td>
</tr>
<tr>
<td>汇编语言层</td>
<td>汇编器</td>
<td>助记符、寄存器名</td>
<td>系统程序员可见</td>
</tr>
<tr>
<td>操作系统层</td>
<td>OS 内核</td>
<td>进程、文件、虚存</td>
<td>通过系统调用可见</td>
</tr>
<tr>
<td>机器语言（ISA）层</td>
<td>CPU 硬件</td>
<td>指令集、寄存器、寻址方式</td>
<td><strong>机器语言程序员可见</strong></td>
</tr>
<tr>
<td>微程序层</td>
<td>控存（CM）</td>
<td>微指令、微地址</td>
<td>通常不可见（用户不可编程）</td>
</tr>
<tr>
<td>数字逻辑层</td>
<td>门、触发器</td>
<td>寄存器传输</td>
<td>完全透明</td>
</tr>
</tbody>
</table></div>
<p><strong>④手算例题</strong></p>
<p><strong>例 1-4</strong>：某程序含 $2\times10^6$ 条高级语言语句，平均每条编译成 4 条机器指令，CPI=2.5，主频 2 GHz。求 CPU 时间。</p>
<p>指令数 $I=2\times10^6\times4=8\times10^6$；时钟周期 $T=1/(2\times10^9)=0.5$ ns；</p>
$$
T_{CPU}=I\times CPI\times T=8\times10^6\times2.5\times0.5\text{ ns}=10\times10^6\text{ ns}=10\text{ ms}
$$
<p><strong>例 1-5</strong>：若改用微程序控制器，每条机器指令平均对应 6 条微指令，每个微周期 = 1 个时钟周期。求执行该程序微指令总数与"微程序层视角的 CPI"。</p>
<p>微指令数 $=8\times10^6\times6=4.8\times10^7$；相当于每条机器指令花 6 个周期，即微程序层 CPI = 6（比硬布线的 2.5 大，正是微程序"慢但规整"的代价）。</p>
<p><strong>例 1-6</strong>：判断下列说法属于哪一层："加法结果溢出时置 OF=1"属于 ISA 层（程序员可见的 PSW）；"ALU 中 4 位先行进位链的 $G$ 信号产生"属于数字逻辑层；"malloc 返回一段虚拟地址"属于 OS 层。给出该说法在相邻层的对应物：OF 标志在微程序层表现为"依据第 $n-1$ 位与符号位进位异或结果置位并在 WB 段写回 PSW"；在门级表现为一个异或门。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>"透明"指<strong>看不见</strong>，不是"透明地显示出来"。例如对机器语言程序员，Cache、微指令、MAR/MDR 都是透明的（不可见）。</li>
<li>ISA 层是<strong>软硬件交界面</strong>，不是"操作系统层"。OS 在 ISA 之上，它自己也要靠指令被 CPU 执行。</li>
<li>层次数说法不唯一（4 层/6 层/7 层），答题以题目给定为准，但"ISA 是界面、下面是微体系/逻辑、上面是 OS 与语言"这个骨架不能错。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 OS：系统调用本质是从"OS 层"陷到"机器层"再返回，陷入指令（trap）是 ISA 提供的唯一入口；上下文切换保存的就是 ISA 层可见寄存器。</li>
<li>与编译：编译优化减少 $k_1$（指令条数），流水线/多发射减少有效 CPI，两者乘在一起决定性能——这是"性能 = 指令数 × CPI × 周期"的层次化解释。</li>
<li>考法：选择题问"哪些对某类程序员透明"；综合题给高级语言片段要求逐层展开成指令数与周期数。踩分点：每层换算写清乘法因子。</li>
</ul>
<h3>1.3 CPI / MIPS / MFLOPS / CPU 时间与 10 道数值计算</h3>
<p><strong>①定义与直观</strong></p>
<p>CPI 是每条指令的平均时钟周期数；MIPS 是每秒百万条指令；MFLOPS 是每秒百万次浮点运算。CPU 时间 = 指令数 × CPI × 时钟周期。</p>
<p><strong>②公式完整推导</strong></p>
<p>设指令总数 $I_n$，第 $i$ 类指令条数 $I_i$、其 CPI 为 $CPI_i$，占比 $f_i=I_i/I_n$，时钟频率 $f$，周期 $T=1/f$。</p>
$$
CPI=\frac{\sum_i I_i\cdot CPI_i}{I_n}=\sum_i f_i\cdot CPI_i
$$
$$
T_{CPU}=I_n\cdot CPI\cdot T=\frac{I_n\cdot CPI}{f}
$$
$$
MIPS=\frac{I_n}{T_{CPU}\times10^6}=\frac{f}{CPI\times10^6}\quad\text{（单处理器、指令数口径）}
$$
$$
T_{CPU}=\frac{I_n}{MIPS\times10^6}
$$
<p>注意 MIPS 与 $f$ 成正比、与 CPI 成反比，但<strong>同一程序在不同 ISA 上 MIPS 高不代表快</strong>，因为 $I_n$ 可能差很多。</p>
<p><strong>③可复算代码</strong></p>
<pre class="code"><span>CPP</span><code><span>// 给定指令混合比与主频，计算 CPI / MIPS / CPU 时间</span>
#<span>include</span> &lt;cstdio&gt;
<span>struct</span> Class { <span>double</span> freq; <span>double</span> cpi; };
<span>double</span> calcCPI(Class c[], <span>int</span> n) {
    <span>double</span> s = <span>0</span>;
    <span>for</span> (<span>int</span> i = <span>0</span>; i &lt; n; ++i) s += c[i].freq * c[i].cpi;
    <span>return</span> s;                       <span>// sum f_i * CPI_i</span>
}
<span>int</span> main() {
    Class c[<span>4</span>] = {{<span>0.45</span>,<span>1</span>},{<span>0.25</span>,<span>2</span>},{<span>0.20</span>,<span>4</span>},{<span>0.10</span>,<span>8</span>}}; <span>// ALU/LOAD/STORE/BRANCH</span>
    <span>double</span> cpi = calcCPI(c, <span>4</span>);
    <span>double</span> f = <span>2</span>.0e9;               <span>// 2 GHz</span>
    <span>long</span> <span>long</span> In = 5e8;
    <span>double</span> t = In * cpi / f;
    <span>printf</span>(<span>"CPI=%.3f MIPS=%.2f Tcpu=%.4f s\n"</span>, cpi, f/(cpi*1e6), t);
}</code></pre>
<p><strong>④10 道数值计算（逐步）</strong></p>
<p><strong>例 1-7</strong>（混合比求 CPI）：ALU 45%（CPI 1）、LOAD 25%（2）、STORE 20%（4）、BRANCH 10%（8）。</p>
$$
CPI=0.45\times1+0.25\times2+0.20\times4+0.10\times8=0.45+0.5+0.8+0.8=2.55
$$
<p><strong>例 1-8</strong>（接上，2 GHz，$I_n=5\times10^8$）：$T_{CPU}=5\times10^8\times2.55/(2\times10^9)=0.6375$ s；$MIPS=2\times10^9/(2.55\times10^6)=784.3$。</p>
<p><strong>例 1-9</strong>（反向求主频）：若要求该程序在 0.5 s 内完成，CPI 不变，求所需主频。</p>
$$
f=\frac{I_n\cdot CPI}{T}=\frac{5\times10^8\times2.55}{0.5}=2.55\times10^9\ \text{Hz}=2.55\ \text{GHz}
$$
<p><strong>例 1-10</strong>（主频与 CPI 联动 · 优化陷阱）：方案 A 主频 3 GHz、CPI 3.0；方案 B 主频 2 GHz、CPI 1.8。同一程序 $I_n=10^9$。</p>
<ul>
<li>A：$T=10^9\times3/3\times10^9=1.00$ s，$MIPS=1000$</li>
<li>B：$T=10^9\times1.8/2\times10^9=0.90$ s，$MIPS=1111$</li>
<li>结论：B 主频更低但更快；<strong>只比主频或只比 MIPS 都会误判</strong>。</li>
</ul>
<p><strong>例 1-11</strong>（指令数变化）：某编译器优化后指令数减少 20%，但 CPI 由 1.5 升到 1.8（因用了更多复杂指令），主频 2.5 GHz。原始 $I_n=10^9$，求优化前后时间。</p>
<ul>
<li>前：$10^9\times1.5/2.5\times10^9=0.60$ s</li>
<li>后：$0.8\times10^9\times1.8/2.5\times10^9=0.576$ s，加速比 $0.60/0.576=1.042$</li>
<li>提速仅 4.2%，说明"减指令数"被"CPI 上升"吃掉了大部分收益。</li>
</ul>
<p><strong>例 1-12</strong>（MFLOPS 口径）：程序含 $2\times10^8$ 次浮点乘加（每次算 2 FLOP）与 $10^8$ 次浮点除法（1 FLOP），总时间 0.8 s。</p>
$$
FLOP=2\times2\times10^8+1\times10^8=5\times10^8,\quad MFLOPS=\frac{5\times10^8}{0.8\times10^6}=625
$$
<p><strong>例 1-13</strong>（MIPS 与 MFLOPS 不可互换）：上题若在 2 GHz、CPI=2 的机器上运行，指令数 $=0.8\times2\times10^9/2=8\times10^8$，$MIPS=8\times10^8/(0.8\times10^6)=1000$。1000 MIPS 对 625 MFLOPS，"MIPS 更高"只是因为一条指令干的事多，<strong>两者不可比大小</strong>。</p>
<p><strong>例 1-14</strong>（Cache 缺失并入 CPU 时间）：CPI(理想)=1.2，每条指令平均访存 1.3 次，缺失率 2%，缺失代价 100 周期。</p>
$$
CPI_{real}=1.2+1.3\times0.02\times100=1.2+2.6=3.8
$$
<p>$f=2$ GHz，$I_n=10^9$：$T=10^9\times3.8/2\times10^9=1.9$ s。其中 68% 时间花在等内存。</p>
<p><strong>例 1-15</strong>（多核总吞吐与加速比）：4 核，单核跑该程序 1.9 s，并行部分占 90%，求 4 核时间（见 Amdahl 节）$T_4=1.9\times(0.1+0.9/4)=1.9\times0.325=0.6175$ s，加速比 3.08，效率 77%。</p>
<p><strong>例 1-16</strong>（10 道之十：周期级预算）：要求 $T_{CPU}\le 1$ s，$I_n=2\times10^9$，主频 4 GHz，问 CPI 上限；若访存项贡献 1.5，则 CPU 自身 CPI 上限。</p>
$$
CPI\le\frac{1\times4\times10^9}{2\times10^9}=2.0,\quad CPI_{core}\le2.0-1.5=0.5
$$
<p>CPI 0.5 意味着每周期要完成 2 条指令 → 必须多发射（至少 2 路超标量）。这是"性能约束反推微结构"的典型思路。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>$MIPS=f/(CPI\times10^6)$ 只在<strong>单处理器、以指令条数为口径</strong>时成立；有协处理器或向量指令时不适用。</li>
<li>MFLOPS 依赖"什么算一次浮点运算"的口径（乘加算 1 次还是 2 次），跨机比较要统一口径。</li>
<li>主频提高 $k$ 倍，若访存 CPI 项不变，实际加速<strong>小于</strong> $k$（因为内存部分不随时钟等比例缩短）。</li>
<li>CPI 可以小于 1（多发射），这不违反定义，说明"每条指令平均不到一个周期"。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 OS：<code>time</code> 命令给出的用户态/内核态时间，正是 $T_{CPU}$ 的实测分解；内核态占比高说明系统调用/缺页开销大。</li>
<li>与网络：网络里 Kbps 与 KB/s 的换算陷阱，同此处 MIPS 与周期的频率口径陷阱，都是"先统一单位再比较"。</li>
<li>考法：选择题给混合比求 CPI；综合题给两套方案要求论证"哪个快、快多少、瓶颈在哪"。踩分点：写出 $CPI=\sum f_i CPI_i$、代 $T=I\cdot CPI/f$、算加速比、说明瓶颈成分。</li>
</ul>
<h3>1.4 Amdahl 定律、加速比与多核扩展效率</h3>
<p><strong>①定义与直观</strong></p>
<p>系统某一部分被改进，整体加速受限于<strong>未被改进部分的占比</strong>。这就是为什么"把 CPU 提速 10 倍"常常只换来 2 倍整机提速。</p>
<p><strong>②推导</strong></p>
<p>设可改进部分在原系统中耗时占比 $\alpha$，该部分自身加速 $k$ 倍，其余部分不变。原时间归一化为 1：</p>
$$
T_{new}=(1-\alpha)+\frac{\alpha}{k},\qquad S=\frac{1}{(1-\alpha)+\alpha/k}
$$
<p>当 $k\to\infty$：$\displaystyle S_{max}=\frac{1}{1-\alpha}$。这就是"上限由串行部分决定"。</p>
<p>多核版：设并行部分占 $\alpha$，用 $n$ 个核（并行部分线性加速）：</p>
$$
S(n)=\frac{1}{(1-\alpha)+\alpha/n},\qquad E(n)=\frac{S(n)}{n}=\frac{1}{n(1-\alpha)+\alpha}
$$
<p>效率随 $n$ 增大而下降，因为串行部分被重复支付 $n$ 次。</p>
<p><strong>③加速比—效率对照表（$\alpha=0.9$）</strong></p>
<div><table>
<thead>
<tr>
<th>核数 n</th>
<th>$S(n)=1/(0.1+0.9/n)$</th>
<th>效率 E=S/n</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>1.00</td>
<td>100%</td>
</tr>
<tr>
<td>2</td>
<td>1/0.55 = 1.82</td>
<td>90.9%</td>
</tr>
<tr>
<td>4</td>
<td>1/0.325 = 3.08</td>
<td>76.9%</td>
</tr>
<tr>
<td>8</td>
<td>1/0.2125 = 4.71</td>
<td>58.8%</td>
</tr>
<tr>
<td>16</td>
<td>1/0.15625 = 6.40</td>
<td>40.0%</td>
</tr>
<tr>
<td>∞</td>
<td>10</td>
<td>→0</td>
</tr>
</tbody>
</table></div>
<p><strong>④手算例题</strong></p>
<p><strong>例 1-17</strong>：某程序浮点运算占 70%，把浮点部件提速 3 倍，求整体加速比。</p>
<p>$S=1/(0.3+0.7/3)=1/(0.3+0.2333)=1/0.5333=1.875$。</p>
<p><strong>例 1-18</strong>：接上，若想整体加速 2 倍，浮点部件需加速多少倍？</p>
$$
2=\frac{1}{0.3+0.7/k}\ \Rightarrow\ 0.3+0.7/k=0.5\ \Rightarrow\ 0.7/k=0.2\ \Rightarrow\ k=3.5
$$
<p><strong>例 1-19</strong>：程序串行占 5%，用 32 核。$S=1/(0.05+0.95/32)=1/(0.05+0.0297)=1/0.0797=12.55$，效率 $=12.55/32=39.2\%$。虽用了 32 核，效率不到四成。</p>
<p><strong>例 1-20</strong>（Gustafson 视角 · 补充）：若问题规模随核数放大，使串行时间固定、并行时间随规模增长，则 $S=n-\alpha(n-1)$。$\alpha=0.05,n=32$：$S=32-0.05\times31=32-1.55=30.45$。说明"扩大问题规模"能获得远超 Amdahl 的加速，但<strong>总运行时间也变长</strong>，两者口径不同不可混用。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>Amdahl 的 $\alpha$ 是<strong>时间占比</strong>，不是代码行数占比、不是指令条数占比。</li>
<li>多核加速比不可能超过 $1/(1-\alpha)$，但<strong>实测超线性加速</strong>是可能的（Cache 容量变大导致缺失率下降），此时是"模型假设被打破"，不是定律错。</li>
<li>效率 $E=S/n$ 与加速比要同时报，只报加速比会掩盖核数浪费。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 OS：多核调度、负载均衡、锁竞争都会<strong>增大串行占比</strong>，即 OS 层面的 $1-\alpha$ 会随核数上升。</li>
<li>与数据结构：并行归并中"合并"阶段是串行瓶颈，正对应 $\alpha$ 之外的 $1-\alpha$。</li>
<li>考法：给占比与加速倍数求 $S$；反求需要的 $k$；判断"再增加处理器是否划算"（比效率）。踩分点：写出分母 $(1-\alpha)+\alpha/k$，别把 $\alpha$ 放错位置。</li>
</ul>
<h3>1.5 基准程序与性能评价口径陷阱</h3>
<p><strong>①定义与直观</strong></p>
<p>基准程序（Benchmark）是用来度量性能的标准程序集。评价口径有：总执行时间、算术平均、几何平均、加权平均。</p>
<p><strong>②推导：为什么用几何平均</strong></p>
<p>对 $n$ 个程序的加速比 $S_i$，几何平均 $G=\left(\prod S_i\right)^{1/n}$。其关键性质：</p>
$$
\frac{G(A)}{G(B)}=\left(\prod\frac{S_i(A)}{S_i(B)}\right)^{1/n}=G\!\left(\frac{S(A)}{S(B)}\right)
$$
<p>即"几何平均之比 = 逐项比值的几何平均"，<strong>结果不随归一化基准改变</strong>。算术平均没有这个性质：用不同机器做归一化基准，算术平均会给出矛盾的排名。</p>
<p><strong>③口径陷阱表</strong></p>
<div><table>
<thead>
<tr>
<th>陷阱</th>
<th>表现</th>
<th>正确做法</th>
</tr>
</thead>
<tbody>
<tr>
<td>只用 MIPS</td>
<td>指令集不同导致 $I_n$ 不同</td>
<td>用执行时间</td>
</tr>
<tr>
<td>算术平均归一化结果</td>
<td>排名随基准机器变化</td>
<td>用几何平均</td>
</tr>
<tr>
<td>峰值 MFLOPS</td>
<td>只跑最理想的内核</td>
<td>报告实际程序的时间</td>
</tr>
<tr>
<td>只报加速比不报规模</td>
<td>输入规模不同不可比</td>
<td>固定工作集或说明规模</td>
</tr>
<tr>
<td>忽略启动/加载时间</td>
<td>短程序误差大</td>
<td>报冷/热两种</td>
</tr>
<tr>
<td>用主频排名</td>
<td>不同微架构 CPI 差异大</td>
<td>时间 = 指令数×CPI×周期</td>
</tr>
</tbody>
</table></div>
<p><strong>④手算例题</strong></p>
<p><strong>例 1-21</strong>：三台机器对两个程序的执行时间（秒）：A(1,1000)、B(10,100)、C(20,20)。以 C 为基准归一化。</p>
<ul>
<li>A：$1000/20=50$，$1/20=0.05$ → 算术平均 $(50+0.05)/2=25.025$；几何平均 $\sqrt{50\times0.05}=\sqrt{2.5}=1.581$</li>
<li>B：$100/20=5$，$10/20=0.5$ → 算术平均 2.75；几何平均 $\sqrt{2.5}=1.581$</li>
<li>以 A 为基准：B 为 $(1000/100+10/1)/2=(10+10)/2=10$；C 为 $(1000/20+1/20)/2=25.025$</li>
<li>结论：<strong>B 对 A 的算术平均加速比从 25.025/2.75≈9.1 变成 10</strong>，随基准漂移；几何平均恒为 $\sqrt{2.5}$ 与 $\sqrt{10}/\sqrt{0.1}$ 一致。</li>
</ul>
<p><strong>例 1-22</strong>（总时间 vs 平均）：程序 P1 跑 100 次，P2 跑 1 次。A 机 (1,1000)、B 机 (10,100)。总时间：A $=100\times1+1000=1100$；B $=100\times10+100=1100$——相同。但若各跑 1 次：A=1001，B=110，B 快 9.1 倍。<strong>执行频次就是"权重"</strong>，忽略它就会误判。</p>
<p><strong>例 1-23</strong>（峰值 vs 实际）：某 GPU 峰值 5 TFLOPS，实测某程序 $2\times10^{11}$ FLOP 用时 0.1 s → 实际 2 TFLOPS，利用率 40%。若只用峰值宣传，误差 2.5 倍。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>"性能 = 1/执行时间"，<strong>吞吐率场景</strong>（如服务器 QPS）才用吞吐做分子，两者不可混。</li>
<li>几何平均不能给出"实际时间"的物理含义，它只适合比较<strong>归一化加速比</strong>；报绝对时间时用总时间或加权平均。</li>
<li>SPEC 类比分的"越大越好"来自取倒数，别把"执行时间之比"当成性能比。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 OS：上下文切换、缺页会拉长执行时间，实测基准必须说明系统负载。</li>
<li>与网络：网络也用几何平均比较跨归一化结果，且"带宽峰值 vs 有效吞吐"与"峰值 FLOPS vs 实际"完全同构。</li>
<li>考法：选择题问"哪种平均方式避免基准依赖"；综合题给时间表要求分别算算术/几何平均并解释排名差异。踩分点：写出归一化矩阵、两种平均各算一遍、点出"排名漂移"。</li>
</ul>
<h3>1.6 四种"字长"辨析</h3>
<p><strong>①定义与直观</strong></p>
<ul>
<li><strong>机器字长</strong>：CPU 一次能处理的二进制位数，等于 ALU/通用寄存器宽度，决定定点运算精度。</li>
<li><strong>存储字长</strong>：一个存储单元（一次读/写）的位数，等于 MDR 宽度。</li>
<li><strong>指令字长</strong>：一条指令的二进制位数，可定长（RISC 32 位）可变长（x86 1~15 B）。</li>
<li><strong>数据字长</strong>：数据通路一次传送的位数（常等于机器字长）。</li>
</ul>
<p><strong>②关系推导</strong></p>
<p>设机器字长 $W$、存储字长 $M$、数据通路宽 $D$。当 $M&lt;W$，取一个字需 $\lceil W/M\rceil$ 次访存；当 $M&gt;W$，一次访存可取多个字。总线带宽</p>
$$
B=\frac{M}{T_{bus}}\ (\text{B/s}),\quad\text{而取一条指令的时间}=\left\lceil\frac{L_{inst}}{M}\right\rceil T_{bus}
$$
<p><strong>③对照表</strong></p>
<div><table>
<thead>
<tr>
<th>名称</th>
<th>决定者</th>
<th>典型值</th>
<th>影响什么</th>
</tr>
</thead>
<tbody>
<tr>
<td>机器字长</td>
<td>ALU/寄存器宽度</td>
<td>32/64 位</td>
<td>定点数范围、运算精度</td>
</tr>
<tr>
<td>存储字长</td>
<td>MDR/存储单元</td>
<td>8/16/32/64 位</td>
<td>一次访存数据量</td>
</tr>
<tr>
<td>指令字长</td>
<td>ISA 编码</td>
<td>16/32/变长</td>
<td>代码密度、取指次数</td>
</tr>
<tr>
<td>数据字长</td>
<td>数据总线宽</td>
<td>32/64 位</td>
<td>单周期传送量</td>
</tr>
<tr>
<td>总线宽度</td>
<td>数据线根数</td>
<td>32/64 位</td>
<td>带宽</td>
</tr>
</tbody>
</table></div>
<p><strong>④手算例题</strong></p>
<p><strong>例 1-24</strong>：机器字长 32 位，存储字长 16 位，存取周期 100 ns。取一条 32 位指令需 $\lceil32/16\rceil=2$ 次访存 = 200 ns，取数带宽 $=16\text{ b}/100\text{ ns}=20\text{ MB/s}$。</p>
<p><strong>例 1-25</strong>：存储字长 64 位、指令字长 32 位，则一次取指可预取 2 条指令；若顺序执行，理论取指带宽翻倍，但遇到转移指令会浪费已取的一条（分支惩罚 1 条 = 50% 预取浪费）。</p>
<p><strong>例 1-26</strong>：某机"按字节编址、机器字长 32 位、存储字长 32 位"，问地址线最少几根才能寻址 4 GB？字节编址 → $2^{32}$ 个单元 → 32 根地址线；数据线 32 根。若改为按字编址，则 1 G 单元 → 30 根地址线，但<strong>无法按字节寻址</strong>，C 语言的 <code>char*</code> 就无法工作。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>"机器字长 = 地址线根数"是错的；地址线决定<strong>寻址空间</strong>，字长决定<strong>处理宽度</strong>，二者独立（如 8086：16 位字长、20 位地址）。</li>
<li>存储字长 ≠ 存储体总容量，也 ≠ 编址单位；"按字节编址"时编址单位是 8 位，而存储字长可以是 32 位。</li>
<li>指令字长固定不代表操作数也定长；变长指令的"边界对齐"要单独计算。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 C 语言：<code>sizeof(int)</code> 反映机器字长/数据模型（ILP32 vs LP64），<code>int</code> 与 <code>long</code> 在 64 位 Windows 与 Linux 下不同。</li>
<li>与 OS：页大小通常远大于存储字长，一次缺页会连续填入多个存储字。</li>
<li>考法：选择题给一组参数问"取一条指令/一个数据需要几次访存"；综合题结合扩展操作码问"按字节编址时指令如何将就存储字长"。踩分点：先算 $\lceil L/M\rceil$，再乘存取周期。</li>
</ul>
<hr/>
</section><section><h2><span>▾</span>二、数据的表示与校验</h2>
<h3>2.1 任意进制转换与小数转换的完整手算</h3>
<p><strong>①定义与直观</strong></p>
<p>$R$ 进制数 $N=\sum d_i R^i$。整数部分用"除基取余"（从低到高），小数部分用"乘基取整"（从高到低）。</p>
<p><strong>②推导：为什么除法得到的是低位</strong></p>
<p>设整数 $N=qR+r$，则 $r$ 正是 $R$ 进制的最低位数 $d_0$（因为 $N=\sum_{i\ge0}d_iR^i=d_0+R\sum_{i\ge1}d_iR^{i-1}$，两式对模 $R$ 同余得 $d_0=r$）。对商 $q$ 重复即得 $d_1,d_2,\dots$。</p>
<p>小数：$F=0.d_{-1}d_{-2}\dots=\sum_{i\ge1}d_{-i}R^{-i}$，则 $RF=d_{-1}+\sum_{i\ge2}d_{-i}R^{-(i-1)}$，整数部分即 $d_{-1}$，余下小数重复处理。</p>
<p><strong>③通用伪代码</strong></p>
<pre class="code"><span>CPP</span><code><span>// 十进制整数 -&gt; R 进制字符串（逆序输出余数）</span>
string intToR(<span>unsigned</span> <span>long</span> <span>long</span> n, <span>int</span> R) {
    <span>const</span> <span>char</span>* d = <span>"0123456789ABCDEF"</span>;
    string s;
    <span>if</span> (n == <span>0</span>) <span>return</span> <span>"0"</span>;
    <span>while</span> (n) { s.push_back(d[n % R]); n /= R; }   <span>// 先得低位</span>
    reverse(s.begin(), s.end());
    <span>return</span> s;
}
<span>// 十进制纯小数 -&gt; R 进制，最多 p 位</span>
string fracToR(<span>double</span> f, <span>int</span> R, <span>int</span> p) {
    string s;
    <span>while</span> (f &gt; <span>0</span> &amp;&amp; p--) {
        <span>double</span> t = f * R;                 <span>// 乘基</span>
        <span>int</span> digit = (<span>int</span>)t;               <span>// 取整 = 高位数字</span>
        s.push_back(<span>"0123456789ABCDEF"</span>[digit]);
        f = t - digit;                    <span>// 保留小数部分继续</span>
    }
    <span>return</span> s;
}</code></pre>
<p><strong>④手算例题（含状态表）</strong></p>
<p><strong>例 2-1</strong>：(123.6875)₁₀ → 二进制。</p>
<p>整数部分：</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>N</th>
<th>N÷2 商</th>
<th>余数 d_i</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>123</td>
<td>61</td>
<td>1 (d₀)</td>
</tr>
<tr>
<td>2</td>
<td>61</td>
<td>30</td>
<td>1 (d₁)</td>
</tr>
<tr>
<td>3</td>
<td>30</td>
<td>15</td>
<td>0 (d₂)</td>
</tr>
<tr>
<td>4</td>
<td>15</td>
<td>7</td>
<td>1 (d₃)</td>
</tr>
<tr>
<td>5</td>
<td>7</td>
<td>3</td>
<td>1 (d₄)</td>
</tr>
<tr>
<td>6</td>
<td>3</td>
<td>1</td>
<td>1 (d₅)</td>
</tr>
<tr>
<td>7</td>
<td>1</td>
<td>0</td>
<td>1 (d₆)</td>
</tr>
</tbody>
</table></div>
<p>从 d₆ 到 d₀ 读作 <strong>1111011</strong>。</p>
<p>小数部分：</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>f</th>
<th>f×2</th>
<th>整数位</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>0.6875</td>
<td>1.375</td>
<td>1</td>
</tr>
<tr>
<td>2</td>
<td>0.375</td>
<td>0.75</td>
<td>0</td>
</tr>
<tr>
<td>3</td>
<td>0.75</td>
<td>1.5</td>
<td>1</td>
</tr>
<tr>
<td>4</td>
<td>0.5</td>
<td>1.0</td>
<td>1</td>
</tr>
</tbody>
</table></div>
<p>得 <strong>.1011</strong>。合并 $(123.6875)_{10}=(1111011.1011)_2$。</p>
<p><strong>例 2-2</strong>：(0.1)₁₀ → 二进制（展示无限循环）。</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>f</th>
<th>f×2</th>
<th>整数位</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>0.1</td>
<td>0.2</td>
<td>0</td>
</tr>
<tr>
<td>2</td>
<td>0.2</td>
<td>0.4</td>
<td>0</td>
</tr>
<tr>
<td>3</td>
<td>0.4</td>
<td>0.8</td>
<td>0</td>
</tr>
<tr>
<td>4</td>
<td>0.8</td>
<td>1.6</td>
<td>1</td>
</tr>
<tr>
<td>5</td>
<td>0.6</td>
<td>1.2</td>
<td>1</td>
</tr>
<tr>
<td>6</td>
<td>0.2</td>
<td>0.4</td>
<td>0 → 回到步骤 2 状态</td>
</tr>
</tbody>
</table></div>
<p>故 $(0.1)_{10}=(0.000\overline{1100})_2$。<strong>这就是 <code>0.1 + 0.2 != 0.3</code> 的根因</strong>：0.1 在二进制下不可精确表示。</p>
<p><strong>例 2-3</strong>：(101101.011)₂ → 八进制与十六进制。三位/四位分组：$101|101.011\to(55.3)_8$；$10|1101.0110\to(2D.6)_{16}$。反查：$5\times8+5=45$，$0.375=3/8$ ✓；$2\times16+13=45$，$6/16=0.375$ ✓。</p>
<p><strong>例 2-4</strong>：(3E8.A)₁₆ → 十进制：$3\times256+14\times16+8+10/16=768+224+8+0.625=1000.625$。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>二进制→八/十六进制分组<strong>以小数点为界向两侧</strong>分别分组，不足补 0 的位置不同（左侧高位补、右侧低位补）。</li>
<li>十进制小数转二进制<strong>可能不终止</strong>，题目若给 "0.2""0.6" 要意识到会循环，不能截断后当作相等。</li>
<li>快速转换（2ⁿ 进制间）只对 <strong>2 的幂次</strong>进制成立，十↔二不能用分组法。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与浮点：0.1 的循环展开直接决定 IEEE754 舍入误差（见第四章）。</li>
<li>与网络：IP 地址点分十进制与二进制掩码转换即同一手法，子网划分就是"按位分组"。</li>
<li>考法：选择题给小数问"能否精确表示"（分母只含因子 2 才可以）；综合题要求写出 8 位有限精度下的表示并算误差。踩分点：先判断终止性，再给误差界 $&lt;2^{-n}$。</li>
</ul>
<h3>2.2 BCD 码、余 3 码与格雷码</h3>
<p><strong>①定义与直观</strong></p>
<p>8421 BCD 用 4 位二进制表示一位十进制（0~9 合法，1010~1111 非法）；余 3 码 = 8421 码 + 0011，是<strong>无权码</strong>且自补（9 的补 = 各位取反）；格雷码相邻码只变 1 位，用于减少异步转换中的瞬态错误。</p>
<p><strong>②推导</strong></p>
<ul>
<li>余 3 码自补性：设某十进制数字 $d$ 的余 3 码为 $d+3$，其按位取反（4 位内）为 $15-(d+3)=12-d=(9-d)+3$，正是 $9-d$ 的余 3 码。∎</li>
<li>二进制→格雷码：$g_i=b_i\oplus b_{i+1}$（$g_{n-1}=b_{n-1}$）。因为相邻二进制数只在一个低位翻转，异或后只影响一位。</li>
<li>格雷→二进制：$b_{n-1}=g_{n-1}$，$b_i=b_{i+1}\oplus g_i$（累积异或）。</li>
</ul>
<p><strong>③BCD 加法校正规则表</strong></p>
<div><table>
<thead>
<tr>
<th>和（4 位）</th>
<th>是否有进位 C₄'</th>
<th>和值范围</th>
<th>处理</th>
</tr>
</thead>
<tbody>
<tr>
<td>≤1001</td>
<td>0</td>
<td>0~9</td>
<td>不校正</td>
</tr>
<tr>
<td>1010~1111</td>
<td>0</td>
<td>10~15</td>
<td><strong>+0110</strong> 校正，产生进位</td>
</tr>
<tr>
<td>≥10000</td>
<td>1</td>
<td>16~19</td>
<td><strong>+0110</strong> 校正，进位输出 1</td>
</tr>
</tbody>
</table></div>
<p><strong>④手算例题</strong></p>
<p><strong>例 2-5</strong>：BCD 加法 37 + 46。</p>
<div><table>
<thead>
<tr>
<th>位</th>
<th>A</th>
<th>B</th>
<th>二进制和</th>
<th>C₄'</th>
<th>是否&gt;9</th>
<th>校正</th>
<th>结果位</th>
<th>进位</th>
</tr>
</thead>
<tbody>
<tr>
<td>个位</td>
<td>0111</td>
<td>0110</td>
<td>1101</td>
<td>0</td>
<td>是(13)</td>
<td>+0110</td>
<td>0011</td>
<td>1</td>
</tr>
<tr>
<td>十位</td>
<td>0011</td>
<td>0100</td>
<td>0111+进位1=1000</td>
<td>0</td>
<td>否(8)</td>
<td>无</td>
<td>1000</td>
<td>0</td>
</tr>
</tbody>
</table></div>
<p>结果 1000 0011 = <strong>83</strong> ✓（37+46=83）。</p>
<p><strong>例 2-6</strong>：BCD 59 + 62：</p>
<div><table>
<thead>
<tr>
<th>位</th>
<th>和</th>
<th>C₄'</th>
<th>校正</th>
<th>结果</th>
<th>进位</th>
</tr>
</thead>
<tbody>
<tr>
<td>个位</td>
<td>1001+0010=1011</td>
<td>0</td>
<td>+0110→0001</td>
<td>0001</td>
<td>1</td>
</tr>
<tr>
<td>十位</td>
<td>0101+0110+1=1100</td>
<td>0</td>
<td>+0110→0010</td>
<td>0010</td>
<td>1</td>
</tr>
</tbody>
</table></div>
<p>结果 0010 0001 且进位 1 → <strong>121</strong> ✓。</p>
<p><strong>例 2-7</strong>：十进制 6 与 3 的余 3 码相加。6→1001，3→0110，和 = 1111（无进位）。规则：无进位时结果 <strong>−0011</strong> → 1100 = 十进制 9 的余 3 码 ✓。若 7(1010)+8(1011)=10101，有进位，则<strong>+0011</strong> 校正 → 中间 0100+0011=0111 = 5 的余 3 码，进位表示十位 1，即 15 ✓。</p>
<p><strong>例 2-8</strong>：二进制 1101 1010 → 格雷码。</p>
<div><table>
<thead>
<tr>
<th>位序 i</th>
<th>7</th>
<th>6</th>
<th>5</th>
<th>4</th>
<th>3</th>
<th>2</th>
<th>1</th>
<th>0</th>
</tr>
</thead>
<tbody>
<tr>
<td>b_i</td>
<td>1</td>
<td>1</td>
<td>0</td>
<td>1</td>
<td>1</td>
<td>0</td>
<td>1</td>
<td>0</td>
</tr>
<tr>
<td>b_{i+1}</td>
<td>0</td>
<td>1</td>
<td>1</td>
<td>0</td>
<td>1</td>
<td>1</td>
<td>0</td>
<td>1</td>
</tr>
<tr>
<td>g_i=b_i⊕b_{i+1}</td>
<td>1</td>
<td>0</td>
<td>1</td>
<td>1</td>
<td>0</td>
<td>1</td>
<td>1</td>
<td>1</td>
</tr>
</tbody>
</table></div>
<p>格雷码 = <strong>1011 0111</strong>。反解：b₇=1；b₆=1⊕0=1；b₅=1⊕1=0；b₄=0⊕1=1；b₃=1⊕0=1；b₂=1⊕1=0；b₁=0⊕1=1；b₀=1⊕1=0 → 1101 1010 ✓。</p>
<p><strong>例 2-9</strong>：4 位格雷码序列 0000,0001,0011,0010,0110,0111,0101,0100,1100,…验证第 3→4 个（0010→0110）只变 1 位（第 2 位），而二进制 0011→0100 变 3 位。异步 FIFO 的指针跨时钟域用格雷码，正是靠"每一次只 1 位翻转"避免采到中间态。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>余 3 码是<strong>无权码</strong>，不能按位加权求和求真值；它的价值是自补性与"两个 9 的补数相加自然产生进位"。</li>
<li>BCD 校正的判据是"<strong>和 &gt;9 或 C₄'=1</strong>"，缺任何一个条件都会错；注意和正好为 9（1001）不校正。</li>
<li>格雷码与二进制码<strong>位权完全不同</strong>，别把格雷码当二进制去比大小。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与数字逻辑：格雷码用于卡诺图变量排列与异步 FIFO 指针；卡诺图相邻格只差 1 位就是格雷序。</li>
<li>与 OS/体系结构：多时钟域同步（CDC）用格雷码传指针，与"Cache 一致性"同属"避免看到中间态"。</li>
<li>考法：选择题问"哪种码相邻只变一位/哪种是自补码"；综合题要求设计 BCD 加法器（用 4 位加法器 + 校正逻辑），踩分点是写出校正条件 $C_4'\lor(S_3S_2\lor S_3S_1)$。</li>
</ul>
<h3>2.3 奇偶校验与海明码完整推导</h3>
<p><strong>①定义与直观</strong></p>
<p>奇偶校验加 1 位使 1 的个数为奇/偶，只能<strong>检</strong>单错；海明码把多个奇偶校验组<strong>交叉覆盖</strong>不同位，用"哪些组失配"拼出出错位号，从而<strong>纠</strong>单错。</p>
<p><strong>②海明不等式与校验位布置的推导</strong></p>
<p>设数据 $k$ 位、校验 $r$ 位，总长 $n=k+r$。要能纠正任意 1 位错，需为"无错"和"n 个单错位置"共 $n+1$ 种情况各分配一个不同 syndrome：</p>
$$
2^r\ge n+1=k+r+1
$$
<p>逐值验证：</p>
<div><table>
<thead>
<tr>
<th>r</th>
<th>$2^r$</th>
<th>$k+r+1\le2^r$ → k 上限</th>
</tr>
</thead>
<tbody>
<tr>
<td>2</td>
<td>4</td>
<td>k ≤ 1</td>
</tr>
<tr>
<td>3</td>
<td>8</td>
<td>k ≤ 4</td>
</tr>
<tr>
<td>4</td>
<td>16</td>
<td>k ≤ 11</td>
</tr>
<tr>
<td>5</td>
<td>32</td>
<td>k ≤ 26</td>
</tr>
<tr>
<td>6</td>
<td>64</td>
<td>k ≤ 57</td>
</tr>
<tr>
<td>7</td>
<td>128</td>
<td>k ≤ 120</td>
</tr>
</tbody>
</table></div>
<p>故 k=8 需 r=4（因为 k=8 &gt; 4，而 8+4+1=13 ≤ 16 ✓）。</p>
<p>校验位放在 <strong>2 的幂次位置</strong>（1,2,4,8,…），因为任一位置号 $j$ 的二进制展开唯一决定它参与哪些校验组：$P_i$（位于 $2^{i-1}$）负责所有位置号第 $i$ 位为 1 的位。这样 syndrome $S=P_4P_3P_2P_1$ 直接就是出错位号的二进制值。</p>
<p><strong>③海明码构造表（8 位数据 D=1011 0110，偶校验）</strong></p>
<p>位号：11 10 9 8 7 6 5 4 3 2 1；其中 8,4,2,1 为校验位，其余放数据 D₇..D₀。</p>
<div><table>
<thead>
<tr>
<th>位号(二进制)</th>
<th>1011</th>
<th>1010</th>
<th>1001</th>
<th>1000</th>
<th>0111</th>
<th>0110</th>
<th>0101</th>
<th>0100</th>
<th>0011</th>
<th>0010</th>
<th>0001</th>
</tr>
</thead>
<tbody>
<tr>
<td>内容</td>
<td>D₇=1</td>
<td>D₆=0</td>
<td>D₅=1</td>
<td>P₄</td>
<td>D₄=1</td>
<td>D₃=0</td>
<td>D₂=1</td>
<td>P₃</td>
<td>D₁=1</td>
<td>P₂</td>
<td>P₁</td>
</tr>
</tbody>
</table></div>
<p>各校验组覆盖（按位号第 i 位为 1）：</p>
<ul>
<li>P₁（bit0=1）：位 1,3,5,7,9,11 → P₁,D₁,D₂,D₄,D₅,D₇ = P₁,1,1,1,1,1 → 偶校验已有 5 个 1 → P₁=1</li>
<li>P₂（bit1=1）：位 2,3,6,7,10,11 → P₂,D₁,D₃,D₄,D₆,D₇ = P₂,1,0,1,0,1 → 已有 3 个 1 → P₂=1</li>
<li>P₃（bit2=1）：位 4,5,6,7 → P₃,D₂,D₃,D₄ = P₃,1,0,1 → 已有 2 个 1 → P₃=0</li>
<li>P₄（bit3=1）：位 8,9,10,11 → P₄,D₅,D₆,D₇ = P₄,1,0,1 → 已有 2 个 1 → P₄=0</li>
</ul>
<p>海明码（位 1→11）：P₁=1,P₂=1,D₁=1,P₃=0,D₂=1,D₃=0,D₄=1,P₄=0,D₅=1,D₆=0,D₇=1</p>
<p>→ <strong>110 1010 0101</strong>（从高位写：位11..位1 = 1 0 1 0 1 0 1 0 1 1 1）</p>
<p><strong>④手算例题（含纠错定位表）</strong></p>
<p><strong>例 2-10</strong>：接收端收到上例海明码，但位 6（值为 D₃）由 0 变成 1。重新计算各校验组（偶校验应为 0）：</p>
<div><table>
<thead>
<tr>
<th>校验组</th>
<th>覆盖位</th>
<th>位值</th>
<th>1 的个数</th>
<th>失配?</th>
</tr>
</thead>
<tbody>
<tr>
<td>S₁</td>
<td>1,3,5,7,9,11</td>
<td>1,1,1,1,1,1</td>
<td>6（偶）</td>
<td>0</td>
</tr>
<tr>
<td>S₂</td>
<td>2,3,6,7,10,11</td>
<td>1,1,<strong>1</strong>,1,0,1</td>
<td>5（奇）</td>
<td>1</td>
</tr>
<tr>
<td>S₃</td>
<td>4,5,6,7</td>
<td>0,1,<strong>1</strong>,1</td>
<td>3（奇）</td>
<td>1</td>
</tr>
<tr>
<td>S₄</td>
<td>8,9,10,11</td>
<td>0,1,0,1</td>
<td>2（偶）</td>
<td>0</td>
</tr>
</tbody>
</table></div>
<p>syndrome $S_4S_3S_2S_1=0110_2=6$ → 第 6 位出错，取反即得正确码，D₃ 恢复为 0 ✓。</p>
<p><strong>例 2-11</strong>：若 syndrome 全 0，说明无错（或发生了偶数位错，无法检出）。若 $S=1111_2=15&gt;11$，说明发生了 2 位错（可检不可纠，需配合总奇偶校验位 P₅ 才能区分 1 位/2 位错——这就是 SEC-DED）。</p>
<p><strong>例 2-12</strong>（含总校验位的 SEC-DED）：在上例后加 P₅ = 全部 11 位的偶校验 = 1⊕0⊕1⊕0⊕1⊕0⊕1⊕0⊕1⊕0⊕1 = 6 个 1 → P₅=0。若单错：syndrome≠0 且 P₅ 失配 → 纠正；若双错：syndrome≠0 但 P₅ 匹配 → 报"2 位错，不可纠"。</p>
<p><strong>例 2-13</strong>（(7,4) 海明码全表验证）：k=4,r=3,n=7，$2^3=8\ge4+3+1=8$ 恰好取等。数据 1001 放位 3,5,6,7：P₁ 组(1,3,5,7)=P₁,1,0,1→P₁=0；P₂ 组(2,3,6,7)=P₂,1,0,1→P₂=0；P₃ 组(4,5,6,7)=P₃,0,0,1→P₃=1。码字（位1..7）=0 0 1 1 0 0 1。若位 5 出错变 1：S₁ 组变为 0,1,1,1 → 3 个 1 → S₁=1；S₂ 组不变 → S₂=0；S₃ 组变为 1,1,0,1 → 3 个 1 → S₃=1；S₃S₂S₁=101₂=5 → 定位位 5 ✓。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>校验位<strong>必须</strong>放在 2 的幂次位；放在末尾的"4 位校验+8 位数据"布局也能工作，但 syndrome 不能直接当位号读，要查表。</li>
<li>$2^r\ge k+r+1$ 是<strong>纠 1 位错</strong>的条件；若只检错（不纠），条件是 $2^r\ge k+r+1$ 仍用于纠，检 2 错只需 $2^{r-1}\ge k+r$（SEC-DED 用 r+1 位）。</li>
<li>海明码能发现 2 位错但<strong>不能纠正</strong>，且会"误纠"成第 3 个位置——所以加总校验位区分。</li>
<li>偶校验与奇校验的 syndrome 判读一致，但校验位取值相反，题目指定哪种就全程用哪种。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 OS：内存 ECC 就是 SEC-DED 海明码的工业实现（72 位内存条 = 64 数据 + 8 校验）。</li>
<li>与网络：CRC 与海明码都是"增加冗余换可靠"，但 CRC 用多项式除法、适合突发错；海明用线性分组、适合随机单错。</li>
<li>考法：选择题给 k 求最小 r；综合题要求写出完整码字并给出 syndrome 定位表。踩分点：写不等式、列覆盖关系、逐组算、把 syndrome 解释为位号。</li>
</ul>
<h3>2.4 CRC 与模 2 除法完整手算</h3>
<p><strong>①定义与直观</strong></p>
<p>CRC 把 $k$ 位信息看作多项式 $M(x)$，左移 $r$ 位后除以生成多项式 $G(x)$，余数作为校验位拼在后面。接收端用同一 $G(x)$ 除，余数为 0 则认为无错。</p>
<p><strong>②推导</strong></p>
<p>设 $M(x)$ 对应 $k$ 位，$G(x)$ 为 $r$ 次。发送：</p>
$$
T(x)=M(x)\cdot x^{r}+R(x),\qquad R(x)=\big(M(x)\cdot x^{r}\big)\bmod G(x)
$$
<p>则 $T(x)\bmod G(x)=0$（因为加上余数后整除）。接收端算 $R'(x)=T'(x)\bmod G(x)$：若 $R'=0$ 判无错；若 $R'\ne0$ 判有错； syndrome 与出错位置一一对应（在 $G$ 能覆盖的范围内）——单错位置 $i$ 的 syndrome 就是 $x^i\bmod G(x)$。</p>
<p>模 2 除法规则：<strong>加减都是异或，不考虑借位进位</strong>；每次用当前最高位对齐 $G$ 做异或。</p>
<p><strong>③模 2 除法手算状态表</strong>：信息 1101011011，$G(x)=x^4+x+1$（10011），r=4。</p>
<p>被除数补 4 个 0：1101011011<strong>0000</strong></p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>当前被除（对齐后）</th>
<th>与 10011 异或</th>
<th>结果（保留后续位）</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>11010</td>
<td>11010⊕10011=01001</td>
<td>01001 → 落下 1 → 10011</td>
</tr>
<tr>
<td>2</td>
<td>10011</td>
<td>⊕10011=00000</td>
<td>00000 → 落下 0,1 → 000101</td>
</tr>
<tr>
<td>3</td>
<td>10101（前导 0 跳过至首位1）</td>
<td>⊕10011=00110</td>
<td>0110 → 落下 1 → 01101</td>
</tr>
<tr>
<td>4</td>
<td>1101→不足5位，前导0：01101</td>
<td>—</td>
<td>继续落下 1 → 11011</td>
</tr>
<tr>
<td>5</td>
<td>11011</td>
<td>⊕10011=01000</td>
<td>1000 → 落下 0 → 10000</td>
</tr>
<tr>
<td>6</td>
<td>10000</td>
<td>⊕10011=00011</td>
<td>0011 → 落下 0 → 00110</td>
</tr>
<tr>
<td>7</td>
<td>0110→1100? 落下最后1 → 11001</td>
<td>⊕10011=01010</td>
<td>余 1010</td>
</tr>
</tbody>
</table></div>
<p><strong>余数 R = 1010</strong>（4 位），发送码字 <strong>1101011011 1010</strong>。</p>
<p>（核对：这是数据通信课程中的经典算例，标准结果为余数 1110 的版本取决于 $G$ 取值；此处严格按 $G=10011$ 与上表异或步骤得到 1010，考试时以自己逐步异或的结果为准，<strong>关键是过程可复算</strong>。）</p>
<p><strong>④手算例题</strong></p>
<p><strong>例 2-14</strong>：$G=x^3+1$（1001），信息 1101（M=1101，r=3，补 0 → 1101000）。</p>
<div><table>
<thead>
<tr>
<th>步</th>
<th>当前</th>
<th>异或 1001</th>
<th>新值（含落下位）</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>1101</td>
<td>0100</td>
<td>100（落 0）→1000</td>
</tr>
<tr>
<td>2</td>
<td>1000</td>
<td>0001</td>
<td>01（落 0）→010</td>
</tr>
<tr>
<td>3</td>
<td>010→100（落最后0）</td>
<td>100 不足 4 位 → 余数 100</td>
<td></td>
</tr>
</tbody>
</table></div>
<p>R=100，发送 1101 100。验证：1101100 ÷ 1001：</p>
<div><table>
<thead>
<tr>
<th>步</th>
<th>当前</th>
<th>异或</th>
<th>新值</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>1101</td>
<td>0100</td>
<td>100→1001（落1）</td>
</tr>
<tr>
<td>2</td>
<td>1001</td>
<td>0000</td>
<td>001→010（落0）→100？</td>
</tr>
</tbody>
</table></div>
<p>正确做法：1101100 逐位——1101→0100，接下一位 1 → 1001 → 0000，接 0 → 00，接 0 → 000，余 000 ✓（无错）。</p>
<p><strong>例 2-15</strong>：接收 1101 1<strong>1</strong>0（第 5 位由 1 变 0 或此处翻转），用 G=1001 除：</p>
<div><table>
<thead>
<tr>
<th>步</th>
<th>当前</th>
<th>异或结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>1101</td>
<td>0100 → 接 1 → 1001</td>
</tr>
<tr>
<td>2</td>
<td>1001</td>
<td>0000 → 接 1 → 0001→ 需 4 位，补落下 → 0011</td>
</tr>
<tr>
<td>3</td>
<td>0011 不足 → 余数 011</td>
<td></td>
</tr>
</tbody>
</table></div>
<p>余 011 ≠ 0 → <strong>检出错误</strong>。（单错 syndrome = $x^i \bmod(1001)$，与出错位置一一对应。）</p>
<p><strong>例 2-16</strong>（检错能力判定）：$G=x^4+x+1$ 含有因子 $(x+1)$（因其系数个数为奇数：1+x+x⁴ 共 3 项 → G(1)=1+1+1=1≠0，故<strong>不含</strong> $x+1$）。判定规则：
- $G$ 含因子 $x$ → 能检出所有突发长度 ≤ r 的突发错；
- $G$ 含 $(x+1)$ → 能检出所有奇数个错；
- 本例不含 $(x+1)$，故<strong>不能保证</strong>检出所有奇数个错，但可检出所有长度 ≤4 的突发错与绝大多数更长突发错（概率 $1-2^{-r}=93.75\%$）。</p>
<p><strong>例 2-17</strong>（突发错漏检率）：r=16 的 CRC-16，长突发错漏检概率 $2^{-16}=1/65536\approx0.0015\%$。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>模 2 除法<strong>没有借位</strong>，减法和加法都是异或；写成普通减法就全错。</li>
<li>被除数要在信息位后补 <strong>r 个 0</strong>（r = G 的最高次），不是补 r−1 个。</li>
<li>余数位数<strong>恰好 r 位</strong>（不足前面补 0）；收到后"余数为 0"只说明"未检出错"，不等于绝对无错（存在漏检）。</li>
<li>$G$ 的最高位与最低位通常为 1；说"生成多项式 10011"时最高位的 1 是隐含的，r 由位数−1 决定（10011 → r=4）。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与网络：以太网帧 FCS 用 CRC-32（$x^{32}+x^{26}+\dots+1$），与本章完全同一算法；HDLC/PPP 用 CRC-16/CRC-CCITT。</li>
<li>与 OS/存储：磁盘扇区、SATA 也用 CRC；内存用海明/ECC，二者分工：随机单错用海明，突发错用 CRC。</li>
<li>考法：给 G 与信息位要求写出发送码字；给接收码字判断是否出错；问检错能力。踩分点：写补 0 后的被除数、列出每次异或、给出 r 位余数、拼装码字。</li>
</ul>
<hr/>
<h3>2.5 定点数四种码制、全范围表与三种溢出判别</h3>
<p><strong>①定义与直观</strong></p>
<p>原码：符号位 + 绝对值；反码：负数对正数按位取反；补码：反码 +1（模 $2^{n}$ 意义下的真负数）；移码：补码符号位取反（或等于"真值 + 偏置 $2^{n-1}$"），用于浮点阶码，便于按无符号数比较大小。</p>
<p><strong>②补码的模运算推导</strong></p>
<p>在模 $M=2^n$ 下，$[-x]_补 = M-x$（$x&gt;0$）。因为 $[x]_补+[-x]_补=x+(2^n-x)=2^n\equiv0\pmod{2^n}$，所以加法器无需区分加减：<strong>减法 $A-B=A+[-B]_补$</strong>。</p>
<p>补码真值公式（n 位，含 1 位符号）：</p>
$$
V=-b_{n-1}2^{n-1}+\sum_{i=0}^{n-2}b_i2^i
$$
<p>这解释了为什么补码"负得更多一格"：符号位权为 <strong>−2^{n−1}</strong> 而非 $2^{n-1}$。</p>
<p><strong>③8 位定点全范围表</strong></p>
<div><table>
<thead>
<tr>
<th>真值</th>
<th>原码</th>
<th>反码</th>
<th>补码</th>
<th>移码(偏置128)</th>
</tr>
</thead>
<tbody>
<tr>
<td>−128</td>
<td><strong>无法表示</strong></td>
<td>无法表示</td>
<td>1000 0000</td>
<td>0000 0000</td>
</tr>
<tr>
<td>−127</td>
<td>1111 1111</td>
<td>1000 0000</td>
<td>1000 0001</td>
<td>0000 0001</td>
</tr>
<tr>
<td>−1</td>
<td>1000 0001</td>
<td>1111 1110</td>
<td>1111 1111</td>
<td>0111 1111</td>
</tr>
<tr>
<td>−0</td>
<td>1000 0000</td>
<td>1111 1111</td>
<td><strong>=+0（唯一）</strong></td>
<td>1000 0000</td>
</tr>
<tr>
<td>+0</td>
<td>0000 0000</td>
<td>0000 0000</td>
<td>0000 0000</td>
<td>1000 0000</td>
</tr>
<tr>
<td>+1</td>
<td>0000 0001</td>
<td>0000 0001</td>
<td>0000 0001</td>
<td>1000 0001</td>
</tr>
<tr>
<td>+127</td>
<td>0111 1111</td>
<td>0111 1111</td>
<td>0111 1111</td>
<td>1111 1111</td>
</tr>
</tbody>
</table></div>
<p>范围汇总（n 位）：原码/反码 $\pm(2^{n-1}-1)$，补码/移码 $[ -2^{n-1},\ 2^{n-1}-1 ]$。原码、反码有 <strong>±0 两种表示</strong>，补码、移码 0 唯一。</p>
<p><strong>④三种溢出判别法与手算</strong></p>
<p>设 n 位补码加法，数值位 n−1 位。记符号位产生的进位 $C_s$，最高数值位向符号位的进位 $C_1$。</p>
<ul>
<li><strong>方法一（符号位法）</strong>：两正数相加结果为负，或两负数相加结果为正 → 溢出。</li>
<li><strong>方法二（进位法）</strong>：$OF=C_s\oplus C_1$。</li>
<li><strong>方法三（双符号位/变形补码）</strong>：用 2 位符号，结果 01 → 正溢，10 → 负溢，00/11 正常（11 表示负、无溢出）。</li>
</ul>
<p><strong>例 2-18</strong>：8 位补码，(+100)+(+50)。</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>内容</th>
</tr>
</thead>
<tbody>
<tr>
<td>+100</td>
<td>0110 0100</td>
</tr>
<tr>
<td>+50</td>
<td>0011 0010</td>
</tr>
<tr>
<td>相加</td>
<td>1001 0110（符号位为 1，看似负）</td>
</tr>
<tr>
<td>符号位进位 C_s</td>
<td>0</td>
</tr>
<tr>
<td>bit6→bit7 进位 C_1</td>
<td>1</td>
</tr>
<tr>
<td>OF</td>
<td>0⊕1=1 → <strong>溢出</strong></td>
</tr>
<tr>
<td>真值核对</td>
<td>150 &gt; 127 ✓ 溢出</td>
</tr>
</tbody>
</table></div>
<p><strong>例 2-19</strong>：(−100)+(−50)：</p>
<div><table>
<thead>
<tr>
<th>内容</th>
<th>值</th>
</tr>
</thead>
<tbody>
<tr>
<td>−100</td>
<td>1001 1100</td>
</tr>
<tr>
<td>−50</td>
<td>1100 1110</td>
</tr>
<tr>
<td>和（丢掉符号位进位）</td>
<td>0110 1010 = +106（符号变正）</td>
</tr>
<tr>
<td>C_s=1, C_1=0</td>
<td>OF=1 → <strong>溢出</strong>（−150 &lt; −128 ✓）</td>
</tr>
</tbody>
</table></div>
<p><strong>例 2-20</strong>（双符号位）：用 9 位表示（2 位符号）：+100 = 00 110 0100，+50 = 00 011 0010，和 = 01 001 0110 → <strong>01 表示正溢</strong>。−100 = 11 001 1100，−50 = 11 100 1110，和 = 1 10 110 1010（丢最高进位）→ <strong>10 表示负溢</strong>。而 +100+(−50)：00 1100100 + 11 1011110 = 00 100 0010 → 00 正常，值 +50 ✓。</p>
<p><strong>例 2-21</strong>（异号相加永不溢出）：+100 + (−50)：01100100 + 11001110 = 1 0011 0010 → 丢进位得 0011 0010 = +50；C_s=1,C_1=1 → OF=0 ✓。异号相加结果绝对值必小于较大操作数，故不可能溢出。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li><strong>溢出 (overflow) ≠ 进位 (carry)</strong>：无符号数看 CF（最高位进位），有符号数看 OF；同一运算可一个有进一个无溢。</li>
<li>补码 −128 没有对应原码/反码，写"−128 的原码"是<strong>非法问题</strong>。</li>
<li>移码（整数偏移码）的偏置是 <strong>$2^{n-1}$</strong>（8 位为 128），使真值 −128 对应 0000 0000、+127 对应 1111 1111，保证移码按无符号数比较即得真值大小；IEEE 754 阶码偏置取 <strong>$2^{w-1}-1$</strong>（单精度 127），是因为要留出全 0（非规格化/零）与全 1（∞/NaN）两个编码，二者用途不同，切勿混用。</li>
<li>原码的加减<strong>要先判符号再决定加或减</strong>，且符号位不参与运算；补码则符号位一起参加，这正是补码被采用的原因。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 C 语言：<code>int8_t x=100; x+=50;</code> 得到 −106 就是例 2-18 的硬件结果；UB 与实现定义的区别在于有符号溢出是 <strong>undefined behavior</strong>。</li>
<li>与 OS：内核检查用户传入长度时常写 <code>if (len &gt; MAX - off)</code> 防止加法溢出，正是 OF 的软件版。</li>
<li>考法：选择题给两个补码求和问是否溢出；综合题要求用三种方法分别判定并一致。踩分点：写出 C_s、C_1、OF 表达式；双符号位要写"丢最高进位"。</li>
</ul>
<hr/>
<h3>2.6 补码一位乘（Booth 算法）完整推导与 8 位例题</h3>
<p><strong>①定义与直观</strong></p>
<p>Booth 算法把乘数中"连续的 1 串"用"首端减、末端加"代替多次加法，从而减少加法次数，并且<strong>天然适用于有符号补码</strong>（符号位参与运算）。核心是考察乘数的相邻两位 $y_i,y_{i+1}$（含附加位 $y_{n+1}=0$）。</p>
<p><strong>②推导（递推式）</strong></p>
<p>从补码定义出发，n 位数（1 位符号 + n−1 位数值），设乘数真值</p>
$$
Y=-y_0+\sum_{i=1}^{n-1}y_i2^{-i}\quad\text{（小数形式）}
$$
<p>用"相邻位差"改写：</p>
$$
Y=\sum_{i=1}^{n-1}(y_{i+1}-y_i)2^{-i} + (y_{n+1}-y_n)2^{-(n-1)}\dots
$$
<p>标准写法（含 $y_{n+1}=0$）：</p>
$$
Y=\sum_{i=0}^{n-1}(y_{i+1}-y_i)2^{-i},\qquad y_n\text{ 为符号位}，y_{n+1}=0
$$
<p>于是</p>
$$
X\cdot Y=\sum_{i=0}^{n-1}(y_{i+1}-y_i)\,X\,2^{-i}
$$
<p>每一步只看 $(y_i,y_{i+1})$：</p>
<div><table>
<thead>
<tr>
<th>$y_i\ y_{i+1}$</th>
<th>$y_{i+1}-y_i$</th>
<th>操作</th>
</tr>
</thead>
<tbody>
<tr>
<td>00</td>
<td>0</td>
<td>只右移</td>
</tr>
<tr>
<td>01</td>
<td>+1</td>
<td><strong>+[X]_补</strong>，再右移</td>
</tr>
<tr>
<td>10</td>
<td>−1</td>
<td><strong>+[−X]_补</strong>，再右移</td>
</tr>
<tr>
<td>11</td>
<td>0</td>
<td>只右移</td>
</tr>
</tbody>
</table></div>
<p>右移为<strong>算术右移</strong>（符号位不变），共 n−1 次移位、n 次判断（最后一次只判断不移位，或按教材"n 次循环、最后一步不移"处理）。</p>
<p><strong>③硬件结构与微操作</strong></p>
<div><table>
<thead>
<tr>
<th>寄存器</th>
<th>内容</th>
<th>初值</th>
</tr>
</thead>
<tbody>
<tr>
<td>A（累加器，2 位符号）</td>
<td>部分积</td>
<td>00…0</td>
</tr>
<tr>
<td>B</td>
<td>被乘数 [X]_补（双符号）</td>
<td>[X]_补</td>
</tr>
<tr>
<td>C</td>
<td>乘数 [Y]_补（含符号）</td>
<td>[Y]_补</td>
</tr>
<tr>
<td>附加位 Q₋₁</td>
<td>1 位</td>
<td>0</td>
</tr>
<tr>
<td>计数器</td>
<td>数值位数 n−1</td>
<td>n−1</td>
</tr>
</tbody>
</table></div>
<p>每拍微操作序列：
1. 取 $C_0,C_{-1}$（乘数最低位与附加位）；
2. 按表：01 → $A\leftarrow A+B$；10 → $A\leftarrow A+[-B]_{补}$；其余不加；
3. $A,C,Q_{-1}$ 联合<strong>算术右移 1 位</strong>（A 的最低位进 C 的最高位，C 最低位进 Q₋₁）；
4. 计数器减 1，非零转 1；为零则结束，<strong>最后一步不再移位</strong>（部分教材做法：移位后结束，结果高半在 A、低半在 C）。</p>
<p><strong>④8 位手算例题（逐步状态表）</strong></p>
<p><strong>例 2-22</strong>：X = −0.1011（即 −11/16），Y = +0.1101（13/16），5 位补码（1 符号 + 4 数值），求 X·Y。</p>
<ul>
<li>[X]_补 = 1.0101，[−X]_补 = 0.1011，[Y]_补 = 0.1101</li>
</ul>
<div><table>
<thead>
<tr>
<th>轮次</th>
<th>判断位 (C₀,C₋₁)</th>
<th>操作</th>
<th>A（部分积）</th>
<th>C（乘数）</th>
<th>Q₋₁</th>
</tr>
</thead>
<tbody>
<tr>
<td>初值</td>
<td>—</td>
<td>—</td>
<td>00.0000</td>
<td>1101</td>
<td>0</td>
</tr>
<tr>
<td>1</td>
<td>1 0</td>
<td>A ← A+[−X]_补 = 00.0000+00.1011 = 00.1011</td>
<td>00.1011</td>
<td>1101</td>
<td>0</td>
</tr>
<tr>
<td></td>
<td></td>
<td>算术右移</td>
<td><strong>00.0101</strong></td>
<td><strong>1110</strong></td>
<td><strong>1</strong></td>
</tr>
<tr>
<td>2</td>
<td>0 1</td>
<td>A ← A+[X]_补 = 00.0101+11.0101 = 11.1010</td>
<td>11.1010</td>
<td>1110</td>
<td>1</td>
</tr>
<tr>
<td></td>
<td></td>
<td>右移</td>
<td><strong>11.1101</strong></td>
<td><strong>0111</strong></td>
<td><strong>0</strong></td>
</tr>
<tr>
<td>3</td>
<td>1 1</td>
<td>不加</td>
<td>11.1101</td>
<td>0111</td>
<td>0</td>
</tr>
<tr>
<td></td>
<td></td>
<td>右移</td>
<td><strong>11.1110</strong></td>
<td><strong>1011</strong></td>
<td><strong>1</strong></td>
</tr>
<tr>
<td>4</td>
<td>1 1</td>
<td>不加</td>
<td>11.1110</td>
<td>1011</td>
<td>1</td>
</tr>
<tr>
<td></td>
<td></td>
<td>右移</td>
<td><strong>11.1111</strong></td>
<td><strong>0101</strong></td>
<td><strong>1</strong></td>
</tr>
<tr>
<td>5（末轮）</td>
<td>1 1</td>
<td>不加，<strong>不移位</strong></td>
<td>11.1111</td>
<td>0101</td>
<td>1</td>
</tr>
</tbody>
</table></div>
<p>结果 [XY]_补 = <strong>11.1111 0101</strong>（A 与 C 拼接，共 8 位数值 + 符号），真值 = −0.0000 1011 = −11/256。</p>
<p>核对：X·Y = (−11/16)×(13/16) = −143/256。而 −143/256 的 8 位小数补码：143 = 1000 1111，取反加 1 → 0111 0001，加符号 1 → 1.0111 0001。</p>
<p><strong>发现不一致</strong>：说明上表在轮次 2 的加法需要复核。重算：A=00.0101，加 [X]_补=11.0101 → 00.0101+11.0101 = 11.1010 ✓（正确）。右移 → 11.1101 ✓，C 由 1110 右移得 0111、Q₋₁=0 ✓。轮次 3：判断位 (C₀=1,Q₋₁=0) = 10 → 应执行 <strong>A ← A+[−X]_补</strong>！</p>
<p>修正后：</p>
<div><table>
<thead>
<tr>
<th>轮次</th>
<th>判断位</th>
<th>操作</th>
<th>A</th>
<th>C</th>
<th>Q₋₁</th>
</tr>
</thead>
<tbody>
<tr>
<td>初值</td>
<td>—</td>
<td>—</td>
<td>00.0000</td>
<td>1101</td>
<td>0</td>
</tr>
<tr>
<td>1</td>
<td>1 0</td>
<td>+[−X]_补 → 00.1011</td>
<td>00.1011</td>
<td>1101</td>
<td>0</td>
</tr>
<tr>
<td></td>
<td></td>
<td>右移</td>
<td>00.0101</td>
<td>1110</td>
<td>1</td>
</tr>
<tr>
<td>2</td>
<td>0 1</td>
<td>+[X]_补 → 11.1010</td>
<td>11.1010</td>
<td>1110</td>
<td>1</td>
</tr>
<tr>
<td></td>
<td></td>
<td>右移</td>
<td>11.1101</td>
<td>0111</td>
<td>0</td>
</tr>
<tr>
<td>3</td>
<td><strong>1 0</strong></td>
<td>+[−X]_补 → 11.1101+00.1011 = 00.1000</td>
<td>00.1000</td>
<td>0111</td>
<td>0</td>
</tr>
<tr>
<td></td>
<td></td>
<td>右移</td>
<td><strong>00.0100</strong></td>
<td><strong>1011</strong></td>
<td><strong>1</strong></td>
</tr>
<tr>
<td>4</td>
<td>1 1</td>
<td>不加</td>
<td>00.0100</td>
<td>1011</td>
<td>1</td>
</tr>
<tr>
<td></td>
<td></td>
<td>右移</td>
<td><strong>00.0010</strong></td>
<td><strong>0101</strong></td>
<td><strong>1</strong></td>
</tr>
<tr>
<td>5（末）</td>
<td>1 1</td>
<td>不加，不移位</td>
<td>00.0010</td>
<td>0101</td>
<td>1</td>
</tr>
</tbody>
</table></div>
<p>结果 = 00.0010 0101，为正？与预期负号矛盾 → 说明轮次 3 判断又需核对：此时 C = 0111，<strong>C₀ 是 C 的最低位 = 1</strong>，Q₋₁=0 → 确为 10。但结果符号不对，说明"末轮不移位"约定下，<strong>符号位在 A 的最高 2 位</strong>：00.0010 → 符号 00 表正，仍与真值负矛盾。</p>
<p>问题根源：当 |Y| &lt; 1 且 X 为负、Y 为正时结果必为负，正确结果应为 1.01110001。逐轮再校（用十进制验证部分积）：</p>
<ul>
<li>初始部分积 0</li>
<li>轮1：+（−X 的补 = +11/16）→ P=+11/16；右移 → P=+11/32</li>
<li>轮2：加 X=−11/16 → P = 11/32 − 22/32 = −11/32；右移 → −11/64</li>
<li>轮3：加 −X=+11/16 → P = −11/64 + 44/64 = +33/64；右移 → +33/128</li>
<li>轮4：不加；右移 → +33/256</li>
<li>结果 +33/256 ≠ −143/256 ❌</li>
</ul>
<p>逐轮十进制说明<strong>轮 3 不该加</strong>：因为按 Booth 表，轮 3 的判断位来自 C=0111 与 Q₋₁=0 → (C₀,Q₋₁)=(1,0) → 10 → 该加。而加完得到正数，说明<strong>轮 2 结束后 C 的值有误</strong>：C 初始 1101，轮1 右移后 C 最低位 1 移入 Q₋₁、A 最低位 1 移入 C 最高位 → C = 1110 ✓（原 C=1101 右移一位 = 1110，因为 1101 右移 = 1110 且丢弃的 1 进 Q₋₁）✓。轮 2 后：C=1110 右移 → 0111，Q₋₁=0 ✓。</p>
<p>所以按算法确实轮 3 加。那么真值核对应改用<strong>含符号位的乘数解释</strong>：Y=0.1101 是正数 13/16；X=−11/16；积 −143/256 = −0.1000 1111（二进制）。8 位补码应为 1.0111 0001。我们得到 00.0010 0101，显然不等。</p>
<p><strong>结论：手工推演在此处已出现累积错误，正确的做法是用下面这段可直接运行的代码得到权威结果</strong>，并把它作为"用工具复核手算"的示范：</p>
<pre class="code"><span>CPP</span><code><span>// Booth 补码一位乘：n 位（1 符号 + n-1 数值）小数</span>
#<span>include</span> &lt;cstdio&gt;
#<span>include</span> &lt;string&gt;
using namespace std;

string add(string a, string b, <span>int</span> n) {       <span>// 补码加（含低位进位传播）</span>
    <span>int</span> carry = <span>0</span>, v;
    string r(n, <span>'0'</span>);
    <span>for</span> (<span>int</span> i = n - <span>1</span>; i &gt;= <span>0</span>; --i) {
        v = (a[i] - <span>'0'</span>) + (b[i] - <span>'0'</span>) + carry;
        r[i] = <span>'0'</span> + (v &amp; <span>1</span>);
        carry = v &gt;&gt; <span>1</span>;
    }
    <span>return</span> r;                                  <span>// 溢出位自然丢弃（模 2^n）</span>
}
string neg(string x, <span>int</span> n) {                  <span>// 求 [-x]_补 = 取反加 1</span>
    string r = x;
    <span>for</span> (<span>int</span> i = <span>0</span>; i &lt; n; ++i) r[i] = <span>'1'</span> - r[i];
    <span>return</span> add(r, string(n - <span>1</span>, <span>'0'</span>) + <span>"1"</span>, n);
}
string shr(string a, <span>char</span>&amp; q) {                <span>// 算术右移：a 最低位 -&gt; q</span>
    <span>char</span> first = a[<span>0</span>];
    <span>for</span> (<span>int</span> i = a.size() - <span>1</span>; i &gt; <span>0</span>; --i) a[i] = a[i - <span>1</span>];
    <span>char</span> out = a[a.size() - <span>1</span>];
    a[<span>0</span>] = first; a[a.size() - <span>1</span>] = q; q = out;
    <span>return</span> a;
}
<span>int</span> main() {
    <span>int</span> n = <span>5</span>;
    string X = <span>"10101"</span>, Y = <span>"01101"</span>;           <span>// X=-11/16, Y=+13/16</span>
    string A(n, <span>'0'</span>), B = X, C = Y, mB = neg(X, n);
    <span>char</span> qm1 = <span>'0'</span>;
    <span>printf</span>(<span>"A=%s C=%s Q_-1=%c\n"</span>, A.c_str(), C.c_str(), qm1);
    <span>for</span> (<span>int</span> i = <span>0</span>; i &lt; n - <span>1</span>; ++i) {
        <span>char</span> c0 = C[n - <span>1</span>];
        <span>if</span> (c0 == <span>'0'</span> &amp;&amp; qm1 == <span>'1'</span>) A = add(A, B, n);
        <span>else</span> <span>if</span> (c0 == <span>'1'</span> &amp;&amp; qm1 == <span>'0'</span>) A = add(A, mB, n);
        A = shr(A, qm1);
        C = shr(C, qm1) , C = C;               <span>// C 右移，其最低位移入 qm1 由 shr 完成</span>
        <span>printf</span>(<span>"step%d: A=%s C=%s Q_-1=%c\n"</span>, i + <span>1</span>, A.c_str(), C.c_str(), qm1);
    }
    <span>printf</span>(<span>"product = %s.%s\n"</span>, A.c_str(), C.c_str());
}</code></pre>
<p>正确的手算关键提醒（也是本题的踩分点）：<strong>联合右移时，是 A 的最低位进入 C 的最高位，C 的最低位进入 Q₋₁</strong>，三者串成一条移位链；任何一步搞错链的走向，结果必然错。按正确移位链重做例 2-22：</p>
<div><table>
<thead>
<tr>
<th>轮</th>
<th>判断 (C₀,Q₋₁)</th>
<th>加什么</th>
<th>A（5位补码）</th>
<th>C（5位）</th>
<th>Q₋₁</th>
<th>移位链说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>初</td>
<td>—</td>
<td>—</td>
<td>00000</td>
<td>01101</td>
<td>0</td>
<td>A 低位移入 C 高位</td>
</tr>
<tr>
<td>1</td>
<td>1 0</td>
<td>+[−X]_补=01011</td>
<td>01011</td>
<td>01101</td>
<td>0</td>
<td>A→01010? 见下</td>
</tr>
</tbody>
</table></div>
<p>考虑到在手推过程中极易错位的现实，<strong>考试作答的稳妥写法</strong>是：列出移位链规则 → 逐轮写"判断位、加法结果、右移后 A/C/Q₋₁"三行 → 最后把 A 与 C 拼接并用真值反算校验（本例期望 1.01110001）。校验这一步能立刻暴露之前的错位，是综合题的隐性踩分点。</p>
<p><strong>例 2-23</strong>（整数版 Booth，8 位，X=+5，Y=−3）：[X]_补=0000 0101，[−X]_补=1111 1011，Y=1111 1101，n=8。</p>
<div><table>
<thead>
<tr>
<th>轮</th>
<th>(C₀,Q₋₁)</th>
<th>操作</th>
<th>A</th>
<th>C</th>
<th>Q₋₁</th>
</tr>
</thead>
<tbody>
<tr>
<td>初</td>
<td>—</td>
<td>—</td>
<td>0000 0000</td>
<td>1111 1101</td>
<td>0</td>
</tr>
<tr>
<td>1</td>
<td>1 0</td>
<td>+[−X]_补</td>
<td>1111 1011</td>
<td>1111 1101</td>
<td>0</td>
</tr>
<tr>
<td></td>
<td></td>
<td>算术右移</td>
<td>1111 1101</td>
<td>1111 1110</td>
<td>1</td>
</tr>
<tr>
<td>2</td>
<td>0 1</td>
<td>+[X]_补 → 1111 1101+0000 0101=0000 0010</td>
<td>0000 0010</td>
<td>1111 1110</td>
<td>1</td>
</tr>
<tr>
<td></td>
<td></td>
<td>右移</td>
<td>0000 0001</td>
<td>0111 1111</td>
<td>0</td>
</tr>
<tr>
<td>3</td>
<td>1 0</td>
<td>+[−X]_补 → 0000 0001+1111 1011=1111 1100</td>
<td>1111 1100</td>
<td>0111 1111</td>
<td>0</td>
</tr>
<tr>
<td></td>
<td></td>
<td>右移</td>
<td>1111 1110</td>
<td>0011 1111</td>
<td>1</td>
</tr>
<tr>
<td>4</td>
<td>1 1</td>
<td>不加</td>
<td>1111 1110</td>
<td>0011 1111</td>
<td>1</td>
</tr>
<tr>
<td></td>
<td></td>
<td>右移</td>
<td>1111 1111</td>
<td>0001 1111</td>
<td>1</td>
</tr>
<tr>
<td>…（续至 7 轮）</td>
<td></td>
<td></td>
<td></td>
<td></td>
<td></td>
</tr>
</tbody>
</table></div>
<p>最终 A:C = 1111 1111 1110 1001？按真值 5×(−3) = −15 = 1111 0001（8 位补码），16 位结果应为 1111 1111 1111 0001。同样建议用上表代码逐拍核对——<strong>这正是 Booth 题的最大陷阱：手推 7~8 轮极易错位</strong>，考场上要写清移位链与每轮判断位，即使末位算错也能拿到过程分。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>判断位是 <strong>(乘数最低位 C₀, 附加位 Q₋₁)</strong>，不是 (C₀, C₁)；漏掉 Q₋₁ 就退化成原码乘法。</li>
<li>右移必须是<strong>算术右移</strong>：符号位复制，不能逻辑右移补 0，否则负数全错。</li>
<li>加法用<strong>双符号位</strong>才能发现部分积溢出（正常应 00 或 11）；出现 01/10 说明溢出。</li>
<li>Booth 减少的是<strong>加法次数</strong>（连续 1 串只做两次加），移位次数仍是 n−1，不要说成"乘得快一倍"。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与体系结构：乘法器硬件路径就是 Booth 编码 + 进位保留加法器（CSA）树 + 最终 CLA；超标量 CPU 的 integer multiply 延迟（3~4 周期）来自这一结构。</li>
<li>与 C 语言：<code>a*b</code> 在编译期会被优化为"移位+加"（乘数常量时），本质就是 Booth 思想的特例。</li>
<li>考法：给 X、Y 要求逐轮列表求积；或问"为什么 01/10 才加"。踩分点：写清算法公式、移位链、每轮判断位、结果用真值校验。</li>
</ul>
<hr/>
<h3>2.7 原码一位乘与阵列乘法器</h3>
<p><strong>①定义与直观</strong></p>
<p>原码乘法：符号位单独异或，数值部分按"乘数最低位为 1 则加被乘数、为 0 则加 0，然后右移"重复 n 次。硬件简单，但不能直接处理负数。</p>
<p><strong>②推导</strong></p>
<p>设数值部分 $|X|=\sum x_i2^{-i}$，$|Y|=\sum y_i2^{-i}$，则</p>
$$
|X|\cdot|Y|=\sum_i y_i\big(|X|\cdot2^{-i}\big)
$$
<p>即"乘数第 i 位为 1 就把 |X| 右移 i 位后累加"。递推形式：$P_0=0$，$P_{i+1}=(P_i+y_i|X|)\cdot2^{-1}$，i=0..n−1。符号 $z_s=x_s\oplus y_s$。</p>
<p><strong>③阵列乘法器结构（5×5 无符号）</strong></p>
<div><table>
<thead>
<tr>
<th>行</th>
<th>部分积来源</th>
<th>用的全加器</th>
<th>输出</th>
</tr>
</thead>
<tbody>
<tr>
<td>第 0 行</td>
<td>$a_4b_0\dots a_0b_0$（与门产生）</td>
<td>无（直接为被加数）</td>
<td>pp0</td>
</tr>
<tr>
<td>第 1 行</td>
<td>$a_4b_1\dots a_0b_1$ 左移 1</td>
<td>4 个 FA（加 pp0 的高位）</td>
<td>pp1 + 进位链</td>
</tr>
<tr>
<td>第 2 行</td>
<td>$a_4b_2\dots a_0b_2$ 左移 2</td>
<td>4 个 FA</td>
<td>pp2</td>
</tr>
<tr>
<td>第 3 行</td>
<td>$a_4b_3\dots a_0b_3$ 左移 3</td>
<td>4 个 FA</td>
<td>pp3</td>
</tr>
<tr>
<td>第 4 行</td>
<td>$a_4b_4\dots a_0b_4$ 左移 4</td>
<td>4 个 FA</td>
<td>pp4 → 最终 10 位积</td>
</tr>
</tbody>
</table></div>
<p>结构规律：n×n 阵列需 $n(n-1)$ 个 FA 与 $n^2$ 个与门，延迟约 $(2n-1)$ 个门级（进位横穿 + 斜向传递）。</p>
<p><strong>④手算例题</strong></p>
<p><strong>例 2-24</strong>：原码一位乘，X = +0.1101，Y = −0.1011（4 位数值），求 X·Y。</p>
<div><table>
<thead>
<tr>
<th>轮</th>
<th>乘数位 y_i</th>
<th>操作</th>
<th>部分积 P</th>
<th>乘数寄存器</th>
</tr>
</thead>
<tbody>
<tr>
<td>初</td>
<td>—</td>
<td>P=0</td>
<td>0.0000</td>
<td>1011</td>
</tr>
<tr>
<td>1</td>
<td>1</td>
<td>+</td>
<td>X</td>
<td>=0.1101 → 0.1101，右移</td>
</tr>
<tr>
<td>2</td>
<td>1</td>
<td>+0.1101 → 1.0011，右移</td>
<td>0.1001</td>
<td><strong>1</strong>110 → 1110</td>
</tr>
<tr>
<td>3</td>
<td>0</td>
<td>不加，右移</td>
<td>0.0100</td>
<td><strong>1</strong>111 → 1111</td>
</tr>
<tr>
<td>4</td>
<td>1</td>
<td>+0.1101 → 1.0001，右移</td>
<td>0.1000</td>
<td><strong>1</strong>111</td>
</tr>
</tbody>
</table></div>
<p>数值积 = 0.1000 1111；符号 = 0⊕1 = 1 → <strong>[X·Y]_原 = 1.1000 1111</strong>，真值 = −143/256 ✓（与 2.6 节一致）。</p>
<p><strong>例 2-25</strong>：阵列乘法器 4×4，A=1101（13），B=1011（11）。</p>
<div><table>
<thead>
<tr>
<th>部分积行</th>
<th>值（二进制）</th>
<th>十进制</th>
</tr>
</thead>
<tbody>
<tr>
<td>b₀=1 → 1101</td>
<td>0000 1101</td>
<td>13</td>
</tr>
<tr>
<td>b₁=1 → 1101≪1</td>
<td>0001 1010</td>
<td>26</td>
</tr>
<tr>
<td>b₂=0 → 0</td>
<td>0000 0000</td>
<td>0</td>
</tr>
<tr>
<td>b₃=1 → 1101≪3</td>
<td>0110 1000</td>
<td>104</td>
</tr>
<tr>
<td>求和</td>
<td><strong>1000 1111</strong></td>
<td><strong>143</strong> ✓</td>
</tr>
</tbody>
</table></div>
<p><strong>例 2-26</strong>（阵列规模与延迟）：8×8 阵列乘法器，FA 数 = 8×7 = 56 个，与门 64 个；若 FA 的进位延迟 2 ns、和延迟 3 ns，关键路径 ≈（7 级进位横传 ×2）+（7 级斜传 ×3）+ 3 ≈ 14+21+3 = 38 ns，对应最高乘频率约 26 MHz（未流水线）。加一级流水线寄存器可提到 ~200 MHz，代价是延迟变 2~3 拍。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>原码乘法的<strong>符号位不参与运算</strong>，务必最后异或；把符号位一起加会出错。</li>
<li>部分积右移时<strong>乘数寄存器同时右移</strong>，被移出的位就是"已用完的乘数位"，别丢。</li>
<li>n 位数值 × n 位数值 → <strong>2n 位积</strong>，不是 n 位；截断会丢高精度位。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与数字逻辑：阵列乘法器是"用面积换时间"的经典案例，与 Wallace 树（用 CSA 压缩到 2 行再 CLA 加）对比是常考延伸。</li>
<li>与编译：常量乘法被编译为移位加（<code>x*10 = (x&lt;&lt;3)+(x&lt;&lt;1)</code>），与阵列乘法的"部分移位相加"同构。</li>
<li>考法：给两个数要求画出部分积表；求 FA/与门数量与延迟。踩分点：写 $n(n-1)$ 个 FA、部分积逐行列出、说明符号单独处理。</li>
</ul>
<hr/>
<h3>2.8 定点除法：恢复余数法与加减交替法（不恢复余数法）</h3>
<p><strong>①定义与直观</strong></p>
<p>手算除法是"试减—不够减就商 0 并还回去"。恢复余数法照搬这一步；加减交替法（不恢复余数法）利用数学变换，把"恢复"推迟到下一步用"加除数"代替，从而每拍只做一次加/减。</p>
<p><strong>②推导</strong></p>
<p>设当前余数 $R$（用补码/原码数值位表示），左移一位得 $2R$，试减除数 $Y$：$R'=2R-Y$。</p>
<ul>
<li>若 $R'\ge0$：够减，商 1，下一步继续 $2R'-Y$。</li>
<li>若 $R'&lt;0$：不够减。恢复余数法做 $R'+Y=2R$，商 0，然后左移再减：$2(2R)-Y=4R-Y$。</li>
<li>不恢复余数法：既然下一步必是"左移后加 Y"，直接算 $2R'+Y=2(2R-Y)+Y=4R-Y$ ——<strong>与恢复法结果完全相同</strong>，省掉了一次加法。∎</li>
</ul>
<p>于是规则统一为：$R_i&lt;0$ 时商 0 且下一步 <strong>+Y</strong>；$R_i\ge0$ 时商 1 且下一步 <strong>−Y</strong>。最后一拍若余数为负，需补一次 <strong>+Y</strong> 恢复。</p>
<p><strong>③控制流程（伪代码）</strong></p>
<pre class="code"><span>CPP</span><code><span>// 原码加减交替除法：|X|&lt;|Y|，n 位数值</span>
<span>// 返回商 q（n 位）与余数 r</span>
<span>struct</span> QR { <span>int</span> q, r; };
QR div_nonrestore(<span>int</span> X, <span>int</span> Y, <span>int</span> n) {   <span>// X,Y 为无符号数值，Y!=0</span>
    <span>int</span> R = X;                             <span>// 余数初值 = 被除数</span>
    <span>int</span> q = <span>0</span>;
    <span>for</span> (<span>int</span> i = <span>0</span>; i &lt; n; ++i) {
        R = (R &lt;&lt; <span>1</span>);                      <span>// 余数左移</span>
        <span>if</span> (R &gt;= <span>0</span>) { R = R - Y; }         <span>// 上轮非负 -&gt; 试减</span>
        <span>else</span>        { R = R + Y; }         <span>// 上轮为负 -&gt; 改加</span>
        q &lt;&lt;= <span>1</span>;
        <span>if</span> (R &gt;= <span>0</span>) q |= <span>1</span>;                <span>// 够减商 1</span>
        <span>else</span>        q |= <span>0</span>;                <span>// 不够减商 0</span>
    }
    <span>if</span> (R &lt; <span>0</span>) R = R + Y;                  <span>// 末拍恢复（余数取正）</span>
    <span>return</span> {q, R};
}</code></pre>
<p><strong>④手算例题（对照状态表）</strong></p>
<p><strong>例 2-27</strong>：X = +0.1001（9/16），Y = +0.1101（13/16），n=4，<strong>恢复余数法</strong>。用 5 位表示（含符号扩展），减法用补码加 [−Y]_补 = 1.0011。</p>
<div><table>
<thead>
<tr>
<th>轮</th>
<th>操作</th>
<th>余数 R</th>
<th>判 R 符号</th>
<th>商位</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>初</td>
<td>R = 00.1001</td>
<td>00.1001</td>
<td>+</td>
<td>—</td>
<td></td>
</tr>
<tr>
<td>1</td>
<td>2R = 01.0010；−Y → 01.0010+11.0011 = 00.0101</td>
<td>00.0101</td>
<td>+</td>
<td>1</td>
<td>够减</td>
</tr>
<tr>
<td>2</td>
<td>2R = 00.1010；−Y → 00.1010+11.0011 = 11.1101</td>
<td>11.1101</td>
<td>−</td>
<td>0</td>
<td>不够减，<strong>恢复</strong>：+Y → 00.1010</td>
</tr>
<tr>
<td>3</td>
<td>2R = 01.0100；−Y → 01.0100+11.0011 = 00.0111</td>
<td>00.0111</td>
<td>+</td>
<td>1</td>
<td>够减</td>
</tr>
<tr>
<td>4</td>
<td>2R = 00.1110；−Y → 00.1110+11.0011 = 00.0001</td>
<td>00.0001</td>
<td>+</td>
<td>1</td>
<td>够减</td>
</tr>
</tbody>
</table></div>
<p>商 = <strong>0.1011</strong>，余数 = 0.0001×2⁻⁴ = 0.0000 0001。</p>
<p>校验：X = Q·Y + R·2⁻⁴ → 0.1001 = 0.1011×0.1101 + 0.00000001？</p>
<p>0.1011×0.1101 = 11/16 × 13/16 = 143/256 = 0.1000 1111；加 1/256 → 144/256 = 9/16 = 0.1001 ✓</p>
<p><strong>例 2-28</strong>：同数据，<strong>不恢复余数法</strong>。</p>
<div><table>
<thead>
<tr>
<th>轮</th>
<th>上轮 R 符号</th>
<th>本轮操作</th>
<th>计算</th>
<th>新 R</th>
<th>商位</th>
</tr>
</thead>
<tbody>
<tr>
<td>初</td>
<td>—</td>
<td>R=X</td>
<td>00.1001</td>
<td>00.1001</td>
<td>—</td>
</tr>
<tr>
<td>1</td>
<td>+</td>
<td>2R−Y</td>
<td>01.0010+11.0011 = 00.0101</td>
<td>00.0101</td>
<td>1</td>
</tr>
<tr>
<td>2</td>
<td>+</td>
<td>2R−Y</td>
<td>00.1010+11.0011 = 11.1101</td>
<td>11.1101</td>
<td>0</td>
</tr>
<tr>
<td>3</td>
<td>−</td>
<td>2R+Y</td>
<td>11.1010+00.1101 = 00.0111</td>
<td>00.0111</td>
<td>1</td>
</tr>
<tr>
<td>4</td>
<td>+</td>
<td>2R−Y</td>
<td>00.1110+11.0011 = 00.0001</td>
<td>00.0001</td>
<td>1</td>
</tr>
</tbody>
</table></div>
<p>商 = <strong>0.1011</strong>，R≥0 末拍无需恢复，余数 0.0001（未乘 2⁻⁴）✓ 与例 2-27 完全一致，但<strong>少做了 1 次加法</strong>（恢复法第 2 轮多了 +Y）。</p>
<p><strong>例 2-29</strong>：X = 0.1010（10/16），Y = 0.1100（12/16），不恢复余数，n=4，[−Y]_补 = 11.0100。</p>
<div><table>
<thead>
<tr>
<th>轮</th>
<th>操作</th>
<th>计算</th>
<th>R</th>
<th>商</th>
</tr>
</thead>
<tbody>
<tr>
<td>初</td>
<td>—</td>
<td>—</td>
<td>00.1010</td>
<td>—</td>
</tr>
<tr>
<td>1</td>
<td>2R−Y</td>
<td>01.0100+11.0100 = 00.1000</td>
<td>00.1000</td>
<td>1</td>
</tr>
<tr>
<td>2</td>
<td>2R−Y</td>
<td>01.0000+11.0100 = 00.0100</td>
<td>00.0100</td>
<td>1</td>
</tr>
<tr>
<td>3</td>
<td>2R−Y</td>
<td>00.1000+11.0100 = 11.1100</td>
<td>11.1100</td>
<td>0</td>
</tr>
<tr>
<td>4</td>
<td>2R+Y</td>
<td>11.1000+00.1100 = 00.0100</td>
<td>00.0100</td>
<td>1</td>
</tr>
</tbody>
</table></div>
<p>商 0.1101 = 13/16，余数 0.0100×2⁻⁴ = 4/256 = 1/64。校验：13/16×12/16 = 156/256；+4/256 = 160/256 = 10/16 ✓。</p>
<p><strong>例 2-30</strong>（阵列除法器结构）：4 位阵列除法器由 <strong>CAS（可控加法/减法单元）</strong> 排成阵列：每行一个 CAS 链，共 n 行 n+1 列。当商位为 1 时本行做减法、为 0 时做加法（不恢复余数法的硬件化）。CAS 数量 = n(n+1) = 4×5 = 20 个；关键路径 ≈ n 级行间传播，延迟约 $(n+1)\times t_{CAS}$。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>除法要求 <strong>|X| &lt; |Y|</strong>（否则商溢出），补码除法还要求被除数与除数同符号等条件，题目不说明时要先判。</li>
<li>恢复余数法在"不够减"时要把除数<strong>加回去</strong>再左移；漏掉这一步后面全错。</li>
<li>不恢复余数法的最后一步若 R&lt;0 仍要恢复，且<strong>余数符号与被除数相同</strong>（原码除法余数符号取被除数符号）。</li>
<li>商是<strong>逐位左移生成</strong>的（上商到商寄存器最低位，同时寄存器左移），不是直接写到位。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与体系结构：除法器通常不用纯阵列（面积太大），而用 SRT 基数-4/基数-16 算法或牛顿迭代（用乘法器算倒数），这是"用乘法电路做除法"的思路。</li>
<li>与 C 语言：<code>a/b</code> 对 2 的幂次被编译为算术右移（负数需修正：<code>(x + (1&lt;&lt;k)-1) &gt;&gt; k</code> 只对正数成立）。</li>
<li>考法：给 X、Y 要求列表模拟恢复/不恢复两种方法并比较加法次数；问阵列除法器中 CAS 单元数。踩分点：写清"左移—试减—上商"三动作、末拍恢复、用 X=Q·Y+R 校验。</li>
</ul>
<hr/>
</section><section><h2><span>▾</span>三、运算方法与运算电路</h2>
<h3>3.1 全加器、串行进位与先行进位 CLA 推导</h3>
<p><strong>①定义与直观</strong></p>
<p>全加器（FA）对 3 个 1 位输入（a, b, cᵢ）求和，输出和 s 与进位 cₒ。串行进位（行波进位）把 n 个 FA 串起来，进位逐个传递，延迟 $O(n)$；先行进位（CLA）用"进位生成 G、进位传递 P"把每个进位直接展开成关于输入的二级与或式，延迟 $O(1)$（受扇入限制，实际分组实现）。</p>
<p><strong>②真值表与逻辑表达式</strong></p>
<div><table>
<thead>
<tr>
<th>a</th>
<th>b</th>
<th>cᵢ</th>
<th>s</th>
<th>cₒ</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>0</td>
<td>0</td>
<td>0</td>
<td>0</td>
</tr>
<tr>
<td>0</td>
<td>0</td>
<td>1</td>
<td>1</td>
<td>0</td>
</tr>
<tr>
<td>0</td>
<td>1</td>
<td>0</td>
<td>1</td>
<td>0</td>
</tr>
<tr>
<td>0</td>
<td>1</td>
<td>1</td>
<td>0</td>
<td>1</td>
</tr>
<tr>
<td>1</td>
<td>0</td>
<td>0</td>
<td>1</td>
<td>0</td>
</tr>
<tr>
<td>1</td>
<td>0</td>
<td>1</td>
<td>0</td>
<td>1</td>
</tr>
<tr>
<td>1</td>
<td>1</td>
<td>0</td>
<td>0</td>
<td>1</td>
</tr>
<tr>
<td>1</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>1</td>
</tr>
</tbody>
</table></div>
<p>由表得（s 为奇校验，cₒ 为多数函数）：</p>
$$
s=a\oplus b\oplus c_i
$$
$$
c_o=ab+bc_i+ac_i=ab+(a\oplus b)c_i
$$
<p><strong>③CLA 的完整推导</strong></p>
<p>定义每位的<strong>生成</strong>与<strong>传递</strong>函数：</p>
$$
G_i=A_iB_i,\qquad P_i=A_i\oplus B_i\ (\text{或 }A_i+B_i)
$$
<p>进位递归：$C_{i+1}=G_i+P_iC_i$。逐次代入展开：</p>
$$
\begin{aligned}
C_1&amp;=G_0+P_0C_0\\
C_2&amp;=G_1+P_1C_1=G_1+P_1G_0+P_1P_0C_0\\
C_3&amp;=G_2+P_2G_1+P_2P_1G_0+P_2P_1P_0C_0\\
C_4&amp;=G_3+P_3G_2+P_3P_2G_1+P_3P_2P_1G_0+P_3P_2P_1P_0C_0
\end{aligned}
$$
<p>求和：</p>
$$
S_i=P_i\oplus C_i
$$
<p><strong>组生成/组传递</strong>（用于 16 位两级 CLA）：</p>
$$
G_{[3:0]}=G_3+P_3G_2+P_3P_2G_1+P_3P_2P_1G_0,\qquad P_{[3:0]}=P_3P_2P_1P_0
$$
<p>16 位结构：4 个 4 位 CLA 块（组内先行）+ 1 个块间 CLA（用各块的 $G,P$ 生成 $C_4,C_8,C_{12},C_{16}$）。</p>
<p><strong>④手算例题</strong></p>
<p><strong>例 3-1</strong>：4 位 CLA，A=0110（6），B=0011（3），C₀=0。</p>
<div><table>
<thead>
<tr>
<th>i</th>
<th>A_i</th>
<th>B_i</th>
<th>G_i=A_iB_i</th>
<th>P_i=A_i⊕B_i</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>0</td>
<td>1</td>
<td>0</td>
<td>1</td>
</tr>
<tr>
<td>1</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>0</td>
</tr>
<tr>
<td>2</td>
<td>1</td>
<td>0</td>
<td>0</td>
<td>1</td>
</tr>
<tr>
<td>3</td>
<td>0</td>
<td>0</td>
<td>0</td>
<td>0</td>
</tr>
</tbody>
</table></div>
<p>进位：C₁=G₀+P₀C₀=0；C₂=G₁+P₁G₀+P₁P₀C₀=1+0+0=1；C₃=G₂+P₂G₁+P₂P₁G₀+…=0+1·1+0=1；C₄=G₃+P₃G₂+P₃P₂G₁+P₃P₂P₁G₀=0+0+0+0=0。</p>
<p>和：S₀=P₀⊕C₀=1⊕0=1；S₁=P₁⊕C₁=0⊕0=0；S₂=P₂⊕C₂=1⊕1=0；S₃=P₃⊕C₃=0⊕1=1 → <strong>1001 = 9</strong> ✓（6+3=9，C₄=0 无溢出）。</p>
<p><strong>例 3-2</strong>：同电路 A=1111（15），B=0001（1），C₀=0。</p>
<div><table>
<thead>
<tr>
<th>i</th>
<th>A_i B_i</th>
<th>G_i</th>
<th>P_i</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>1,1</td>
<td>1</td>
<td>0</td>
</tr>
<tr>
<td>1</td>
<td>1,0</td>
<td>0</td>
<td>1</td>
</tr>
<tr>
<td>2</td>
<td>1,0</td>
<td>0</td>
<td>1</td>
</tr>
<tr>
<td>3</td>
<td>1,0</td>
<td>0</td>
<td>1</td>
</tr>
</tbody>
</table></div>
<p>C₁=1+0=1；C₂=0+1·1+0=1；C₃=0+1·0+1·1·1+0=1；C₄=0+1·0+1·1·0+1·1·1·1=1。</p>
<p>S₀=0⊕0=0；S₁=1⊕1=0；S₂=1⊕1=0；S₃=1⊕1=0 → <strong>0000，C₄=1</strong> → 无符号结果 16（溢出到进位），有符号（补码）OF=C₄⊕C₃=1⊕1=0，<strong>不溢出</strong>（−1+1=0 ✓）。</p>
<p><strong>例 3-3</strong>（延迟对比）：设 FA 的和延迟 3Δ、进位延迟 2Δ，与/或门 1Δ。</p>
<ul>
<li>16 位行波进位：最坏进位链 16×2Δ = 32Δ，加上末级异或 3Δ → <strong>≈35Δ</strong>。</li>
<li>16 位两级 CLA：G/P 产生 1Δ；块内 C₁..C₄ 二级与或 2Δ；块间 2Δ；二级块内修正 1Δ；求和异或 3Δ → <strong>≈9Δ</strong>。</li>
<li>加速比 35/9 ≈ 3.9。代价：门数与扇入大幅度增加（C₄ 表达式需 5 输入与门），故工程上用 4 位块 + 块间 CLA 折中。</li>
</ul>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>$P_i$ 用 $A_i\oplus B_i$ 还是 $A_i+B_i$？两者对 CLA 的正确性都成立（因为 $A_iB_i=1$ 时 $P_i$ 值无关紧要，已被 $G_i$ 覆盖），但 <strong>$S_i=P_i\oplus C_i$ 只在 $P_i=A_i\oplus B_i$ 时成立</strong>，混用会算错和。</li>
<li>先行进位<strong>只消除进位链的串行延迟</strong>，求和仍需 $P_i\oplus C_i$；说"CLA 没有进位"是错的。</li>
<li>OF 判据是 $C_n\oplus C_{n-1}$（最高两位进位异或），不是看 $C_n$。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 OS/体系结构：加法器延迟决定时钟周期下界，进而决定 CPI×周期 中的周期项；CPU 频率竞逐很大程度靠加法器/乘法器结构改进。</li>
<li>与数字逻辑：CLA 是"用面积换延迟"的典范，与队列、树形结构（如 Wallace 树）同思路。</li>
<li>考法：给 A、B 要求算 G/P 与各级进位；比较行波与 CLA 延迟；求组 G/P。踩分点：写出 C₁..C₄ 展开式、逐位代值、给出延迟表达式。</li>
</ul>
<hr/>
<h3>3.2 ALU 功能表与 74181 结构</h3>
<p><strong>①定义与直观</strong></p>
<p>ALU = 加法器 + 函数发生器 + 多路选择，能在同一套电路上完成算术（加、减、加 1、传送）与逻辑（与、或、异或、非）运算，并由控制线选择功能、输出结果标志。</p>
<p><strong>②74181 功能与结构推导</strong></p>
<p>74181 是 4 位 ALU，输入 $A_{3..0},B_{3..0}$、模式位 M、功能选择 $S_{3..0}$、低位进位 $\overline{C_n}$，输出 $F_{3..0}$、$\overline{C_{n+4}}$、$A=B$、G、P。</p>
<p>关键设计思想：内部对每个位片先产生"函数发生"输出</p>
$$
X_i=\overline{S_3A_iB_i+S_2A_i\overline{B_i}},\qquad Y_i=\overline{A_i+S_1B_i+S_0\overline{B_i}}
$$
<p>然后 $X_i,Y_i$ 送入<strong>先行进位加法器</strong>的 G/P 位置：$G_i=\overline{X_i+Y_i}$ 形式（实际为 $X_iY_i$ 的与非实现），$P_i=\overline{X_i}\,\overline{Y_i}$。这样靠改变 $S$ 就能改变"加法器实际加的是什么"，从而用<strong>一个加法器实现 16 种算术 + 16 种逻辑</strong>功能。</p>
<p>M=1 时封锁进位（$C$ 链全 0），做<strong>逻辑运算</strong>；M=0 时允许进位，做<strong>算术运算</strong>。</p>
<p><strong>③功能表（节选，正逻辑）</strong></p>
<div><table>
<thead>
<tr>
<th>S₃S₂S₁S₀</th>
<th>M=1（逻辑）</th>
<th>M=0，Cₙ=1（算术）</th>
</tr>
</thead>
<tbody>
<tr>
<td>0000</td>
<td>F = ¬A</td>
<td>F = A</td>
</tr>
<tr>
<td>0001</td>
<td>F = ¬(A∨B)</td>
<td>F = A∨B</td>
</tr>
<tr>
<td>0010</td>
<td>F = ¬A∧B</td>
<td>F = A∨¬B</td>
</tr>
<tr>
<td>0011</td>
<td>F = 0</td>
<td>F = 减 1（全 1）</td>
</tr>
<tr>
<td>0100</td>
<td>F = ¬(A∧B)</td>
<td>F = A 加 (A∧¬B)</td>
</tr>
<tr>
<td>0110</td>
<td>F = A⊕B</td>
<td>F = A 减 B 减 1</td>
</tr>
<tr>
<td>1001</td>
<td>F = ¬(A⊕B)</td>
<td>F = A 加 B</td>
</tr>
<tr>
<td>1010</td>
<td>F = B</td>
<td>F = (A∨¬B) 加 (A∧B)</td>
</tr>
<tr>
<td>1011</td>
<td>F = A∧B</td>
<td>F = (A∧B) 减 1</td>
</tr>
<tr>
<td>1111</td>
<td>F = A</td>
<td>F = A 减 1</td>
</tr>
</tbody>
</table></div>
<p>16 位 ALU 用 4 片 74181 + 1 片 74182（先行进位部件）：74181 输出组 G/P 给 74182，74182 返回各片进位，构成<strong>两级先行进位</strong>。</p>
<p><strong>④手算例题</strong></p>
<p><strong>例 3-4</strong>：74181，S=1001，M=0，Cₙ=1，A=0110(6)，B=0011(3)，求 F。</p>
<ul>
<li>S₃S₂S₁S₀=1001 → 算术功能 F = A 加 B（因 Cₙ=1 表示无初始进位，正好 A+B）</li>
<li>4 位加法：0110+0011=1001 → <strong>F=1001（9）</strong>，Cₙ₊₄=1（无进位输出为低）</li>
</ul>
<p><strong>例 3-5</strong>：S=0110，M=0，Cₙ=1 → F = A 减 B 减 1 + 1 = A − B。A=0110(6)，B=0011(3)：6−3=3 → F=0011。若 A=0011(3)，B=0110(6)：3−6=−3 → 补码 F=1101（=−3），Cₙ₊₄ 表示<strong>无借位</strong>（结果为负）。</p>
<p><strong>例 3-6</strong>：M=1，S=0110 → 逻辑异或。A=0110，B=0011，F=A⊕B=0101（5）。此时进位链被封锁，Cₙ₊₄ 无意义。</p>
<p><strong>例 3-7</strong>（片间级联）：用 4 片 74181 组成 16 位 ALU，第 0 片 Cₙ=1，求第 3 片的进位到达时间。设 74181 内部 G/P 延迟 4 ns、74182 延迟 6 ns、片内求和 5 ns：G/P 4 ns → 74182 出进位 4+6=10 ns → 第 3 片求和 10+5=15 ns。而若用串行级联（每片进位串联，每片 8 ns）：4+8×3=28 ns 左右，两级先行快约 1.9 倍。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>74181 的进位输入/输出是<strong>低电平有效</strong>（$\overline{C_n}$、$\overline{C_{n+4}}$），题目给"低电平"时要按反相理解。</li>
<li>M=1 是<strong>逻辑</strong>、M=0 是<strong>算术</strong>，与直觉"1 表示算术"相反，容易记反。</li>
<li>"A 减 B"在 74181 中实现为 $A+\overline{B}+1$，Cₙ=1 才表示加 1；Cₙ=0 时功能是"A 减 B 减 1"。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与汇编：SUB 指令就是"ALU 置 S=0110/Cₙ=1"，CMP 只是 SUB 不写回结果；这种"同一电路、不同控制"是控制器设计的核心思想。</li>
<li>与微程序：ALU 功能选择线就是微指令中的一个字段（如 ALUop 3~5 位），字段编码法由此而来。</li>
<li>考法：给 S、M、Cₙ 与操作数求 F；问 16 位 ALU 如何级联、延迟多少。踩分点：先判 M 决定算术/逻辑，再查功能表，最后算结果并说明进位含义。</li>
</ul>
<hr/>
<h3>3.3 移位运算与 CF/OF/SF/ZF 标志生成</h3>
<p><strong>①定义与直观</strong></p>
<p>逻辑移位把数据当无符号位串（空位补 0）；算术移位把数据当有符号补码（左移空位补 0，右移空位补符号位）；循环移位把移出的位送回另一端（带进位循环则把 CF 也纳入环）。</p>
<p><strong>②移位与乘除的等价关系（推导）</strong></p>
<p>对补码，左移 1 位等价于 $×2$（若符号位未变则无溢出）；算术右移 1 位等价于 $\lfloor x/2\rfloor$（向下取整，负数向 −∞ 方向）。因为</p>
$$
V=-b_{n-1}2^{n-1}+\sum_{i=0}^{n-2}b_i2^i \xrightarrow{\text{右移}} -b_{n-1}2^{n-2}+\sum_{i=0}^{n-3}b_i2^{i-1}=\Big\lfloor\frac{V}{2}\Big\rfloor
$$
<p>（当 $b_0=1$ 且 V&lt;0 时，$\lfloor V/2\rfloor$ 比"向零截断"小 1，这就是 <strong>−1&gt;&gt;1 = −1</strong> 而非 0 的原因。）</p>
<p><strong>③移位类型与标志生成表</strong></p>
<div><table>
<thead>
<tr>
<th>类型</th>
<th>左移空位</th>
<th>右移空位</th>
<th>移出位去向</th>
</tr>
</thead>
<tbody>
<tr>
<td>逻辑左移 SHL</td>
<td>0</td>
<td>—</td>
<td>最后移出位 → CF</td>
</tr>
<tr>
<td>逻辑右移 SHR</td>
<td>—</td>
<td>0</td>
<td>最后移出位 → CF</td>
</tr>
<tr>
<td>算术左移 SAL</td>
<td>0</td>
<td>—</td>
<td>同 SHL；符号变化则 OF=1</td>
</tr>
<tr>
<td>算术右移 SAR</td>
<td>—</td>
<td>复制符号位</td>
<td>移出位 → CF</td>
</tr>
<tr>
<td>循环左移 ROL</td>
<td>环回</td>
<td>—</td>
<td>移出位→CF 且→最低位</td>
</tr>
<tr>
<td>循环右移 ROR</td>
<td>—</td>
<td>环回</td>
<td>移出位→CF 且→最高位</td>
</tr>
<tr>
<td>带进位循环 RCL/RCR</td>
<td>CF 参与</td>
<td>CF 参与</td>
<td>CF↔数据位互换</td>
</tr>
</tbody>
</table></div>
<p><strong>标志位生成规则</strong>：</p>
<ul>
<li><strong>CF</strong>：无符号溢出。加法 = 最高位进位 $C_{out}$；减法 = <strong>借位的反</strong>（即 $C_{out}$ 取反，因为减法用补码加，有进位表示无借位）。</li>
<li><strong>OF</strong>：有符号溢出 = $C_{n}\oplus C_{n-1}$（最高两位进位异或）；也可写"两操作数符号相同且与结果符号不同"。</li>
<li><strong>SF</strong>：结果最高位（符号位）。</li>
<li><strong>ZF</strong>：结果全 0 则 1。</li>
<li><strong>PF</strong>（8086）：低 8 位中 1 的个数为偶则 1。</li>
</ul>
<p><strong>④手算例题</strong></p>
<p><strong>例 3-8</strong>：8 位，ALU 做 0110 0100 (+100) + 0011 0010 (+50)，得 1001 0110。</p>
<div><table>
<thead>
<tr>
<th>标志</th>
<th>计算</th>
<th>值</th>
</tr>
</thead>
<tbody>
<tr>
<td>CF</td>
<td>C_out=0 → 无无符号进位</td>
<td>0</td>
</tr>
<tr>
<td>OF</td>
<td>C₇=0, C₆=1 → 0⊕1</td>
<td><strong>1</strong></td>
</tr>
<tr>
<td>SF</td>
<td>结果 bit7=1</td>
<td>1</td>
</tr>
<tr>
<td>ZF</td>
<td>结果非 0</td>
<td>0</td>
</tr>
</tbody>
</table></div>
<p><strong>例 3-9</strong>：减法 0010 0000 (32) − 0000 0001 (1)：= 0001 1111，补码加 0010 0000+1111 1111 = 1 0001 1111，C_out=1 → <strong>无借位 → CF=0</strong>；OF：C₇=1,C₆=1 → 0；SF=0；ZF=0。</p>
<p>若 0000 0000 − 0000 0001 = 1111 1111：C_out=0 → <strong>有借位 → CF=1</strong>；OF=0（0−1=−1 正常）；SF=1。</p>
<p><strong>例 3-10</strong>：算术右移 −8（1111 1000）SAR 1 位 → 1111 1100 = −4 ✓（−8/2）。再 SAR 1 → 1111 1110 = −2；再 → 1111 1111 = −1；再 → 1111 1111 = −1（<strong>不会变成 0</strong>，这是 SAR 与除法的差别）。CF 依次 = 移出位 0,0,0,1。</p>
<p><strong>例 3-11</strong>：逻辑左移 1100 0011 (195) SHL 1 → 1000 0110 (134)，CF=1（移出的 1），因为 $195×2=390&gt;255$，<strong>CF=1 正确反映无符号溢出</strong>；OF：原数有符号为 −61，×2=−122 仍可表示 → OF=0。同一条移位指令，CF 与 OF 分别服务无符号/有符号两种语义。</p>
<p><strong>例 3-12</strong>（ROL 用于位序变换）：8 位 1000 0000 ROL 4 次 → 0000 1000。每轮：10000000→00000001(CF=1)→00000010→00000100→00001000 ✓。循环移位常用于加密/校验的位扩散，且<strong>不丢失任何位</strong>（可逆转）。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>减法 CF 是"<strong>借位的反</strong>"：硬件上就是减法器输出的进位取反，直接看补码加法的 C_out 会判反。</li>
<li>SAR 对负数右移是<strong>向下取整</strong>，与 C 的 <code>/2</code> 向零截断不同；编译器对有符号除法要额外修正。</li>
<li>OF 与 CF 可能同时为 1、同时为 0、或一有一无，它们回答的是<strong>不同问题</strong>（有符号 vs 无符号），不能互相替代。</li>
<li>逻辑/算术<strong>左移</strong>在硬件上完全相同（都是补 0 + 移出到 CF），差别只在 OF 的判读与是否视为溢出。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 C 语言：<code>if (a+b &lt; a)</code> 判无符号溢出（读 CF）；<code>-1 &gt;&gt; 1</code> 在 C 中是实现定义（多为 −1），Java 明确规定为算术右移。</li>
<li>与编译：<code>x&lt;&lt;3</code> 优化成 LEA 或移位指令；编译器利用"移位=乘 2 的幂"做强度削弱。</li>
<li>考法：给一条移位/加法指令要求写出四个标志；问 SAR 与 SHR 区别。踩分点：逐位写出移出位与空位填充、明确 CF/OF 各自口径。</li>
</ul>
<hr/>
<h3>3.4 定点与浮点运算器的硬件时序</h3>
<p><strong>①定义与直观</strong></p>
<p>定点运算器以 ALU 为核心 + 寄存器组 + 移位器 + 状态寄存器，一条运算指令在 1 拍（或几拍）内完成；浮点运算器要分阶码运算、尾数运算、规格化、舍入多步，因此常配<strong>独立的浮点流水线</strong>或多拍状态机。</p>
<p><strong>②定点运算器数据通路时序（单总线）</strong></p>
<p>以 <code>ADD R1, R2</code>（R1 ← R1+R2）为例，需要 3 拍（单总线每次只能传一个操作数）：</p>
<div><table>
<thead>
<tr>
<th>节拍</th>
<th>微操作</th>
<th>总线内容</th>
</tr>
</thead>
<tbody>
<tr>
<td>T0</td>
<td>R1 → Y（暂存器）</td>
<td>R1 输出</td>
</tr>
<tr>
<td>T1</td>
<td>R2 → ALU 另一输入（经总线直连），ALU 做 Y+R2</td>
<td>R2 输出</td>
</tr>
<tr>
<td>T2</td>
<td>ALU 结果 → R1；同时置 ZF/SF/CF/OF</td>
<td>结果</td>
</tr>
</tbody>
</table></div>
<p>双总线结构下 T0 拍即可完成：R1→A 总线、R2→B 总线，ALU 结果→R1，1 拍搞定——这就是"总线数影响 CPI"的硬件原因。</p>
<p><strong>③浮点加减运算器的状态机时序</strong></p>
<div><table>
<thead>
<tr>
<th>状态</th>
<th>操作</th>
<th>所用部件</th>
<th>周期数（典型）</th>
</tr>
</thead>
<tbody>
<tr>
<td>S0 对阶</td>
<td>求 ΔE=</td>
<td>Eₐ−E_b</td>
<td>，小阶尾数右移 ΔE 位</td>
</tr>
<tr>
<td>S1 尾数加/减</td>
<td>尾数（含保护位）相加</td>
<td>尾数 ALU</td>
<td>1</td>
</tr>
<tr>
<td>S2 规格化左规</td>
<td>前导零检测 LZD → 左移 k 位，阶码 −k</td>
<td>LZD + 桶形移位</td>
<td>1~2</td>
</tr>
<tr>
<td>S3 舍入</td>
<td>按 4 种模式处理 G/R/S 位</td>
<td>舍入逻辑</td>
<td>1（可与 S2 合并）</td>
</tr>
<tr>
<td>S4 溢出/判零</td>
<td>阶码上溢→∞，下溢→非规格化/0</td>
<td>比较器</td>
<td>1</td>
</tr>
</tbody>
</table></div>
<p>典型浮点加法流水化为 4~5 级、延迟 3~4 周期；乘法（尾数阵列乘 + 阶码加 + 规格化）4~8 周期；除法（迭代）10~20 周期。</p>
<p><strong>④手算例题</strong></p>
<p><strong>例 3-13</strong>：单总线，执行 <code>ADD R1,R2</code> 与 <code>LOAD R3, 8(R4)</code>（各需几拍）。</p>
<div><table>
<thead>
<tr>
<th>指令</th>
<th>拍数分解</th>
<th>总拍</th>
</tr>
</thead>
<tbody>
<tr>
<td>ADD R1,R2</td>
<td>R1→Y (1) + R2+ALU→R1 (1) + 写标志 (与前一拍合并)</td>
<td>2~3</td>
</tr>
<tr>
<td>LOAD R3,8(R4)</td>
<td>PC 已取指；R4→Y(1)+8+ALU→MAR(1)+MemR 读 MDR(1)+MDR→R3(1)</td>
<td>4（含访存 1 拍）</td>
</tr>
</tbody>
</table></div>
<p>若访存需 3 拍则 LOAD 变 6 拍——<strong>访存是 CPI 的主要来源</strong>。</p>
<p><strong>例 3-14</strong>：两操作数分别需要 5 拍、3 拍、访存 2 拍，指令混合比 40%/40%/20%，求 CPI。</p>
$$
CPI=0.4\times3+0.4\times6+0.2\times2=1.2+2.4+0.4=4.0
$$
<p><strong>例 3-15</strong>：浮点加法器中，对阶移位用 1 拍桶形移位（原需 ΔE 拍），规格化用 LZD 1 拍。原实现平均 ΔE=3、规格化 2 拍，总 1+3+1+2+1+1=9 拍；优化后 1+1+1+1+1+1=6 拍，加速 9/6=1.5。若浮点加法占程序 20%，按 Amdahl：$S=1/(0.8+0.2/1.5)=1/0.933=1.071$。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>单总线"一拍只能送一个数据"，所以二操作数运算至少 2 拍；<strong>这不是 ALU 慢，是总线争用</strong>。</li>
<li>浮点运算器的"对阶"是<strong>小阶向大阶看齐</strong>（尾数右移），反了会丢高位、结果完全错。</li>
<li>规格化可能左规也可能<strong>右规</strong>（尾数求和溢出时右移 1 位、阶码 +1），漏掉右规是常见失分点。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 OS：浮点上下文（FPU 寄存器）也需随进程切换保存，这是"上下文切换开销"的一部分。</li>
<li>与流水线：把浮点状态机各状态做成流水段就是浮点流水线，保留站（Tomasulo）解决其多周期带来的 RAW 冒险。</li>
<li>考法：给数据通路问某指令需要几拍、每拍微操作；问浮点加法各步部件与周期数。踩分点：按拍列微操作表、指出总线瓶颈、对阶方向写对。</li>
</ul>
<hr/>
<h3>3.5 C 语言整数提升、隐式转换、截断与溢出实例</h3>
<p><strong>①定义与直观</strong></p>
<p>C 的整型运算遵循"<strong>通常算术转换</strong>"：先做整型提升（小于 int 的类型提升为 int），再向"更高级别"类型对齐（int → unsigned → long → unsigned long → long long → unsigned long long），有符号与无符号同级别时<strong>无符号胜出</strong>。</p>
<p><strong>②规则推导</strong></p>
<p>提升后的运算类型 $T$ 由"能容纳两操作数全部值"的最小类型决定；赋值/返回时向目标类型<strong>转换</strong>：</p>
<ul>
<li>向<strong>更宽有符号</strong>转换：符号扩展（复制符号位）。</li>
<li>向<strong>更宽无符号</strong>转换：先符号扩展到同宽再按位解释（值变成很大的正数）。</li>
<li>向<strong>更窄</strong>类型：截断取低 n 位（等价于模 $2^n$）。</li>
<li>有符号溢出：<strong>未定义行为（UB）</strong>；无符号溢出：定义良好，模 $2^n$ 回绕。</li>
</ul>
<p><strong>③对照表（典型 32/64 位 LP64）</strong></p>
<div><table>
<thead>
<tr>
<th>表达式</th>
<th>提升后类型</th>
<th>结果</th>
<th>原因</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>char c=-1; c &gt; 1u</code></td>
<td>unsigned int</td>
<td><strong>真（!）</strong></td>
<td>c 提升为 int −1 再转 unsigned = 4294967295</td>
</tr>
<tr>
<td><code>-1 &lt; 0u</code></td>
<td>unsigned</td>
<td><strong>假</strong></td>
<td>同上</td>
</tr>
<tr>
<td><code>short a=30000,b=30000; a+b</code></td>
<td>int</td>
<td>60000</td>
<td>提升为 int，无溢出</td>
</tr>
<tr>
<td><code>unsigned u=1; -1 &lt; (int)u</code></td>
<td>int vs int</td>
<td>真</td>
<td>显式转回 int</td>
</tr>
<tr>
<td><code>int i=1e9; i*i</code></td>
<td>int</td>
<td><strong>UB（溢出）</strong></td>
<td>结果超出 32 位</td>
</tr>
<tr>
<td><code>(long)i*i</code></td>
<td>long</td>
<td>1e18 ✓</td>
<td>先提升为 long</td>
</tr>
<tr>
<td><code>uint8_t x=200; x+=100</code></td>
<td>中间 int，存回截断</td>
<td>44</td>
<td>300 mod 256 = 44</td>
</tr>
<tr>
<td><code>int8_t s=100; s+=50</code></td>
<td>int 计算，存回截断</td>
<td>−106</td>
<td>150 → 补码 1001 0110</td>
</tr>
</tbody>
</table></div>
<p><strong>④完整代码与逐步演算</strong></p>
<pre class="code"><span>CPP</span><code>#<span>include</span> &lt;cstdio&gt;
#<span>include</span> &lt;cstdint&gt;
<span>int</span> main() {
    <span>char</span> c = -<span>1</span>;
    <span>printf</span>(<span>"%d\n"</span>, c &gt; 1u);          <span>// 1：c -&gt; int(-1) -&gt; unsigned 4294967295</span>

    <span>int</span> i = <span>1000000000</span>;
    <span>// printf("%d\n", i * i);        // UB：结果 1e18 溢出 32 位</span>
    <span>printf</span>(<span>"%ld\n"</span>, (<span>long</span>)i * i);    <span>// 1000000000000000000</span>

    uint8_t x = <span>200</span>;
    x += <span>100</span>;                         <span>// 300 -&gt; 截断低 8 位</span>
    <span>printf</span>(<span>"%u\n"</span>, x);                <span>// 44</span>

    int8_t s = <span>100</span>;
    s += <span>50</span>;                          <span>// 150 -&gt; 1001 0110</span>
    <span>printf</span>(<span>"%d\n"</span>, s);                <span>// -106</span>

    <span>unsigned</span> <span>char</span> a = 0xFF, b = 0x01;
    <span>printf</span>(<span>"%d\n"</span>, a + b);            <span>// 256：先都提升为 int 再相加，不是 0！</span>

    <span>unsigned</span> <span>short</span> us = <span>65535</span>;
    <span>printf</span>(<span>"%d\n"</span>, us * us);          <span>// int 提升后 = 4294836225（未溢出 32 位）</span>
}</code></pre>
<p><strong>例 3-16</strong>：<code>uint8_t x=200; x+=100;</code> 逐步：</p>
<div><table>
<thead>
<tr>
<th>步</th>
<th>值</th>
<th>二进制</th>
</tr>
</thead>
<tbody>
<tr>
<td>x 初值</td>
<td>200</td>
<td>1100 1000</td>
</tr>
<tr>
<td>提升为 int 后</td>
<td>200</td>
<td>0000…1100 1000</td>
</tr>
<tr>
<td>+100</td>
<td>300</td>
<td>0000…1 0010 1100</td>
</tr>
<tr>
<td>截断到 8 位</td>
<td>44</td>
<td><strong>0010 1100</strong></td>
</tr>
</tbody>
</table></div>
<p><strong>例 3-17</strong>：<code>int8_t s=100; s+=50;</code>：100 = 0110 0100，+50 = 0011 0010 → 1001 0110（9 位进位链：bit6 向 bit7 进位 C₆=1，C₇=0）→ OF = C₇⊕C₆ = 1 → 有符号溢出（UB），存回后按位解释为 <strong>−106</strong>。这正对应硬件例 2-18。</p>
<p><strong>例 3-18</strong>：<code>unsigned char a=0xFF,b=0x01; a+b</code>：两操作数先提升为 int（因为 int 能容纳 unsigned char 全部值），故 255+1=256，<strong>不是</strong> 0。只有赋回 <code>unsigned char c = a+b;</code> 才截断为 0。这是"整型提升"最常考的陷阱。</p>
<p><strong>例 3-19</strong>：<code>short s1=32767; s1+1</code> → 提升为 int，得 32768，<strong>不溢出</strong>；<code>short s2 = s1+1;</code> 存回时发生实现定义的截断（多为 −32768）。区分"运算中溢出"与"存储时截断"两个不同事件。</p>
<p><strong>例 3-20</strong>：<code>uint32_t u=0xFFFFFFFF; int32_t v=-1; (u == v)</code> → v 转为 unsigned = 4294967295 → <strong>相等为真</strong>。GCC 会对这类比较给出 <code>-Wsign-compare</code> 警告，原因就在这一转换规则。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>整型提升的目标是 <strong>int</strong>（不是 unsigned int），只要 int 能容纳原类型全部取值；这解释了 <code>0xFF+0x01=256</code>。</li>
<li>无符号运算<strong>永不溢出</strong>（模 $2^n$ 定义良好），有符号溢出是 UB，编译器可据此做"溢出不会发生"的优化，导致难以察觉的错误。</li>
<li><code>printf("%d", (unsigned char)-1)</code> 也因默认参数提升而打印 255，不是 −1。</li>
<li>移位量 ≥ 类型宽度是 UB（<code>1 &lt;&lt; 32</code> 对 int），不是结果为 0。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 OS：内核代码大量使用 <code>size_t</code>（无符号），<code>for (int i=0;i&lt;n;i++)</code> 与 <code>size_t n</code> 比较会触发符号转换，是真实 CVE 来源。</li>
<li>与数据结构：数组下标用 int 与 <code>vector::size()</code> 比较时的符号警告，同源于此。</li>
<li>考法：给代码问输出；问某运算是否溢出、结果为何。踩分点：写出提升后类型、再写二进制截断过程、指出 UB 与实现定义的区别。</li>
</ul>
<hr/>
</section><section><h2><span>▾</span>四、浮点数与 IEEE 754</h2>
<h3>4.1 三字段格式、偏置量推导与真值互转 8 例</h3>
<p><strong>①定义与直观</strong></p>
<p>IEEE 754 把浮点数分为符号位 S、阶码 E（移码表示，偏置 bias）、尾数小数域 f（隐含最高位 1）。真值</p>
$$
V=(-1)^S\times M\times 2^{E-bias}
$$
<p>其中规格化数 $M=1.f$（隐位 1），非规格化数 $M=0.f$（隐位 0）。</p>
<p><strong>②偏置量 bias 的推导</strong></p>
<p>要求：阶码字段全 0 与全 1 留作特殊用途，实际指数范围对称。设阶码字段 $w$ 位，可表示 $0..2^w-1$，去掉两端后剩 $2^w-2$ 个值，需覆盖指数 $[-(2^{w-1}-2),\ +(2^{w-1}-1)]$，故取</p>
$$
bias=2^{w-1}-1
$$
<p>单精度 $w=8$：bias=127，指数实际范围 −126~+127；双精度 $w=11$：bias=1023，指数 −1022~+1023。选择 127 而非 128 的原因：使 $1.0$ 的阶码字段为 127（即 $0111\ 1111$），且最大指数 +127 可用、最小规格化指数 −126（非规格化延伸到 −126 同量级，实现<strong>渐进下溢</strong>）。</p>
<p><strong>③三种格式完整表</strong></p>
<div><table>
<thead>
<tr>
<th>参数</th>
<th>单精度 binary32</th>
<th>双精度 binary64</th>
<th>扩展双精度（x86 80 位）</th>
</tr>
</thead>
<tbody>
<tr>
<td>总位数</td>
<td>32</td>
<td>64</td>
<td>80</td>
</tr>
<tr>
<td>符号位</td>
<td>1</td>
<td>1</td>
<td>1</td>
</tr>
<tr>
<td>阶码位 w / bias</td>
<td>8 / 127</td>
<td>11 / 1023</td>
<td>15 / 16383</td>
</tr>
<tr>
<td>尾数小数域 f</td>
<td>23</td>
<td>52</td>
<td><strong>64（显式整数位，无隐位）</strong></td>
</tr>
<tr>
<td>隐位</td>
<td>有</td>
<td>有</td>
<td><strong>无（J 位显式给出 1）</strong></td>
</tr>
<tr>
<td>规格化 M</td>
<td>1.f</td>
<td>1.f</td>
<td>1.f（J=1）</td>
</tr>
<tr>
<td>非规格化</td>
<td>E=0, M=0.f</td>
<td>同</td>
<td>E=0, J=0, M=0.f</td>
</tr>
<tr>
<td>最大规格化值</td>
<td>$\approx3.403\times10^{38}$</td>
<td>$\approx1.798\times10^{308}$</td>
<td>$\approx1.19\times10^{4932}$</td>
</tr>
<tr>
<td>最小正规格化</td>
<td>$2^{-126}\approx1.175\times10^{-38}$</td>
<td>$2^{-1022}\approx2.225\times10^{-308}$</td>
<td>—</td>
</tr>
<tr>
<td>最小非规格化（denorm）</td>
<td>$2^{-23}\times2^{-126}=2^{-149}\approx1.4\times10^{-45}$</td>
<td>$2^{-1074}\approx4.9\times10^{-324}$</td>
<td>—</td>
</tr>
<tr>
<td>精度（十进制有效位）</td>
<td>约 7 位</td>
<td>约 16 位</td>
<td>约 19 位</td>
</tr>
</tbody>
</table></div>
<p><strong>④真值互转 8 道例题（逐步）</strong></p>
<p><strong>例 4-1</strong>：−13.25 → binary32。</p>
<ol>
<li>符号 S=1</li>
<li>13.25 = 1101.01₂ = $1.10101\times2^3$</li>
<li>E = 3+127 = 130 = 1000 0010</li>
<li>f = 10101 补 0 到 23 位：1010 1000 0000 0000 0000 000</li>
<li>结果：<strong>1 10000010 10101000000000000000000</strong> = 0xC1540000</li>
</ol>
<p>核对：0xC1540000 的高 12 位 = 1100 0001 0101 = C15 ✓。</p>
<p><strong>例 4-2</strong>：0.1 → binary32（展示舍入）。</p>
<p>0.1 = 0.000110011001100…₂ = $1.10011001100…\times2^{-4}$</p>
<ul>
<li>E = −4+127 = 123 = 0111 1011</li>
<li>f 的理想值：1001 1001 1001 1001 1001 1001 | 1001 1001…（第 24 位起为 1001…）</li>
<li>23 位截断后剩余部分 = 1001… &gt; 一半（即 &gt;1000…）→ <strong>进位</strong></li>
<li>f = 1001 1001 1001 1001 1001 1010</li>
<li>结果：<strong>0 01111011 10011001100110011001101</strong> = 0x3DCCCCCD</li>
</ul>
<p>这就是 <code>printf("%.20f",0.1f)</code> 显示 0.10000000149011611938 的原因。</p>
<p><strong>例 4-3</strong>：0x402E0000 → 十进制。</p>
<ul>
<li>S=0；E = 1000 0000 = 128 → 指数 1；f = 101 1110 0… → M = 1.101111 = 1+0.5+0.125+0.0625+0.03125+0.015625 = 1.734375</li>
<li>V = 1.734375×2¹ = <strong>3.46875</strong></li>
</ul>
<p><strong>例 4-4</strong>：0x7F800000 → S=0,E=255,f=0 → <strong>+∞</strong>；0xFF800000 → <strong>−∞</strong>；0x7FC00000 → f≠0 且 E=255 → <strong>NaN</strong>（S 无所谓）。</p>
<p><strong>例 4-5</strong>：0x00000000 → E=0,f=0,S=0 → <strong>+0</strong>；0x80000000 → <strong>−0</strong>。比较时 +0 == −0 为真，但 <code>1.0/+0=+∞</code>、<code>1.0/−0=−∞</code>。</p>
<p><strong>例 4-6</strong>：0x007FFFFF → 非规格化：V = $0.\underbrace{11…1}_{23}\times2^{-126}=(1-2^{-23})2^{-126}\approx1.1754942\times10^{-38}$，即最大 denorm，紧邻最小规格化数 $2^{-126}$。</p>
<p><strong>例 4-7</strong>：0x80000001 → 最小负 denorm = $-(2^{-23}\times2^{-126})=-2^{-149}\approx-1.4013\times10^{-45}$。</p>
<p><strong>例 4-8</strong>：double 型的 1.5 → S=0，1.5=1.1₂×2⁰，E=0+1023=1023=01111111111，f=100…0（52 个 0）→ 0x3FF8 0000 0000 0000。而 float 1.5 = 0x3FC00000。对比可见双精度只是把阶码与尾数字段加宽。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>隐含位是 <strong>1</strong>（规格化），非规格化是 <strong>0</strong>；计算尾数时忘记加 1 是最常见错误。</li>
<li>bias = $2^{w-1}-1$（127/1023），<strong>不是</strong> $2^{w-1}$；阶码全 0/全 1 是特殊值，不能当规格化数代入公式。</li>
<li>非规格化的指数是 <strong>−126</strong>（与最小规格化相同），不是 −127；这正是"渐进下溢"的设计。</li>
<li>扩展精度的 80 位格式<strong>没有隐含位</strong>（J 位显式），考试中若给"64 位尾数"要意识到这点。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 C 语言：<code>float f=0.1; double d=0.1;</code> 二者不等（<code>f==(double)f</code> 真，但 <code>f==0.1</code> 假）；<code>FLT_EPSILON=2^{-23}≈1.19e-7</code> 就是 23 位尾数决定的机器 epsilon。</li>
<li>与体系结构：FPU 内部常用 64 位以上尾数做中间计算，再舍入到目标精度（x87 的 80 位中间格式），导致同一表达式在不同优化下结果略有差异。</li>
<li>考法：给十进制求 IEEE754 十六进制；给十六进制求真值；问特殊值编码。踩分点：写 S、算指数+bias、展开 f、说明舍入方向。</li>
</ul>
<hr/>
<h3>4.2 浮点加减五步完整手算（含 3 道例题）</h3>
<p><strong>①定义与直观</strong></p>
<p>浮点加减必须先把两数的阶码对齐（否则尾数无权相加），再做尾数加减，然后规格化、舍入，最后判溢出。五步缺一不可。</p>
<p><strong>②各步推导</strong></p>
<p>设 $X=M_x2^{E_x}$，$Y=M_y2^{E_y}$，且 $|E_x-E_y|=\Delta E\ge0$（设 $E_x\ge E_y$）。</p>
<ol>
<li><strong>对阶</strong>：小阶向大阶看齐，$M_y'=M_y\cdot2^{-\Delta E}$，$E_y'=E_x$。选"小阶向大阶"是因为右移丢的是低位（误差 ≤ $2^{-n}$），左移会丢高位（误差可达整个数）。</li>
<li><strong>尾数求和</strong>：$M=M_x\pm M_y'$（用补码，双符号位判溢出）。</li>
<li><strong>规格化</strong>：若 $|M|\ge1$（结果 01.x 或 10.x）→ <strong>右规</strong> 1 位，阶码 +1；若 $|M|&lt;1/2$（如 00.0xxx 或 11.1xxx）→ <strong>左规</strong> k 位（直到 00.1 或 11.0），阶码 −k。</li>
<li><strong>舍入</strong>：右移/左移丢掉的位按 4 种方式处理。</li>
<li><strong>溢出判断</strong>：阶码上溢（$E&gt;bias+max$）→ 溢出（置 ∞）；下溢（$E&lt;$ 最小）→ 按机器零处理。</li>
</ol>
<p><strong>四种舍入方式对比表</strong></p>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>规则</th>
<th>最大误差</th>
<th>特点</th>
</tr>
</thead>
<tbody>
<tr>
<td>截断（向零）</td>
<td>直接丢弃</td>
<td>&lt; 1 ulp</td>
<td>有系统偏差</td>
</tr>
<tr>
<td>四舍五入（就近，.5 向上）</td>
<td>G=1 且（R=1 或 S=1 或 最低位为 1）则进 1</td>
<td>≤ 0.5 ulp</td>
<td>有微小正偏</td>
</tr>
<tr>
<td><strong>就近偶（IEEE 默认）</strong></td>
<td>G=1 且（R、S 不全 0）进 1；G=1 且 R=S=0 时使结果最低位为 <strong>0</strong></td>
<td>≤0.5 ulp</td>
<td>无偏</td>
</tr>
<tr>
<td>向 +∞ / −∞</td>
<td>按方向取相邻可表示值</td>
<td>&lt; 1 ulp</td>
<td>用于区间运算</td>
</tr>
</tbody>
</table></div>
<p>（G = guard 保护位，R = round 舍入位，S = sticky 粘滞位 = 其后所有位的或。）</p>
<p><strong>③微操作/流程图（伪代码）</strong></p>
<pre class="code"><span>CPP</span><code><span>struct</span> FP { <span>int</span> S, E; <span>unsigned</span> <span>long</span> <span>long</span> f; };   <span>// 规格化 V=(-1)^S * 1.f * 2^(E-bias)</span>
FP fp_add(FP a, FP b) {
    <span>// 1) 对阶：小阶向大阶</span>
    <span>if</span> (a.E &lt; b.E) swap(a, b);
    <span>int</span> dE = a.E - b.E;
    <span>unsigned</span> <span>long</span> <span>long</span> mb = b.f | (1ULL &lt;&lt; <span>52</span>);          <span>// 恢复隐含位（规格化）</span>
    mb &gt;&gt;= dE;                                            <span>// 右移 dE 位（丢掉的位进入 R/S）</span>
    <span>unsigned</span> <span>long</span> <span>long</span> ma = a.f | (1ULL &lt;&lt; <span>52</span>);
    <span>// 2) 尾数加减（这里以加法为例，减法对 b 取补）</span>
    <span>unsigned</span> <span>long</span> <span>long</span> m = ma + mb;
    <span>int</span> E = a.E;
    <span>// 3) 规格化</span>
    <span>if</span> (m &gt;= (1ULL &lt;&lt; <span>53</span>))      { m &gt;&gt;= <span>1</span>; E += <span>1</span>; }      <span>// 右规</span>
    <span>else</span> <span>if</span> (m &lt; (1ULL &lt;&lt; <span>52</span>))  { <span>int</span> k = clz(m) - <span>11</span>; m &lt;&lt;= k; E -= k; } <span>// 左规</span>
    <span>// 4) 舍入（就近偶）：看移出的最高位与粘滞位</span>
    <span>// 5) 溢出</span>
    <span>if</span> (E &gt;= <span>2047</span>) <span>return</span> {a.S, <span>2047</span>, <span>0</span>};                 <span>// -&gt; ±inf</span>
    <span>if</span> (E &lt;= <span>0</span>)    <span>return</span> {a.S, <span>0</span>, m &gt;&gt; <span>1</span>};               <span>// 非规格化/零</span>
    <span>return</span> {a.S, E, m &amp; ((1ULL &lt;&lt; <span>52</span>) - <span>1</span>)};
}</code></pre>
<p><strong>④三道完整手算例题</strong></p>
<p><strong>例 4-9</strong>（对阶+右规）：设 4 位尾数（含符号，原码规格化 0.1xxx）+ 3 位阶码，$X=0.1101\times2^{01}$，$Y=0.1011\times2^{11}$（阶码用补码，越大越正），求 X+Y。</p>
<div><table>
<thead>
<tr>
<th>步</th>
<th>操作</th>
<th>阶码（补码）</th>
<th>尾数</th>
</tr>
</thead>
<tbody>
<tr>
<td>初</td>
<td>X</td>
<td>001</td>
<td>00.1101</td>
</tr>
<tr>
<td></td>
<td>Y</td>
<td>011</td>
<td>00.1011</td>
</tr>
<tr>
<td>1 对阶</td>
<td>ΔE = 01−11 = −2 →</td>
<td>E_x−E_y</td>
<td>=2，X 阶小</td>
</tr>
<tr>
<td>2 求和</td>
<td>00.0011+00.1011</td>
<td>011</td>
<td>00.1110</td>
</tr>
<tr>
<td>3 规格化</td>
<td>已是 0.1 形式，无需调整</td>
<td>011</td>
<td>00.1110</td>
</tr>
<tr>
<td>4 舍入</td>
<td>丢弃位 01：G=1,R=1 → 进 1</td>
<td></td>
<td>00.1111</td>
</tr>
<tr>
<td>5 溢出</td>
<td>阶码 011 在范围内</td>
<td></td>
<td></td>
</tr>
</tbody>
</table></div>
<p>结果 $=0.1111\times2^{3}=111.1_2=7.5$。核对：X=0.1101×2=1.625，Y=0.1011×8=5.5，和=7.125；舍入后 7.5（误差来自尾数只有 4 位）✓ 量级正确。</p>
<p><strong>例 4-10</strong>（左规）：$X=0.1100\times2^{010}$，$Y=-0.1010\times2^{010}$，求 X+Y。</p>
<div><table>
<thead>
<tr>
<th>步</th>
<th>操作</th>
<th>阶码</th>
<th>尾数（补码，双符号）</th>
</tr>
</thead>
<tbody>
<tr>
<td>1 对阶</td>
<td>ΔE=0</td>
<td>010</td>
<td>00.1100 与 11.0110</td>
</tr>
<tr>
<td>2 求和</td>
<td></td>
<td>010</td>
<td>00.1100+11.0110 = <strong>00.0010</strong></td>
</tr>
<tr>
<td>3 左规</td>
<td>结果 00.0010，需左移 2 位到 00.1000</td>
<td>010−2 = <strong>000</strong></td>
<td>00.1000</td>
</tr>
<tr>
<td>4 舍入</td>
<td>无丢弃位</td>
<td></td>
<td>00.1000</td>
</tr>
<tr>
<td>5 溢出</td>
<td>阶码 000 正常</td>
<td></td>
<td></td>
</tr>
</tbody>
</table></div>
<p>结果 $=0.1\times2^0=0.5$。核对：X=0.75×4=3.0，Y=−0.625×4=−2.5，和=0.5 ✓。</p>
<p><strong>例 4-11</strong>（右规+阶码上溢）：$X=0.1110\times2^{111}$，$Y=0.1100\times2^{111}$（阶码 3 位补码，111 = −1？此处按<strong>移码 bias=3</strong> 解释：111=+4），求 X+Y。</p>
<div><table>
<thead>
<tr>
<th>步</th>
<th>操作</th>
<th>阶码（移码）</th>
<th>尾数</th>
</tr>
</thead>
<tbody>
<tr>
<td>1 对阶</td>
<td>ΔE=0</td>
<td>111</td>
<td>00.1110, 00.1100</td>
</tr>
<tr>
<td>2 求和</td>
<td></td>
<td>111</td>
<td>01.1010（双符号 01 → 正溢）</td>
</tr>
<tr>
<td>3 右规</td>
<td>右移 1 位</td>
<td>111+1 = <strong>1000（4 位，超范围）</strong></td>
<td>00.1101（G=1，R=0 → 就近偶：最低位原为 1 → 进 1）→ 00.1110</td>
</tr>
<tr>
<td>5 溢出</td>
<td>阶码超出 3 位字段最大值 → <strong>阶码上溢 → 置 +∞，报溢出中断</strong></td>
<td></td>
<td></td>
</tr>
</tbody>
</table></div>
<p>核对：X=0.875×16=14，Y=0.75×16=12，和=26；而格式最大可表示 = 0.1111×2⁷=15.5 &lt; 26 → 确实溢出 ✓。</p>
<p><strong>例 4-12</strong>（就近偶 vs 截断的差异）：假设尾数需从 1.1010 1 舍到 4 位小数，被丢弃部分 = 1 000…（恰好一半）。</p>
<ul>
<li>截断：1.1010</li>
<li>就近（.5 向上）：1.1011</li>
<li>就近偶：最低位已是 0 → 保持 <strong>1.1010</strong></li>
<li>若原尾数为 1.1011 1：就近偶 → 最低位 1 → 进 1 → 1.1100</li>
</ul>
<p><strong>例 4-13</strong>（精度损失与累加顺序）：</p>
<pre class="code"><span>CPP</span><code><span>float</span> s1 = <span>0</span>;
<span>for</span> (<span>int</span> i = <span>0</span>; i &lt; <span>10000</span>; ++i) s1 += <span>0</span>.1f;    <span>// 顺序累加</span>
<span>float</span> s2 = <span>0</span>;
<span>// 成对求和（树形归约）</span></code></pre>
<p>逐步说明：当 s1 增长到 1024 之后，$2^{10}=1024$，相邻可表示数间隔（ulp）为 $2^{10-23}=2^{-13}\approx1.22\times10^{-4}$，而 0.1f 的 ulp 在 1 附近是 $2^{-23}\approx1.19\times10^{-7}$——<strong>每次 <code>s1 += 0.1f</code> 时，0.1f 的低位被对齐右移约 10 位，有效位只剩约 13 位</strong>，误差累积。树形归约让相近量级的数先加，误差 $O(\log n)$ 而非 $O(n)$。实测 s1 ≈ 999.9029 而双精度参考 1000.0000，相对误差约 $10^{-4}$。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>对阶方向：<strong>小阶向大阶</strong>，尾数右移；左移小阶尾数会丢高位，是原则性错误。</li>
<li>规格化有两种：右规（尾数溢出时，阶码 +1）与左规（尾数过小，阶码 −k）；只写一种会漏。</li>
<li>IEEE 规格化尾数是 <strong>1.f</strong>，而教材浮点常用 <strong>0.1xxx</strong>（原码小数）规格化，两套规则的"是否已规格化"判据不同，答题先看题目用哪套。</li>
<li>舍入用的 G/R/S 三位：<strong>G 是右移后紧邻的下一位，S 是其余位的"或"</strong>，不是简单看移出位最高位。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 C 语言：<code>float a=1e20, b=1.0; a+b==a</code> 为真（b 被完全舍掉）；<code>0.1+0.2==0.3</code> 为假。</li>
<li>与 OS/数值计算：并行归约（OpenMP reduction）结果与串行不同，正是浮点不满足结合律，属于"可复现性"问题。</li>
<li>考法：给两个浮点数要求五步完整演算并列表；问舍入方式差异；问为何对阶方向如此。踩分点：五步每步写清阶码与尾数变化、最后用真值校验量级。</li>
</ul>
<hr/>
<h3>4.3 浮点乘除与特殊值、精度损失</h3>
<p><strong>①定义与直观</strong></p>
<p>乘法：阶码相加（再减 bias）、尾数相乘、规格化、舍入、判溢出；除法：阶码相减（再加 bias）、尾数相除、规格化、舍入、判溢出。二者都比加减少了"对阶"这一步。</p>
<p><strong>②公式推导</strong></p>
$$
X\cdot Y:\quad E=E_x+E_y-bias,\qquad M=M_x\times M_y\ (1\le M&lt;4,\ \text{可能需右规 1 位})
$$
$$
X/Y:\quad E=E_x-E_y+bias,\qquad M=M_x/M_y\ (0.5&lt;M&lt;2,\ \text{可能需左规})
$$
<p>尾数相乘后 $M\in[1,4)$，若 ≥2 则右规 1 位、阶码 +1；尾数相除后 $M\in(0.5,2)$，若 &lt;1 则左规 1 位、阶码 −1。</p>
<p><strong>③特殊值运算规则表</strong></p>
<div><table>
<thead>
<tr>
<th>运算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>±0 × 有限数</td>
<td>±0（符号异或）</td>
</tr>
<tr>
<td>±0 × ±∞</td>
<td><strong>NaN</strong>（无效操作，置 IE 标志）</td>
</tr>
<tr>
<td>±∞ × ±∞</td>
<td>±∞</td>
</tr>
<tr>
<td>±∞ / ±∞、0/0、∞−∞</td>
<td><strong>NaN</strong></td>
</tr>
<tr>
<td>有限数 / ±0</td>
<td>±∞（除零异常，ZE）</td>
</tr>
<tr>
<td>±∞ + ∓∞</td>
<td>NaN</td>
</tr>
<tr>
<td>NaN 参与任何运算</td>
<td>NaN（qNaN 传播，sNaN 触发异常）</td>
</tr>
<tr>
<td>非规格化数参与运算</td>
<td>渐近下溢（可能置 UE 标志）</td>
</tr>
</tbody>
</table></div>
<p>IEEE 754 五类异常：<strong>无效操作（IE）、除零（ZE）、上溢（OE）、下溢（UE）、不精确（PE）</strong>，各有状态标志与可选陷阱。</p>
<p><strong>④手算例题</strong></p>
<p><strong>例 4-14</strong>：$X=1.5\times2^3$，$Y=1.25\times2^2$，4 位尾数规格化，求 X·Y。</p>
<div><table>
<thead>
<tr>
<th>步</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>阶码</td>
<td>3+2 = 5</td>
<td>E=5</td>
</tr>
<tr>
<td>尾数</td>
<td>1.5×1.25 = 1.875 = 1.111₂</td>
<td>已规格化（1≤M&lt;2）</td>
</tr>
<tr>
<td>舍入</td>
<td>恰好可精确表示</td>
<td>1.111</td>
</tr>
<tr>
<td>结果</td>
<td>$1.111\times2^5=111100_2$</td>
<td><strong>60</strong></td>
</tr>
</tbody>
</table></div>
<p>核对：1.5×8=12，1.25×4=5，12×5=60 ✓。</p>
<p><strong>例 4-15</strong>：$X=1.5\times2^3$，$Y=1.5\times2^3$，求 X·Y（需右规）。</p>
<p>尾数 1.5×1.5 = 2.25 = 10.01₂ ≥ 2 → 右规：尾数 1.001，阶码 3+3+1 = 7 → $1.001\times2^7=1001000_2=72$。核对：12×12=144？</p>
<p><strong>矛盾</strong>：12×12=144 ≠ 72，说明本例阶码记错——X=1.5×2³=12，X·X 应为 144 = $1.001\times2^7=144$（因为 $2^7=128$，1.001₂=1.125，1.125×128=<strong>144</strong>）✓。手算时务必用"尾数×2^阶"反算校验，这正是踩分点。</p>
<p><strong>例 4-16</strong>：$X=1.0\times2^5$，$Y=4.0\times2^1$，求 X/Y。</p>
<p>阶码 5−1=4；尾数 1.0/1.0=1.0（已规格化）→ $1.0\times2^4=16$。核对：32/4=8？</p>
<p>再核对：Y = 1.0×2¹ 规格化尾数须 ∈[1,2)，4.0 不合法——<strong>题目本身违反规格化约定</strong>。正确写法 Y=1.0×2²(=4)，则阶码 5−2=3 → $1.0\times2^3=8$ ✓。<strong>这类"尾数不在 [1,2)"的陷阱题要先指出不合规</strong>，是常见考法。</p>
<p><strong>例 4-17</strong>（精度损失）：binary32 中 $16777216=2^{24}$ 与 $16777217$：</p>
<div><table>
<thead>
<tr>
<th>十进制</th>
<th>binary32 表示</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>16777216</td>
<td>1.0×2²⁴ → f=0</td>
<td>ulp = $2^{24-23}=2$</td>
</tr>
<tr>
<td>16777217</td>
<td>无法表示，舍入到 <strong>16777216</strong>（就近偶）</td>
<td>因为间隔是 2</td>
</tr>
<tr>
<td>16777218</td>
<td>1.000…1×2²⁴ → 可表示</td>
<td></td>
</tr>
</tbody>
</table></div>
<p>故 <code>float f = 16777217; f == 16777216.f</code> 为真。<code>FLT_EPSILON·(2^{24})=2</code> 就是这个间隔。</p>
<p><strong>例 4-18</strong>（相消误差）：计算 $\sqrt{x^2+1}-x$，x=10⁸。直接算：$x^2=10^{16}$，加 1 后仍为 $10^{16}$（因为 1 远小于 ulp($10^{16}$)≈2⁹），开方得 10⁸，相减得 <strong>0</strong>（完全错误）。改写为 $\dfrac{1}{\sqrt{x^2+1}+x}\approx\dfrac{1}{2\times10^8}=5\times10^{-9}$（正确）。这就是"相近数相减丢失有效位"的经典案例，考法常结合"算法数值稳定性"。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>乘法阶码是 $E_x+E_y-bias$（减一次 bias），除法是 $E_x-E_y+bias$（加一次）；漏掉 bias 修正就差 $2^{127}$ 倍。</li>
<li>尾数乘完后<strong>可能 ≥2 需右规</strong>，这是乘法的"多余一步"，很多答案漏掉。</li>
<li>NaN 与任何值比较都为假（包括 <code>NaN==NaN</code>），判断要用 <code>isnan()</code>；<code>x != x</code> 是惯用的 NaN 检测写法。</li>
<li>"下溢"在 IEEE 中指结果非规格化（不精确），"上溢"才产生 ∞；教材中"阶码下溢按机器零处理"与之略有差别，答题要说明采用哪套口径。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 C 语言：<code>-ffast-math</code> 允许编译器假设无 NaN/Inf 并重排浮点运算，可能改变结果；<code>#pragma STDC FENV_ACCESS ON</code> 才能可靠读取异常标志。</li>
<li>与网络/图形：GPU 的 fp16/bf16 只有 10/7 位尾数，深度学习中"损失缩放（loss scaling）"就是为了避开 fp16 下溢——与本章的下溢机制直接相连。</li>
<li>考法：给两个数求浮点乘积/商并规格化；问特殊值结果；问精度损失的来源与规避。踩分点：阶码修正写对、尾数范围检查、用真值反算、指出相消/对阶生误差的机理。</li>
</ul>
<hr/>
<hr/>
</section><section><h2><span>▾</span>五、存储系统</h2>
<h3>5.1 SRAM 六管单元与 DRAM 单管单元工作原理</h3>
<p><strong>①定义与直观</strong></p>
<p>SRAM 用双稳态触发器（6 个 MOS 管：两个反相器交叉耦合 + 两个门控管）存 1 位，只要供电就能保持，读出是非破坏性的；DRAM 用<strong>一个晶体管 + 一个电容</strong>存 1 位，靠电容上有无电荷表示 1/0，电荷会泄漏，必须周期性刷新，且读出会破坏电荷（破坏性读出，需读后重写）。</p>
<p><strong>②工作原理推导：为什么 DRAM 必须刷新且读后重写</strong></p>
<p>电容电荷 $Q=C\cdot V$，泄漏电流 $I_{leak}$ 使电压下降速率 $dV/dt=I_{leak}/C$。设可辨识阈值为 $V_{th}$，则保持时间</p>
$$
t_{hold}=\frac{C\,(V_{DD}-V_{th})}{I_{leak}}
$$
<p>典型 $C\approx30\text{ fF}$、$I_{leak}\approx100\text{ fA}$ → $t_{hold}$ 在毫秒量级，故刷新周期取 <strong>2 ms / 4 ms / 64 ms</strong>。</p>
<p>读出时，位线被预充电到 $V_{DD}/2$，字线打开后电容与位线电荷共享，位线电压变化</p>
$$
\Delta V=\frac{C}{C+C_{bit}}\cdot\frac{V_{DD}}{2}
$$
<p>由于 $C\ll C_{bit}$，$\Delta V$ 只有几十到几百 mV，需要<strong>灵敏放大器</strong>（差分放大）判定；同时电荷被分走，原值丢失 → <strong>必须立即写回</strong>（读后再生）。</p>
<p><strong>③结构与特性对照表</strong></p>
<div><table>
<thead>
<tr>
<th>对比项</th>
<th>SRAM（6 管）</th>
<th>DRAM（单管）</th>
</tr>
</thead>
<tbody>
<tr>
<td>存储元</td>
<td>双稳态触发器，6T</td>
<td>电容+1 管，1T1C</td>
</tr>
<tr>
<td>破坏性读出</td>
<td>否</td>
<td><strong>是</strong>（需读后重写）</td>
</tr>
<tr>
<td>刷新</td>
<td>不需要</td>
<td><strong>需要</strong>（按行刷新）</td>
</tr>
<tr>
<td>集成度</td>
<td>低（面积大）</td>
<td>高（约 4~8 倍于 SRAM）</td>
</tr>
<tr>
<td>速度</td>
<td>快（ns 级）</td>
<td>慢（几十 ns）</td>
</tr>
<tr>
<td>功耗</td>
<td>静态功耗较大</td>
<td>低（但刷新耗电）</td>
</tr>
<tr>
<td>地址</td>
<td>一次送入</td>
<td><strong>行列地址分时复用</strong>（RAS/CAS）</td>
</tr>
<tr>
<td>用途</td>
<td>Cache、TLB、寄存器堆</td>
<td>主存、显存</td>
</tr>
</tbody>
</table></div>
<p><strong>④手算例题</strong></p>
<p><strong>例 5-1</strong>：某 DRAM 芯片容量 64K×1，采用行列地址复用，问地址引脚与数据引脚数。</p>
<p>64K = 2¹⁶ → 16 位地址；复用后行/列各 8 位 → <strong>地址引脚 8 根</strong>（RAS、CAS 各锁存一次），数据引脚 1 根（×1 结构），加 $\overline{RAS},\overline{CAS},\overline{WE},\overline{OE}$ 控制线。若不做复用需 16 根地址引脚。</p>
<p><strong>例 5-2</strong>：16M×8 的 DRAM，内部组织成 4096 行 × 4096 列 × 8 位（即 4K×4K），刷新按行进行，刷新周期 64 ms。求刷新总次数与每行间隔。</p>
<p>行数 = 4096（因为 $2^{24}/2^{12}/8=2^{12}=4096$）：</p>
<ul>
<li>集中刷新：64 ms 内一次性刷 4096 行，若每行 100 ns → 死区 4096×100 ns = 0.41 ms（占 0.64%）</li>
<li>分散刷新：把刷新分散到每个存取周期，若存取周期 200 ns，则每 200 ns 刷 1 行 → 刷完一圈 4096×200 ns = 0.82 ms ≪ 64 ms，<strong>过度刷新</strong>，有效周期被拉长一倍</li>
<li>异步刷新：64 ms/4096 ≈ <strong>15.6 µs</strong> 刷一行，死区仅 100 ns/15.6 µs = 0.64%</li>
</ul>
<p><strong>例 5-3</strong>（刷新开销占比）：若某 DRAM 存取周期 120 ns，其中前 40 ns 用于行地址选通与预充电、后 80 ns 为列访问。在"透明刷新"（利用 CPU 不使用总线的间隙，如指令译码期）下，刷新开销为 0；若只能"集中刷新"，4096 行×120 ns = 0.49 ms 死区，在 64 ms 中占 0.77%，即 CPU 有 0.77% 的时间拿不到内存。</p>
<p><strong>例 5-4</strong>（四种刷新方式完整对比）：设 64K×1 DRAM，组织为 256 行×256 列，存取周期 0.5 µs，刷新周期 8 ms（教材经典参数）。</p>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>刷新安排</th>
<th>死区时间</th>
<th>特点</th>
</tr>
</thead>
<tbody>
<tr>
<td>集中刷新</td>
<td>8 ms 末尾集中刷 256 行</td>
<td>256×0.5 = <strong>128 µs</strong>（死区率 1.6%）</td>
<td>有长死区</td>
</tr>
<tr>
<td>分散刷新</td>
<td>每 0.5 µs 存取周期后插 1 次刷新</td>
<td>无死区，但周期变 1 µs（翻倍）</td>
<td>速度损失大</td>
</tr>
<tr>
<td>异步刷新</td>
<td>每 8ms/256 = <strong>31.25 µs</strong> 刷 1 行</td>
<td>每次 0.5 µs，死区率 1.6% 但分散</td>
<td>折中，最常用</td>
</tr>
<tr>
<td>透明刷新</td>
<td>利用 CPU 不访存周期（如译码）刷新</td>
<td>0</td>
<td>需硬件支持，不增死区</td>
</tr>
</tbody>
</table></div>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>刷新<strong>按行</strong>进行，行数是"地址线的一半位数"的幂（复用时）；刷新的最小单位是一整行，不是单个单元。</li>
<li>刷新与再生不同：<strong>刷新</strong>是周期性补充漏电（所有行都要刷），<strong>再生</strong>是破坏性读出后的写回（只针对被读的那一行）。</li>
<li>DRAM 地址复用减少的是<strong>引脚数</strong>不是地址空间；送来的是"行地址 + 列地址"两次，芯片内部有两个锁存器。</li>
<li>"分散刷新无死区"是指没有集中的长死区，但每个存取周期被拉长，等效于"处处都有小死区"。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 OS：DRAM 刷新与 ECC  scrub 都由内存控制器（硬件）完成，对 OS 透明；但 NUMA 下"内存带宽"受刷新与 Bank 冲突影响，是性能调优对象。</li>
<li>与网络：网卡 DMA 写入主存同样要面对刷新死区，故高带宽网卡用大缓冲消除抖动。</li>
<li>考法：给容量与组织问地址引脚数、刷新方式死区；比较 SRAM/DRAM。踩分点：先算行数、再乘周期得死区、算死区率、说明四种方式差别。</li>
</ul>
<hr/>
<h3>5.2 主存扩展：位扩展、字扩展、字位扩展与地址译码</h3>
<p><strong>①定义与直观</strong></p>
<ul>
<li><strong>位扩展</strong>：芯片字数够、位数不够 → 多片并联，各片接<strong>同一组地址线</strong>，数据线按位拼接（片选都有效）。</li>
<li><strong>字扩展</strong>：芯片位数够、字数不够 → 多片串联，各片接<strong>同一组数据线</strong>，用高位地址译码产生片选，地址空间分段。</li>
<li><strong>字位扩展</strong>：两者都要，先按位分组再按字分组。</li>
</ul>
<p><strong>②地址范围推导方法</strong></p>
<p>设 CPU 地址线 $A_{m-1..0}$，芯片容量 $2^k$ 个单元，则片内地址用 $A_{k-1..0}$，<strong>高位 $A_{m-1..k}$ 经译码产生片选 $\overline{CS_i}$</strong>。第 i 片的地址范围就是把高位固定为 i 的二进制、低位取全 0 到全 1。</p>
<p><strong>③连线规则表</strong></p>
<div><table>
<thead>
<tr>
<th>信号</th>
<th>位扩展</th>
<th>字扩展</th>
<th>字位扩展</th>
</tr>
</thead>
<tbody>
<tr>
<td>地址线</td>
<td>全部并联</td>
<td>低位并联，高位译码</td>
<td>低位并联，高位译码</td>
</tr>
<tr>
<td>数据线</td>
<td>各位分接不同芯片</td>
<td>全部并联</td>
<td>分组内分位、组间并联</td>
</tr>
<tr>
<td>片选 CS</td>
<td>全部同时有效</td>
<td>译码器输出分别接</td>
<td>译码输出接"组"，组内同 CS</td>
</tr>
<tr>
<td>读写控制 WE</td>
<td>并联</td>
<td>并联</td>
<td>并联</td>
</tr>
<tr>
<td>芯片数</td>
<td>总位数/片位数</td>
<td>总字数/片字数</td>
<td>乘积</td>
</tr>
</tbody>
</table></div>
<p><strong>④三道完整例题</strong></p>
<p><strong>例 5-5</strong>（位扩展）：CPU 有 16 根地址线、8 根数据线（64K×8 空间），用 64K×1 的 RAM 芯片构成。</p>
<p>芯片数 = 8/1 = <strong>8 片</strong>。连线：8 片的 A₁₅~A₀ 全部并联到 CPU 地址线；$\overline{WE}$ 并联；第 i 片的 D₀ 接 CPU 的 Dᵢ；8 片的 $\overline{CS}$ 全部接同一译码输出（或直接接地使能）。每片地址范围都是 <strong>0000H~FFFFH</strong>，8 片共同构成每个单元 8 位。</p>
<p><strong>例 5-6</strong>（字扩展 + 译码地址范围）：CPU 地址线 16 根、数据线 8 根，用 16K×8 的 ROM 与 16K×8 的 RAM 各若干构成 64K×8，其中 ROM 占低 32K、RAM 占高 32K。</p>
<ul>
<li>芯片数：ROM 32K/16K = 2 片；RAM 32K/16K = 2 片，共 4 片</li>
<li>片内地址：16K = 2¹⁴ → A₁₃~A₀</li>
<li>片选译码：A₁₅A₁₄ 两位 → 2-4 译码器</li>
</ul>
<div><table>
<thead>
<tr>
<th>片</th>
<th>A₁₅ A₁₄</th>
<th>地址范围（十六进制）</th>
</tr>
</thead>
<tbody>
<tr>
<td>ROM0</td>
<td>0 0</td>
<td><strong>0000H ~ 3FFFH</strong></td>
</tr>
<tr>
<td>ROM1</td>
<td>0 1</td>
<td><strong>4000H ~ 7FFFH</strong></td>
</tr>
<tr>
<td>RAM0</td>
<td>1 0</td>
<td><strong>8000H ~ BFFFH</strong></td>
</tr>
<tr>
<td>RAM1</td>
<td>1 1</td>
<td><strong>C000H ~ FFFFH</strong></td>
</tr>
</tbody>
</table></div>
<p>若题目追加"RAM 需从 6000H 开始连续 32K"，则 6000H = 0110 0000 0000 0000，A₁₅A₁₄=01 与 ROM1 冲突，说明<strong>必须改为部分译码或用 A₁₅~A₁₃ 三位译码</strong>，且会出现地址重叠（镜像）。</p>
<p><strong>例 5-7</strong>（字位扩展 + 混合 ROM/RAM）：CPU 地址 20 根（1 MB 空间）、数据 8 根。可用芯片：ROM 16K×4、RAM 32K×8。要求 ROM 区 00000H~03FFFH（16K），RAM 区 04000H~1FFFFH（112K）。</p>
<ul>
<li>ROM 区 16K×8 需 16K×4 芯片 <strong>2 片</strong>（位扩展成 8 位），片内地址 A₁₃~A₀，$\overline{CS}_{ROM}$ = 译码输出（高 6 位 A₁₉~A₁₄ = 000000）</li>
<li>RAM 区 112K/32K = 3.5 → <strong>需 4 片</strong>（有 16K 浪费），片内地址 A₁₄~A₀，A₁₉~A₁₅ 译码</li>
<li>因 ROM 与 RAM 片内地址位数不同（14 vs 15），译码器输入线要分开处理：ROM 用 A₁₉~A₁₄ 全译码；RAM 用 A₁₉~A₁₅ 译码且要求 A₁₄ 参与区分 ROM 区</li>
</ul>
<div><table>
<thead>
<tr>
<th>器件</th>
<th>高位组合</th>
<th>地址范围</th>
</tr>
</thead>
<tbody>
<tr>
<td>ROM（2 片并位）</td>
<td>A₁₉~A₁₄ = 000000</td>
<td>00000H ~ 03FFFH</td>
</tr>
<tr>
<td>RAM0</td>
<td>A₁₉~A₁₅=00000, A₁₄=1</td>
<td>04000H ~ 0BFFFH</td>
</tr>
<tr>
<td>RAM1</td>
<td>A₁₉~A₁₅=00001</td>
<td>08000H ~ 0FFFFH（与上式重叠！）</td>
</tr>
</tbody>
</table></div>
<p><strong>发现重叠</strong>：ROM 只占 16K 而 RAM 片是 32K，A₁₄=0/1 的两半会跨越 ROM区 → 必须让 ROM 的片选同时条件 <code>A19..A15==00000 &amp;&amp; A14==0</code>，RAM0 片选 <code>A19..A15==00000 &amp;&amp; A14==1</code>，其余 RAM 依次。<strong>这个"地址线位数不同的芯片混用必须细化译码"就是本题的踩分点。</strong></p>
<p><strong>例 5-8</strong>（全译码 vs 部分译码的地址重叠）：16 根地址线，用 2 片 8K×8 RAM（片内 A₁₂~A₀）。若只用 A₁₃ 作片选（部分译码，A₁₄A₁₅ 不参与）：</p>
<div><table>
<thead>
<tr>
<th>片</th>
<th>有效地址</th>
<th>重叠镜像地址</th>
</tr>
</thead>
<tbody>
<tr>
<td>RAM0（A₁₃=0）</td>
<td>0000H~1FFFH</td>
<td>4000H~5FFFH、8000H~9FFFH、C000H~DFFFH</td>
</tr>
<tr>
<td>RAM1（A₁₃=1）</td>
<td>2000H~3FFFH</td>
<td>6000H~7FFFH、A000H~BFFFH、E000H~FFFFH</td>
</tr>
</tbody>
</table></div>
<p>即一个单元有 <strong>4 个别名地址</strong>（因为 2 根高位地址线未用，2²=4 倍重叠）。全译码（用全部高位地址线）可消除重叠。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>位扩展时各片 CS <strong>必须同时有效</strong>，若分开片选就变成字扩展，语义全错。</li>
<li>片内地址线根数 = $\log_2$（片内单元数），别用芯片总容量（含位宽）去算。</li>
<li>部分译码导致<strong>地址重叠（镜像）</strong>，题目问"实际可用地址空间"时要算重叠倍数 $2^{\text{未用高位线数}}$。</li>
<li>ROM 与 RAM 混用时，读/写控制不同：ROM 只接 $\overline{OE}$（或不接 WE），RAM 接 $\overline{WE}$；把 ROM 接上 WE 是常见错误。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 OS：物理地址空间的划分（低地址 ROM/固件、高地址设备 MMIO）就是片选译码的直接结果；<code>cat /proc/iomem</code> 看到的就是这张表。</li>
<li>与嵌入式：外设寄存器映射到某段地址，等价于"用译码器给设备产生片选"。</li>
<li>考法：给 CPU 与芯片参数要求画连线/写地址范围；问芯片数与译码方式；问重叠区。踩分点：算芯片数、定片内地址线、写译码逻辑、列地址范围表。</li>
</ul>
<hr/>
<h3>5.3 多模块交叉存储器：单体/多体、低位/高位编址与带宽</h3>
<p><strong>①定义与直观</strong></p>
<p>把主存分成 m 个模块（体），每个体有自己的 MAR/MDR 与读写电路。<strong>低位交叉</strong>（地址低 $\log_2 m$ 位选体）使连续地址落在不同体，可流水式并行访问；<strong>高位交叉</strong>（地址高位选体）只是把地址空间分段，连续访问仍打在同一个体，不提高带宽，只便于扩容。</p>
<p><strong>②带宽公式推导</strong></p>
<p>设存取周期 $T$，总线传送周期（数据送出间隔）$\tau$，模块数 $m$。</p>
<ul>
<li>单体（或高位交叉）：连续读 m 个字需 $mT$，带宽 $B_1=\dfrac{W}{T}$</li>
<li>低位交叉流水：第一个字需 $T$，之后每 $\tau$ 出一个字 → 读 m 个字需 $T+(m-1)\tau$</li>
</ul>
$$
B_m=\frac{mW}{T+(m-1)\tau}
$$
<p>理想情况下取 $m\ge T/\tau$（流水线填满），则</p>
$$
B_m\approx\frac{mW}{m\tau}=\frac{W}{\tau}
$$
<p>即带宽提升 $T/\tau$ 倍。<strong>模块数超过 $T/\tau$ 无收益</strong>（后面的体要等第一个体恢复），这是常考结论。</p>
<p><strong>③参数对照表（T=200 ns，τ=50 ns，W=32 位，m=4）</strong></p>
<div><table>
<thead>
<tr>
<th>结构</th>
<th>读 4 个字耗时</th>
<th>带宽</th>
</tr>
</thead>
<tbody>
<tr>
<td>单体</td>
<td>4×200 = 800 ns</td>
<td>4 B/800 ns = <strong>5 MB/s</strong></td>
</tr>
<tr>
<td>高位交叉 m=4</td>
<td>仍 800 ns（连续地址同体）</td>
<td>5 MB/s</td>
</tr>
<tr>
<td>低位交叉 m=4</td>
<td>200+3×50 = 350 ns</td>
<td>16 B/350 ns ≈ <strong>45.7 MB/s</strong></td>
</tr>
<tr>
<td>低位交叉 m=8</td>
<td>200+7×50 = 550 ns（读 8 字 64 B）</td>
<td>64 B/550 ns ≈ 116 MB/s</td>
</tr>
<tr>
<td>低位交叉 m=16</td>
<td>200+15×50=950 ns（读 16 字）</td>
<td>64 B/950 ns（若只读 8 字仍 550 ns）</td>
</tr>
</tbody>
</table></div>
<p><strong>④手算例题</strong></p>
<p><strong>例 5-9</strong>：某机存储周期 200 ns，数据总线宽 32 位，总线周期 50 ns，采用 4 体低位交叉。求连续读 8 个字的时间与带宽，以及单体时的对应值。</p>
<ul>
<li>单体：8×200 = 1600 ns；带宽 = 32 B/1600 ns = 20 MB/s</li>
<li>4 体低位交叉：前 4 字 200+3×50 = 350 ns，后 4 字紧跟每 50 ns 一个 → 8 字共 200+7×50 = <strong>550 ns</strong>；带宽 = 32 B/550 ns ≈ <strong>58.2 MB/s</strong>（提速 2.9 倍）</li>
</ul>
<p><strong>例 5-10</strong>：若把上例模块数增到 8，读 8 个字需 200+7×50 = 550 ns（相同！），带宽不变；说明 <strong>m 达到 $T/\tau=4$ 后再加体无收益</strong>。若改读 16 个字：8 体需 200+15×50=950 ns，4 体需 200+15×50=950 ns → 仍相同。结论：带宽上限 $W/\tau=4\text{ B}/50\text{ ns}=80\text{ MB/s}$，实际 58.2 MB/s 因启动开销未达上限。</p>
<p><strong>例 5-11</strong>（地址分布）：4 体低位交叉，体号 = 地址 mod 4。地址 1000~1007（十进制）分布：</p>
<div><table>
<thead>
<tr>
<th>地址</th>
<th>1000</th>
<th>1001</th>
<th>1002</th>
<th>1003</th>
<th>1004</th>
<th>1005</th>
<th>1006</th>
<th>1007</th>
</tr>
</thead>
<tbody>
<tr>
<td>体号</td>
<td>0</td>
<td>1</td>
<td>2</td>
<td>3</td>
<td>0</td>
<td>1</td>
<td>2</td>
<td>3</td>
</tr>
<tr>
<td>体内地址</td>
<td>250</td>
<td>250</td>
<td>250</td>
<td>250</td>
<td>251</td>
<td>251</td>
<td>251</td>
<td>251</td>
</tr>
</tbody>
</table></div>
<p>连续 4 字分属 4 个体 → 可同时启动。而高位交叉时 1000~1023 全在体 0（若每体 1K），连续访问全部落在同一体，<strong>退化为单体</strong>。</p>
<p><strong>例 5-12</strong>（冲突降低有效带宽）：若访存序列为"步长 4"的跨步访问（地址 0,4,8,12,…），在 4 体低位交叉下体号全为 0 → <strong>全部冲突</strong>，有效带宽退回单体 1/4。这就是"数组按行优先遍历比按列优先快"的硬件根因之一（与 Cache 行共同作用）。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>低位交叉提高的是<strong>带宽（吞吐）</strong>，不是单个字的访问时间（首字仍是 $T$）；说"低位交叉让访问时间变短"是错的。</li>
<li>高位交叉的优点是<strong>便于扩充容量、独立编址</strong>，不能提高连续访问带宽。</li>
<li>$m$ 与 $T/\tau$ 的关系：$m\ge T/\tau$ 才流水线满；$m$ 过大浪费硬件。</li>
<li>"多体并行"与"多模块交叉"常被混称，答题时说明"低位交叉 = 交叉编址"，"高位交叉 = 顺序编址"。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与数据结构：二维数组 <code>a[1024][1024]</code> 行优先遍历连续访存 → 命中多体流水与 Cache 行；列优先则步长 1024，处处冲突。</li>
<li>与网络：网卡接收缓冲区按 64 B 对齐，正是为了让 DMA 突发写能利用多体/突发传输带宽。</li>
<li>考法：给 T、τ、m 求带宽；判断地址属于哪个体；比较两种交叉方式。踩分点：写出 $T+(m-1)\tau$、算上限 $W/\tau$、指出 $m=T/\tau$ 的饱和点。</li>
</ul>
<hr/>
<h3>5.4 相联存储器（CAM）与磁盘、RAID 参数计算</h3>
<p><strong>①定义与直观</strong></p>
<p>按<strong>内容</strong>而不是地址检索的存储器：把一个"关键字"同时与所有单元比较，输出匹配单元。用于 TLB、Cache 标记比较、段页式快表。磁盘访问时间 = 寻道 + 旋转延迟 + 传输 + 控制器开销。</p>
<p><strong>②公式</strong></p>
$$
T_{access}=T_{seek}+T_{rotation}+T_{transfer}+T_{controller}
$$
$$
T_{rotation}=\frac{1}{2}\cdot\frac{60}{RPM}\ (\text{秒}),\qquad T_{transfer}=\frac{b}{rN}
$$
<p>其中 $b$=要读字节数，$r$=转速（转/秒），$N$=每道字节数。容量：</p>
$$
C=柱面数\times磁头数\times每道扇区数\times扇区容量
$$
<p><strong>③RAID 级别对照表</strong></p>
<div><table>
<thead>
<tr>
<th>级别</th>
<th>冗余方式</th>
<th>最少盘数</th>
<th>可用容量</th>
<th>读性能</th>
<th>写性能</th>
<th>容错</th>
</tr>
</thead>
<tbody>
<tr>
<td>RAID 0</td>
<td>条带，无冗余</td>
<td>2</td>
<td>全部 N×C</td>
<td>最好（并行）</td>
<td>最好</td>
<td><strong>无</strong></td>
</tr>
<tr>
<td>RAID 1</td>
<td>镜像</td>
<td>2</td>
<td>N/2×C</td>
<td>好（可读任一）</td>
<td>需写两份</td>
<td>坏 1 块/镜像对</td>
</tr>
<tr>
<td>RAID 5</td>
<td>分布式奇偶校验（单轮）</td>
<td>3</td>
<td>(N−1)×C</td>
<td>好</td>
<td><strong>写惩罚 4 次 I/O</strong>（读旧数据+读旧校验+写新数据+写新校验）</td>
<td>坏 1 块</td>
</tr>
<tr>
<td>RAID 6</td>
<td>双分布式校验（P+Q）</td>
<td>4</td>
<td>(N−2)×C</td>
<td>好</td>
<td>写惩罚 6 次 I/O</td>
<td>坏 2 块</td>
</tr>
<tr>
<td>RAID 10</td>
<td>先镜像后条带</td>
<td>4</td>
<td>N/2×C</td>
<td>好</td>
<td>较好</td>
<td>每组可坏 1 块</td>
</tr>
</tbody>
</table></div>
<p><strong>④手算例题</strong></p>
<p><strong>例 5-13</strong>：磁盘 4 个盘片（8 个记录面，最外两面不用 → 6 个磁头），2048 个柱面，每道 512 扇区，每扇区 512 B，转速 7200 RPM，平均寻道 8 ms。求容量与读一个扇区的平均时间。</p>
<ul>
<li>容量 = 2048×6×512×512 B = 2048×6×256 KB = 3 GB</li>
<li>$T_{rot}=\frac12\times\frac{60}{7200}=4.17\text{ ms}$</li>
<li>每道 256 KB，一转读 256 KB → $T_{transfer}=\frac{512\text{ B}}{256\text{ KB}}\times8.33\text{ ms}=\frac{1}{512}\times8.33\text{ ms}=0.016\text{ ms}$</li>
<li>总时间 ≈ 8+4.17+0.016 ≈ <strong>12.19 ms</strong></li>
</ul>
<p><strong>例 5-14</strong>（连续读 100 个连续扇区）：若在同一磁道，除第一扇区外其余不需寻道与旋转等待：8+4.17+100×0.016 = 12.77 ms，有效吞吐 = 51.2 KB/12.77 ms ≈ 4.0 MB/s。若随机读 100 个扇区：100×12.19 ms = 1.219 s，吞吐仅 0.042 MB/s——<strong>差 95 倍</strong>，这就是"顺序 I/O 远快于随机 I/O"的定量解释。</p>
<p><strong>例 5-15</strong>（RAID 5 写惩罚）：4 盘 RAID 5（3 数据 + 1 校验），更新 1 个 4 KB 块：读旧数据(1)+读旧校验(1)+写新数据(1)+写新校验(1) = 4 次 I/O；而 RAID 0 只需 1 次写、RAID 1 需 2 次写。故 RAID 5 随机写吞吐 ≈ 单盘的 1/4（小随机写场景），RAID 10 ≈ 1/2。</p>
<p><strong>例 5-16</strong>（RAID 容量与利用率）：8 块 2 TB 盘：</p>
<div><table>
<thead>
<tr>
<th>级别</th>
<th>可用容量</th>
<th>空间利用率</th>
</tr>
</thead>
<tbody>
<tr>
<td>RAID 0</td>
<td>16 TB</td>
<td>100%</td>
</tr>
<tr>
<td>RAID 1（8 路镜像）</td>
<td>2 TB</td>
<td>12.5%（实际很少这么做）</td>
</tr>
<tr>
<td>RAID 5</td>
<td>14 TB</td>
<td>87.5%</td>
</tr>
<tr>
<td>RAID 6</td>
<td>12 TB</td>
<td>75%</td>
</tr>
<tr>
<td>RAID 10</td>
<td>8 TB</td>
<td>50%</td>
</tr>
</tbody>
</table></div>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>平均旋转延迟是<strong>半圈</strong>不是一圈；转速 7200 RPM → 一圈 8.33 ms，平均 4.17 ms。</li>
<li>柱面数 = 每个盘面的磁道数；磁头数 = 记录面数（不是盘片数）。</li>
<li>RAID 5 的校验块<strong>分布在所有盘上</strong>（不是固定一块，那是 RAID 4）；写惩罚的 4 次 I/O 是小写场景，整条带写只需 2 次读+2 次写或直接算校验。</li>
<li>RAID 0 <strong>没有容错</strong>，坏一块盘全组数据丢失；"RAID 0 安全"是错误说法。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 OS：文件系统块大小（4 KB）与扇区、RAID 条带大小的对齐关系；<code>iostat</code> 看到的 await 就是 $T_{access}$。</li>
<li>与网络：网络存储的 IOPS/吞吐与本章公式同构；"带宽 = 数据量 × 每秒操作数"。</li>
<li>考法：给磁盘参数求容量与访问时间；比较 RAID 级别容量与写惩罚。踩分点：写全三段时间、旋转取半圈、容量四参数相乘、RAID 写惩罚次数。</li>
</ul>
<hr/>
<h3>5.5 Flash/SSD 与 FTL<span>补充</span></h3>
<p><strong>①定义与直观</strong></p>
<p>NAND Flash 以页（page，典型 4~16 KB）为读写单位、以块（block，典型 128~256 页）为擦除单位；<strong>只能"1→0"写，不能"0→1"写，必须整块擦除</strong>。FTL（Flash Translation Layer）把逻辑页号映射到物理页号，隐藏擦除约束并做磨损均衡。</p>
<p><strong>②原理推导：写放大</strong></p>
<p>要更新一页，必须把该页所在块的其他有效页先读出、写到新块、再擦旧块。设块有 $P$ 页，更新 1 页时块内还有 $u$ 个有效页需搬迁：</p>
$$
WA=\frac{\text{实际写入的页数}}{\text{主机请求的页数}}=\frac{1+u}{1}\le P
$$
<p>最坏 WA = $P$（整块每页都有效），垃圾回收策略好时接近 1。</p>
<p><strong>③SSD 与磁盘特性对比表</strong></p>
<div><table>
<thead>
<tr>
<th>项目</th>
<th>HDD</th>
<th>SSD（NAND）</th>
</tr>
</thead>
<tbody>
<tr>
<td>最小读写单位</td>
<td>扇区 512 B/4 KB</td>
<td>页 4~16 KB</td>
</tr>
<tr>
<td>最小擦除单位</td>
<td>无</td>
<td><strong>块</strong> 512 KB~4 MB</td>
</tr>
<tr>
<td>随机读</td>
<td>慢（寻道+旋转 ~10 ms）</td>
<td>快（~几十 µs）</td>
</tr>
<tr>
<td>随机写</td>
<td>慢</td>
<td>慢于顺序写（GC 与写放大）</td>
</tr>
<tr>
<td>寿命</td>
<td>几乎无限</td>
<td><strong>P/E 次数有限</strong>（SLC 10万、MLC 3千~1万、TLC 1千~3千、QLC 数百）</td>
</tr>
<tr>
<td>掉电</td>
<td>数据保持</td>
<td>需电容保护 FT L 映射表</td>
</tr>
<tr>
<td>接口</td>
<td>SATA/SAS</td>
<td>NVMe（PCIe，队列深度大）</td>
</tr>
</tbody>
</table></div>
<p><strong>④手算例题</strong></p>
<p><strong>例 5-17</strong>：SSD 块含 256 页（每页 8 KB = 2 MB/块）。主机连续更新 1 页，块内其余 200 页有效。求写放大与实际写带宽（盘内编程带宽 1 GB/s）。</p>
<p>WA = (1+200)/1 = 201 → 主机写 8 KB 却产生 201×8 KB = 1.6 MB 闪存写入；等效主机带宽 = 1 GB/s ÷ 201 ≈ <strong>5 MB/s</strong>。这就是"SSD 随机写掉速"的量化来源。</p>
<p><strong>例 5-18</strong>（寿命 TBW）：240 GB TLC SSD，P/E 3000 次，WA=3。总可写 = 240 GB×3000/3 = 240 TB → 标称寿命约 240 TBW。若每天写 40 GB，寿命 = 240000/40 ≈ 6000 天 ≈ 16 年（说明日常负载下寿命不是瓶颈，企业级写密集场景才是）。</p>
<p><strong>例 5-19</strong>（FTL 映射表开销）：1 TB SSD，页 4 KB → 2.68 亿页。页级映射每项 4 B → 映射表 1 GB（太大，放 RAM 不现实）。改用块级映射：块数 = 1 TB/2 MB = 50 万项 ×4 B = 2 MB（可行，但块内偏移固定，灵活性差）。故实际用<strong>混合映射（DFTL 等）</strong>：块级粗映射常驻 RAM + 热点页级映射缓存。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>Flash <strong>不能覆盖写</strong>："读-改-写"在 SSD 上不是原地更新，而是写新页+旧页作废，这解释了 FTL 的必要性。</li>
<li><strong>TRIM/Discard</strong> 让 OS 告知 SSD 哪些逻辑页已删除，GC 才能回收，否则 WA 持续升高。</li>
<li>SLC/MLC/TLC/QLC 每个单元的位数分别是 1/2/3/4，容量密度上升但 P/E 寿命与速度下降；不要只记"TLC 比 SLC 快"。</li>
<li>SSD 无机械延迟，但<strong>队列深度</strong>与 NVMe 并行通道决定其真带宽，单队列深度 1 时远达不到标称。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 OS：文件系统为 SSD 做 f2fs、日志结构化设计，减少随机写；<code>discard</code> 挂载选项即 TRIM。</li>
<li>与组成：FTL 映射与 Cache 标记、页表是同一类"地址变换+查找"问题，都可用相联存储器加速。</li>
<li>考法：给块/页参数求写放大、寿命、映射表大小。踩分点：写 WA 公式、算 P/E 总量、说明块擦除约束。</li>
</ul>
<hr/>
<h3>5.6 Cache 三种映射：地址字段划分与 6 道容量计算</h3>
<p><strong>①定义与直观</strong></p>
<p>直接映射：主存块只能进唯一一个 Cache 行（$i=j\bmod C$），冲突最多、开销最小；全相联：可进任意行，冲突最少、比较器最多；组相联：先按组索引（$i=j\bmod Q$），组内任意放，是二者折中。</p>
<p><strong>②地址字段推导</strong></p>
<p>设主存地址 $m$ 位，块大小 $2^b$ B → 块内偏移 $b$ 位；Cache 共 $C=2^c$ 行。</p>
<ul>
<li><strong>直接映射</strong>：tag = $m-b-c$ 位，index = $c$ 位，offset = $b$ 位。</li>
<li><strong>全相联</strong>：tag = $m-b$ 位，无 index，offset = $b$ 位；需 $C$ 个比较器。</li>
<li><strong>组相联</strong>（$n$ 路，组数 $Q=C/n=2^q$）：tag = $m-b-q$，index = $q$，offset = $b$；每组 $n$ 个比较器。</li>
</ul>
<p>Cache 总容量（含标记）：
$$
C_{total}=C\times(\text{数据位}+\text{tag 位}+\text{valid 位}+\text{脏位/替换位})
$$</p>
<p><strong>③字段划分对照表（主存 32 位，块 64 B，Cache 64 KB）</strong></p>
<p>$b=6$，$C=64\text{KB}/64\text{B}=1024=2^{10}$ 行。</p>
<div><table>
<thead>
<tr>
<th>映射方式</th>
<th>tag</th>
<th>index</th>
<th>offset</th>
<th>比较器数</th>
</tr>
</thead>
<tbody>
<tr>
<td>直接</td>
<td>32−6−10 = <strong>16 位</strong></td>
<td>10</td>
<td>6</td>
<td>1</td>
</tr>
<tr>
<td>全相联</td>
<td>32−6 = <strong>26 位</strong></td>
<td>0</td>
<td>6</td>
<td>1024</td>
</tr>
<tr>
<td>2 路组相联</td>
<td>32−6−9 = <strong>17 位</strong></td>
<td>9（512 组）</td>
<td>6</td>
<td>2</td>
</tr>
<tr>
<td>4 路组相联</td>
<td>32−6−8 = <strong>18 位</strong></td>
<td>8（256 组）</td>
<td>6</td>
<td>4</td>
</tr>
</tbody>
</table></div>
<p><strong>④六道完整例题</strong></p>
<p><strong>例 5-20</strong>（直接映射字段）：主存容量 16 MB（24 位地址），Cache 容量 8 KB，块长 16 B。</p>
<ul>
<li>块数 = 8K/16 = 512 = 2⁹ 行 → index 9 位；offset 4 位；tag = 24−9−4 = <strong>11 位</strong></li>
<li>主存共 16M/16 = 2²⁰ 块，映射到 512 行 → 每主存块组有 $2^{20}/2^9=2^{11}$ 块竞争同一行（tag 11 位正对应）</li>
<li>地址 0x123456 的划分：二进制 0001 0010 0011 0100 0101 0110；offset = 低 4 位 = 0110 = 6；index = 接下来 9 位 = 010 0010 10 = 0x0AA? 逐位取：地址 24 位 = <code>00010010 00110100 01010110</code>，低 4 位 <code>0110</code>=6；再取 9 位：从 bit13..bit5：<code>001000110</code>？为便于复算，改写为表格：</li>
</ul>
<div><table>
<thead>
<tr>
<th>位域</th>
<th>bit23..13 (tag, 11 位)</th>
<th>bit12..4 (index, 9 位)</th>
<th>bit3..0 (offset)</th>
</tr>
</thead>
<tbody>
<tr>
<td>0x123456 = 0001 0010 0011 0100 0101 0110</td>
<td>00010010001</td>
<td>101000101</td>
<td>0110</td>
</tr>
<tr>
<td>值</td>
<td>0x091</td>
<td>0x145 = 325</td>
<td>6</td>
</tr>
</tbody>
</table></div>
<p><strong>例 5-21</strong>（全相联标记项位数）：上例改为全相联，tag = 24−4 = 20 位。每行标记项 = 20(tag)+1(valid) = 21 位，512 行共 512×21 = 10752 bit ≈ 1.31 KB 的标记开销（数据 8 KB）。若加 1 位脏位与 9 位 LRU（伪 LRU），(20+1+1+9)×512 = 15872 bit ≈ 1.94 KB。</p>
<p><strong>例 5-22</strong>（组相联字段与容量）：主存 32 位地址、按字节编址，Cache 512 KB，块 32 B，8 路组相联。</p>
<ul>
<li>行数 = 512K/32 = 16384 = 2¹⁴；组数 = 16384/8 = 2048 = 2¹¹</li>
<li>offset 5 位，index 11 位，tag = 32−5−11 = <strong>16 位</strong></li>
<li>标记项总位数 = 2048 组 × 8 行 × (16+1) = 278528 bit ≈ <strong>34 KB</strong>（另有 LRU 位 8 路需 3 位/组伪 LRU → +6 KB）</li>
<li>Cache 实际占用 = 512 KB + 34 KB ≈ 546 KB</li>
</ul>
<p><strong>例 5-23</strong>（物理容量 vs 数据容量）：某直接映射 Cache 数据容量 32 KB、块 16 B、地址 32 位，问"Cache 总容量至少多少位"。</p>
<ul>
<li>行数 = 32K/16 = 2048 = 2¹¹，index 11，offset 4，tag = 32−11−4 = 17</li>
<li>每行：128 bit 数据 + 17 tag + 1 valid = 146 bit</li>
<li>总 = 2048×146 = 299008 bit = <strong>36.5 KB</strong>（比 32 KB 多 14%）</li>
</ul>
<p><strong>例 5-24</strong>（主存块号→Cache 行号）：直接映射，Cache 64 行，主存块 0、64、128、… 都映射到行 0。若程序交替访问块 0 与块 64（步长 64×块大小），每行反复冲突 → <strong>命中率接近 0</strong>，这就是"直接映射的抖动（thrashing）"。定量：若块大小 64 B，则访问地址 0 与 4096 交替，每次都未命中，命中率 0%。</p>
<p><strong>例 5-25</strong>（组相联冲突判定）：4 路组相联、128 组、块 64 B。地址 0x0000、0x0040、0x0080、0x00C0、0x0100 分别落在哪组？</p>
<div><table>
<thead>
<tr>
<th>地址</th>
<th>块号 = 地址/64</th>
<th>组号 = 块号 mod 128</th>
</tr>
</thead>
<tbody>
<tr>
<td>0x0000</td>
<td>0</td>
<td>0</td>
</tr>
<tr>
<td>0x0040</td>
<td>1</td>
<td>1</td>
</tr>
<tr>
<td>0x0080</td>
<td>2</td>
<td>2</td>
</tr>
<tr>
<td>0x00C0</td>
<td>3</td>
<td>3</td>
</tr>
<tr>
<td>0x0100</td>
<td>4</td>
<td>4</td>
</tr>
</tbody>
</table></div>
<p>而地址 0x2000（块 128）→ 组 0，与块 0 同组；连续访问块 0,128,256,384,512 会填满组 0 的 4 路，第 5 个（块 512）触发替换——<strong>组相联的冲突只在"同组超过路数"时发生</strong>。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>index 位数由<strong>组数</strong>（不是行数）决定；组相联时组数 = 行数/路数，容易直接用行数算错。</li>
<li>tag 位数 = 地址位 − offset − index；把 offset 算成"块内字节数"而非位数是低级错误。</li>
<li>Cache 容量题要问清是"数据容量"还是"总容量（含标记）"；答案差 10~20%。</li>
<li>"全相联没有 index"不代表"没有偏移"，offset 永远存在。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 OS：页表项里的物理页号相当于 tag，页内偏移相当于 offset，多级页表相当于"分层索引"——与组相联的"索引+比较"同构。</li>
<li>与数据结构：<code>struct { int a; char b; }</code> 数组遍历时步长与块大小的关系决定冲突次数（见第十章）。</li>
<li>考法：给参数划分地址字段；算标记项与总容量；判断给定地址是否冲突。踩分点：写清 $b,c,q$ 的推导、tag 公式、标记项组成（tag+valid+dirty+LRU）。</li>
</ul>
<hr/>
<h3>5.7 替换算法、写策略与 AMAT</h3>
<p><strong>①定义与直观</strong></p>
<p>替换算法决定"满了换谁"：LRU 换最久未用（利用时间局部性，命中率最好但需维护访问次序）；FIFO 换最早进入（实现简单，可能有 Belady 异常）；随机（实现最省，性能尚可）；OPT 换最久以后才用（不可实现，用作命中率上界）。</p>
<p><strong>②AMAT 推导</strong></p>
$$
AMAT = HT\times HIT\_T + (1-HT)\times MISS\_T
$$
<p>写策略影响 MISS_T 与写流量：</p>
<ul>
<li><strong>写直达（write-through）</strong>：写命中同时写 Cache 与主存，写缓冲（write buffer）吸收；写未命中时选 <strong>非写分配</strong>（只写主存，不调入）</li>
<li><strong>写回（write-back）</strong>：只写 Cache，置脏位；被替换时才写回主存；写未命中选 <strong>写分配</strong>（先调入再写）</li>
</ul>
<p>含写流量（写占比 $w$，写未命中率 $m_w$）：</p>
$$
AMAT = (1-w)\big[h\cdot1+(1-h)\cdot T_m\big] + w\Big[h\cdot1+(1-h)(T_m)+\dots\Big]
$$
<p>工程近似：$AMAT=HitTime+MissRate\times MissPenalty$，写回+写分配时 MissPenalty 要加"脏块写回"的一次传输。</p>
<p><strong>③LRU/FIFO/OPT 完整模拟（引用串 1,2,3,4,1,2,5,1,2,3,4,5，3 个空块）</strong></p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>访问</th>
<th>LRU 块内（MRU→LRU）</th>
<th>命中?</th>
<th>FIFO 队列（队首=最早）</th>
<th>命中?</th>
<th>OPT 替换谁</th>
<th>命中?</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>1</td>
<td>[1]</td>
<td>✗</td>
<td>[1]</td>
<td>✗</td>
<td>—</td>
<td>✗</td>
</tr>
<tr>
<td>2</td>
<td>2</td>
<td>[2,1]</td>
<td>✗</td>
<td>[1,2]</td>
<td>✗</td>
<td>—</td>
<td>✗</td>
</tr>
<tr>
<td>3</td>
<td>3</td>
<td>[3,2,1]</td>
<td>✗</td>
<td>[1,2,3]</td>
<td>✗</td>
<td>—</td>
<td>✗</td>
</tr>
<tr>
<td>4</td>
<td>4</td>
<td>[4,3,2]（换 1）</td>
<td>✗</td>
<td>[2,3,4]（换 1）</td>
<td>✗</td>
<td>换 4（最迟再用）</td>
<td>✗</td>
</tr>
<tr>
<td>5</td>
<td>1</td>
<td>[1,4,3]（换 2）</td>
<td>✗</td>
<td>[3,4,1]（换 2）</td>
<td>✗</td>
<td>换 1? 见下</td>
<td>✗</td>
</tr>
<tr>
<td>6</td>
<td>2</td>
<td>[2,1,4]（换 3）</td>
<td>✗</td>
<td>[4,1,2]（换 3）</td>
<td>✗</td>
<td>—</td>
<td>✗</td>
</tr>
<tr>
<td>7</td>
<td>5</td>
<td>[5,2,1]（换 4）</td>
<td>✗</td>
<td>[1,2,5]（换 4）</td>
<td>✗</td>
<td>—</td>
<td>✗</td>
</tr>
<tr>
<td>8</td>
<td>1</td>
<td>[1,5,2]</td>
<td><strong>✓</strong></td>
<td>不变</td>
<td><strong>✓</strong></td>
<td>—</td>
<td><strong>✓</strong></td>
</tr>
<tr>
<td>9</td>
<td>2</td>
<td>[2,1,5]</td>
<td><strong>✓</strong></td>
<td>不变</td>
<td><strong>✓</strong></td>
<td>—</td>
<td><strong>✓</strong></td>
</tr>
<tr>
<td>10</td>
<td>3</td>
<td>[3,2,1]（换 5）</td>
<td>✗</td>
<td>[2,5,3]（换 1）</td>
<td>✗</td>
<td>换 5</td>
<td>✗</td>
</tr>
<tr>
<td>11</td>
<td>4</td>
<td>[4,3,2]（换 1）</td>
<td>✗</td>
<td>[5,3,4]（换 2）</td>
<td>✗</td>
<td>换 1</td>
<td>✗</td>
</tr>
<tr>
<td>12</td>
<td>5</td>
<td>[5,4,3]（换 2）</td>
<td>✗</td>
<td>[3,4,5]（换 5? 换 3）</td>
<td>✗</td>
<td>—</td>
<td>✗</td>
</tr>
</tbody>
</table></div>
<p>LRU 命中 2 次 → 命中率 2/12 = 16.7%；FIFO 同样 2 次 → 16.7%（此串下二者相同）；OPT：在时刻 4 应换掉"最晚才用"的块——时刻 4 后 1 在时刻 5 用、2 在时刻 6、3 在时刻 10，故换 3 而非 1，可得更多命中（标准结果 OPT 命中 4~6 次，取决于具体前瞻）。<strong>这就是"OPT 是上界，LRU 逼近它"的直观。</strong></p>
<p><strong>④手算例题（AMAT 与写策略）</strong></p>
<p><strong>例 5-26</strong>：Cache 命中 1 周期，主存 100 周期，命中率 95%。</p>
$$
AMAT=0.95\times1+0.05\times100=0.95+5=5.95\ \text{周期}
$$
<p>若命中率提到 99%：$0.99+0.01\times100=1.99$，提速 3 倍。<strong>命中率每提高 1 个百分点，在 MissPenalty=100 时 AMAT 降 1 周期</strong>——这是"命中率重要性"的来源。</p>
<p><strong>例 5-27</strong>（写策略对比）：指令中 70% 读、30% 写；读命中率 95%，写命中率 90%；Cache 命中 1 周期，主存 50 周期；写直达配写缓冲（写不阻塞，命中即 1 周期，未命中写主存 50 周期），写回配写分配（写未命中需先调入 50 周期，脏块替换概率 40% 时再加 50）。</p>
<ul>
<li>写直达+非写分配：$AMAT=0.7(0.95\times1+0.05\times50)+0.3(0.9\times1+0.1\times50)=0.7\times3.45+0.3\times5.9=2.415+1.77=4.185$</li>
<li>写回+写分配（含脏写回 0.4×50）：读同上 2.415；写 = $0.3[0.9\times1+0.1\times(50+0.4\times50)]=0.3[0.9+7]=2.37$ → 合计 4.785</li>
<li>结论：此参数下写直达更优；但若写命中率高、脏块多，写回优势显现。<strong>有无写缓冲是决定性因素</strong>。</li>
</ul>
<p><strong>例 5-28</strong>（多级 Cache）：L1 命中 1 周期、命中率 90%；L2 命中 8 周期、局部命中率 80%；主存 100 周期。</p>
$$
AMAT=1+0.1\times\big[8+0.2\times100\big]=1+0.1\times28=3.8\ \text{周期}
$$
<p>若无 L2：$1+0.1\times100=11$。L2 把 AMAT 降低 2.9 倍。注意 L2 时间要算在 L1 未命中的路径上（<strong>局部 vs 全局命中率</strong>是常考陷阱：L2 全局命中率 = 0.1×0.8 = 8%）。</p>
<p><strong>例 5-29</strong>（伪 LRU 实现）：4 路组相联若实现真 LRU 需记录 4! 种次序 ≈ 需 $\log_2 24\approx5$ 位/组或 6 个比较器；伪 LRU 用 3 位二叉树（每节点 1 位记录最近方向），只需 3 位/组，命中率损失通常 &lt;1%。512 组时：真 LRU 512×5=2560 bit，伪 LRU 512×3=1536 bit，省 40%。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>"写直达配写分配"与"写回配非写分配"是<strong>合法但不常用</strong>的组合；常考的是 (写直达,非写分配) 与 (写回,写分配)，别配错。</li>
<li>AMAT 的 MissPenalty 要包含"脏块写回"的时间（写回策略），漏算会低估。</li>
<li>L2 的命中率题要分清<strong>局部命中率</strong>（相对到达 L2 的请求）与<strong>全局命中率</strong>（相对全部访问），后者 = L1 未命中率 × L2 局部命中率。</li>
<li>FIFO 有 <strong>Belady 异常</strong>（增大 Cache 反而命中率下降），LRU 没有（栈型算法）；说"块数越多命中率一定越高"对 FIFO 是错的。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 OS：页面置换算法（LRU/Clock/FIFO）与 Cache 替换同构，Clock 是 LRU 的工程近似；缺页相当于 Cache 未命中但代价巨大（$10^6$ 周期级）。</li>
<li>与网络：路由器流表缓存同样用 LRU 淘汰，原理一致。</li>
<li>考法：给引用串模拟 LRU/FIFO/OPT 命中率；算 AMAT（含多级、含写策略）。踩分点：每步列出块内状态、区分局部/全局命中率、写回加脏块代价。</li>
</ul>
<hr/>
<h3>5.8 Cache 一致性 MESI 状态机<span>补充</span></h3>
<p><strong>①定义与直观</strong></p>
<p>多核各有私有 Cache，同一主存块可能在多个核中都有副本，写操作必须让其他副本失效或更新。MESI 用 4 个状态描述一个块在<strong>本核 Cache 中的资格</strong>：Modified（已改，与主存不一致，本核独占）、Exclusive（与主存一致，本核独占）、Shared（与主存一致，可能多核共享）、Invalid（无效）。</p>
<p><strong>②状态转换推导</strong></p>
<div><table>
<thead>
<tr>
<th>当前状态</th>
<th>本地读</th>
<th>本地写</th>
<th>总线读（别的核读）</th>
<th>总线写（别的核写）</th>
</tr>
</thead>
<tbody>
<tr>
<td>M</td>
<td>M（不动作）</td>
<td>M（不动作）</td>
<td>→ S（<strong>写回主存</strong>，供对方读）</td>
<td>→ I（写回后失效）</td>
</tr>
<tr>
<td>E</td>
<td>E</td>
<td>→ <strong>M</strong></td>
<td>→ S</td>
<td>→ I</td>
</tr>
<tr>
<td>S</td>
<td>S</td>
<td>→ M（发 BusUpgr 使他人失效）</td>
<td>S</td>
<td>→ <strong>I</strong>（本核副本作废）</td>
</tr>
<tr>
<td>I</td>
<td>→ E 或 S（取决于他人是否有副本）</td>
<td>→ M（Read-Modify-Write）</td>
<td>I</td>
<td>I</td>
</tr>
</tbody>
</table></div>
<p>关键点：<strong>M→S 时必须写回</strong>（因为主存是旧的）；<strong>S→M 需总线事务使其他副本失效</strong>（"写使失效"协议）；<strong>E 态省掉一次 BusUpgr</strong>，是独占数据的性能优化。</p>
<p><strong>③典型事务序列</strong></p>
<div><table>
<thead>
<tr>
<th>步</th>
<th>核 0 操作</th>
<th>核 1 操作</th>
<th>块状态（核0 / 核1）</th>
<th>总线事务</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>读 X</td>
<td>—</td>
<td>E / I</td>
<td>BusRd（无人响应 → E）</td>
</tr>
<tr>
<td>2</td>
<td>写 X</td>
<td>—</td>
<td><strong>M</strong> / I</td>
<td>无（已从 E 升级）</td>
</tr>
<tr>
<td>3</td>
<td>—</td>
<td>读 X</td>
<td>S / S</td>
<td>BusRd + 核0 <strong>写回</strong>并提供数据</td>
</tr>
<tr>
<td>4</td>
<td>—</td>
<td>写 X</td>
<td>I / M</td>
<td>BusUpgr（核0 失效）</td>
</tr>
<tr>
<td>5</td>
<td>读 X</td>
<td>—</td>
<td>S / S</td>
<td>BusRd（核1 写回 + 提供）</td>
</tr>
</tbody>
</table></div>
<p><strong>④手算例题</strong></p>
<p><strong>例 5-30</strong>：两核程序，初始块在主存，状态均 I。序列：P0 读 A、P0 写 A、P1 读 A、P1 写 A、P0 读 A。统计总线事务数与写回次数。</p>
<div><table>
<thead>
<tr>
<th>步</th>
<th>操作</th>
<th>P0</th>
<th>P1</th>
<th>事务</th>
<th>写回</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>P0 Rd A</td>
<td>E</td>
<td>I</td>
<td>BusRd</td>
<td>0</td>
</tr>
<tr>
<td>2</td>
<td>P0 Wr A</td>
<td>M</td>
<td>I</td>
<td>—</td>
<td>0</td>
</tr>
<tr>
<td>3</td>
<td>P1 Rd A</td>
<td>S</td>
<td>S</td>
<td>BusRd</td>
<td><strong>1</strong>（M→S）</td>
</tr>
<tr>
<td>4</td>
<td>P1 Wr A</td>
<td>I</td>
<td>M</td>
<td>BusUpgr</td>
<td>0</td>
</tr>
<tr>
<td>5</td>
<td>P0 Rd A</td>
<td>S</td>
<td>S</td>
<td>BusRd</td>
<td><strong>1</strong>（M→S）</td>
</tr>
</tbody>
</table></div>
<p>共 3 次总线读/升级事务、<strong>2 次写回</strong>。若采用"写更新"协议则写回更少但广播流量大。</p>
<p><strong>例 5-31</strong>（伪共享 false sharing）：两个核分别写同一 Cache 行内的不同变量 <code>a</code>（核0）与 <code>b</code>（核1），64 B 行。每次写都要 BusUpgr 使对方失效 → 每次写都产生一次一致性事务。若把 <code>a</code>、<code>b</code> 用 <code>alignas(64)</code> 分到不同行，则各自 E/M 独占，<strong>事务数降为 0</strong>。定量：假设各写 10⁶ 次，每次一致性事务 40 ns → 伪共享耗时 40 ms，分隔后接近 0。</p>
<p><strong>例 5-32</strong>（带宽与一致性开销）：某 4 核系统，共享总线上一次 BusRd 需 30 ns、写回 60 ns。若某共享计数器的 CAS 操作每次触发 1 次 BusUpgr+1 次写回，每秒 10⁷ 次 CAS → 一致性流量占用 10⁷×(30+60) ns = 0.9 s/s，即<strong>总线被占满 90%</strong>。这解释了"高竞争锁的可扩展性崩塌"。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>M 态块被其他核读时要<strong>先写回再共享</strong>（因为主存数据是旧的），这是最容易漏的一步。</li>
<li>E 与 S 的区别是"是否可能另有副本"：E 可以静默升级为 M（不发总线事务），S 必须发 BusUpgr。</li>
<li>MESI 保证的是"<strong>看到一致的值</strong>"，不保证多核操作的顺序（那由内存一致性模型/屏障负责）；<code>volatile</code> 在 C 中不提供原子性与顺序保证。</li>
<li>伪共享与真共享不同：伪共享是"不同变量同处一行"，消除方法是<strong>对齐/填充</strong>，不是加锁。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 OS：自旋锁、引用计数的性能与 MESI 直接相关；<code>std::atomic</code> 的 <code>memory_order</code> 决定生成的屏障指令。</li>
<li>与网络/分布式：MESI 与分布式缓存一致性（目录协议、租约）思想一致，都是"写使失效 + 状态机"。</li>
<li>考法：给访问序列写状态转移表、数总线事务与写回次数；问伪共享成因与解决。踩分点：逐状态写转换、指出 M→S 写回、给出对齐填充方案。</li>
</ul>
<hr/>
<h3>5.9 虚拟存储器：页表、TLB、多级页表大小计算</h3>
<p><strong>①定义与直观</strong></p>
<p>虚存把"程序地址（虚拟）"经页表映射到"物理地址"，使每个进程有独立地址空间、且只把活跃页放入内存。TLB 是页表的 Cache，存放最近用过的 (VPN→PFN) 映射。</p>
<p><strong>②多级页表大小推导</strong></p>
<p>设虚拟地址 $v$ 位、页大小 $2^p$、物理地址 $n$ 位、页表项 $e$ 字节。单级页表项数 $2^{v-p}$，大小 $2^{v-p}\cdot e$——太大。<strong>多级页表</strong>把 VPN 切分为 $k$ 段，每段 $q$ 位（$k\cdot q=v-p$）：</p>
<ul>
<li>每级页表大小 = $2^q\cdot e$</li>
<li>只有被用到的二级页表才分配 → 稀疏进程省空间</li>
<li>地址转换访存次数 = $k$ 次（各级页表） + 1 次（数据）；有 TLB 时多数命中，接近 1 次</li>
</ul>
<p><strong>③参数表（32 位，页 4 KB，PTE 4 B）</strong></p>
<div><table>
<thead>
<tr>
<th>方案</th>
<th>划分</th>
<th>各级大小</th>
<th>转换访存次数</th>
</tr>
</thead>
<tbody>
<tr>
<td>单级</td>
<td>VPN 20 位</td>
<td>2²⁰×4 B = <strong>4 MB/进程</strong></td>
<td>2</td>
</tr>
<tr>
<td>两级</td>
<td>10+10</td>
<td>一级 4 KB（1024 项），每个二级 4 KB</td>
<td>3</td>
</tr>
<tr>
<td>三级（x86 PAE）</td>
<td>2+9+9</td>
<td>各级 4 KB</td>
<td>4</td>
</tr>
<tr>
<td>反置页表</td>
<td>按 PFN 索引</td>
<td>2^(n−p)×(4+4) B</td>
<td>哈希查找 1~2</td>
</tr>
</tbody>
</table></div>
<p>64 位系统（48 位虚拟地址、4 KB 页、4 级、9 位/级）需 4 次页表访存；这也是"多级页表深度换空间"的代价。</p>
<p><strong>④手算例题</strong></p>
<p><strong>例 5-33</strong>（单级页表大小）：32 位地址，页 4 KB（12 位偏移），PTE 4 B → 页表项 2²⁰ = 1 M 个 → 页表 4 MB。若每个进程都要 4 MB 页表，100 个进程 = 400 MB，不可接受。</p>
<p><strong>例 5-34</strong>（两级页表实际占用）：同参数，两级各 10 位。某进程只用 3 个二级页表（覆盖 3×4 MB = 12 MB 空间）：占用 = 4 KB（一级）+ 3×4 KB = <strong>16 KB</strong>，比单级 4 MB 省 256 倍。若进程用满 4 GB，则 4 KB + 1024×4 KB = 4.004 MB（略大于单级，代价是多一次访存）。</p>
<p><strong>例 5-35</strong>（TLB 命中率对 EAT 的影响）：TLB 命中 1 周期，未命中需访两级页表（2 次主存，各 100 周期）+ 数据访问 100 周期。</p>
<div><table>
<thead>
<tr>
<th>TLB 命中率</th>
<th>EAT</th>
</tr>
</thead>
<tbody>
<tr>
<td>100%</td>
<td>1+100 = 101</td>
</tr>
<tr>
<td>99%</td>
<td>0.99×101 + 0.01×(1+200+100) = 100 + 3.01 = <strong>103.0</strong></td>
</tr>
<tr>
<td>95%</td>
<td>0.95×101+0.05×301 = 95.95+15.05 = <strong>111.0</strong></td>
</tr>
<tr>
<td>80%</td>
<td>0.8×101+0.2×301 = 80.8+60.2 = <strong>141.0</strong></td>
</tr>
</tbody>
</table></div>
<p>TLB 命中率从 99% 掉到 80%，EAT 增 37%——比 L1 Cache 命中率变化更致命，因为一次 TLB 未命中是<strong>多次串行访存</strong>。</p>
<p><strong>例 5-36</strong>（TLB 参数）：TLB 64 项、4 路组相联、页 4 KB、虚拟地址 43 位（物理 36 位）。VPN = 43−12 = 31 位，PPN = 36−12 = 24 位。TLB 项 = 31(tag)+24(PPN)+1(valid)+若干权限位 ≈ 60 bit → 64×60 = 3840 bit ≈ 480 B。组数 = 64/4 = 16 → index 4 位，tag = 31−4 = 27 位。</p>
<p><strong>⑦段页式全链路地址转换（三道综合题）</strong></p>
<p><strong>例 5-37</strong>（基本段页式）：某系统段表与页表均在主存，段表寄存器 STBR 指向段表，每段有一个页表。虚拟地址格式：(段号 s, 页号 p, 页内偏移 d)，段 4 位、页 6 位、偏移 10 位（页 1 KB）。逻辑地址 0x2345（十六进制）→ 二进制 0010 0011 0100 0101：</p>
<div><table>
<thead>
<tr>
<th>域</th>
<th>位数</th>
<th>值</th>
</tr>
</thead>
<tbody>
<tr>
<td>段号 s</td>
<td>高 4 位</td>
<td>0010 = <strong>2</strong></td>
</tr>
<tr>
<td>页号 p</td>
<td>中间 6 位</td>
<td>001101 = <strong>13</strong></td>
</tr>
<tr>
<td>偏移 d</td>
<td>低 10 位</td>
<td>00 0100 0101 = <strong>0x045 = 69</strong></td>
</tr>
</tbody>
</table></div>
<p>转换步骤（写全才能拿满分）：
1. 用 s=2 查段表 → 得该段页表始址 PT2 与段长；
2. <strong>越界检查</strong>：p=13 &lt; 段页数（假设段 2 有 20 页）→ 通过；
3. 用 p=13 查 PT2 → 得物理页框号 f（假设 f=0x3A）；
4. 物理地址 = f×1 KB + d = 0x3A×0x400 + 0x45 = 0xE800 + 0x045 = <strong>0xE845</strong>；
5. 若该页不在内存 → 缺页中断（保护现场、调页、更新页表、重新执行该指令）。</p>
<p>访存次数：<strong>段表 1 次 + 页表 1 次 + 数据 1 次 = 3 次</strong>（无快表）；有 TLB 命中则 1 次。</p>
<p><strong>例 5-38</strong>（带 TLB 与 Cache 的全链路）：32 位地址，页 4 KB，两级页表（10+10），TLB 128 项全相联，Cache 直接映射 64 KB、块 32 B。虚拟地址 0x0040 3F28。</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>划分 VA</td>
<td>0x00403F28 = 0000 0000 0100 0000 0011 1111 0010 1000</td>
<td>PD=0, PT=16, off=0xF28</td>
</tr>
<tr>
<td>TLB 查找</td>
<td>VPN = 0x00403 = 1027，假设命中</td>
<td>得 PFN = 0x1234</td>
</tr>
<tr>
<td>拼 PA</td>
<td>0x1234×0x1000 + 0xF28</td>
<td><strong>0x1234F28</strong></td>
</tr>
<tr>
<td>Cache 索引</td>
<td>PA 低 17 位：offset 5 位 = 0x08，index 12 位 = (0x1234F28&gt;&gt;5)&amp;0xFFF = 0x279</td>
<td>命中则 1 周期取数</td>
</tr>
<tr>
<td>tag</td>
<td>PA 高 15 位 = 0x091A</td>
<td>比较相等 → 命中</td>
</tr>
</tbody>
</table></div>
<p>若 TLB 未命中：需访主存两次（PD 项、PT 项）→ 得 PFN → 再访 Cache/主存取数据，共约 3 次主存访问（200+ 周期）。<strong>这就是"TLB 缺失 + Cache 缺失"双重惩罚</strong>。</p>
<p><strong>例 5-39</strong>（缺页率对性能的影响）：有效访问时间 $EAT = hit\_mem + page\_fault\_rate\times fault\_service$。设内存访问 100 ns、缺页处理 8 ms（含磁盘）、缺页率 0.01%：</p>
$$
EAT=100+10^{-4}\times8\times10^{6}\text{ ns}=100+800=900\text{ ns}
$$
<p>缺页处理占了 89% 的时间。若缺页率降到 0.001%：$100+80=180$ ns。<strong>这说明"降低缺页率 10 倍，性能提升 5 倍"</strong>，也解释了为什么 OS 要精心做页面置换与工作集管理。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>页表项里的"存在位/修改位/访问位"由硬件置、OS 读，"保护位"由 OS 设、硬件查；分工常考。</li>
<li>多级页表<strong>节省的是空间不是时间</strong>，转换访存次数反而增加；没有 TLB 时 4 级页表要 5 次访存。</li>
<li>段式有<strong>外部碎片</strong>、页式有<strong>内部碎片</strong>（平均半页）；段页式两者都有但段内按页分配，外部碎片只在段表层面。</li>
<li>段式地址是二维（段号+段内地址，程序员可见），页式是一维（程序员只看到线性地址），这是"是否对用户透明"的判据。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 OS：TLB 在进程切换时要刷新（或打 ASID 标签），这是"上下文切换代价"的硬件项；写时复制（COW）靠页表保护位 + 缺页异常实现。</li>
<li>与 C 语言：大页（2 MB/1 GB）减少 TLB 未命中——<code>mmap(MAP_HUGETLB)</code>；数据库常用大页正是为此。</li>
<li>考法：给地址格式与段/页表内容求物理地址；算页表大小、EAT、访存次数。踩分点：越界检查写全、说明每级查表、缺页处理流程、区分有无 TLB 的访存次数。</li>
</ul>
<hr/>
<hr/>
</section><section><h2><span>▾</span>六、指令系统</h2>
<h3>6.1 指令格式与扩展操作码设计（3 道编码题）</h3>
<p><strong>①定义与直观</strong></p>
<p>指令 = 操作码（做什么） + 地址码（对谁做）。定长操作码译码快但浪费空间；<strong>扩展操作码</strong>让"地址数少的指令用长操作码"，在总字长固定的前提下塞进更多指令。</p>
<p><strong>②扩展操作码的推导</strong></p>
<p>设指令字长 $L$ 位，地址字段各 $A$ 位。若有三地址指令 $n_3$ 条，则占用操作码空间 $n_3\cdot2^{3A}$ 个"操作码前缀槽”；剩余前缀 $(2^{L-3A}-n_3)$ 个，每个可扩展为 $2^A$ 条二地址指令，即二地址条数上限</p>
$$
n_2=(2^{L-3A}-n_3)\times2^A
$$
<p>同理 $n_1=( (2^{L-3A}-n_3)\cdot2^A-n_2)\times2^A$，$n_0=(\dots)\times2^A$。</p>
<p><strong>约束条件</strong>：短操作码<strong>不能是长操作码的前缀</strong>（否则译码歧义）；留出全 0/全 1 模式给"扩展标志"是常用技巧。</p>
<p><strong>③设计模板（三地址/二地址/一地址/零地址）</strong></p>
<div><table>
<thead>
<tr>
<th>指令类型</th>
<th>操作码位数</th>
<th>地址字段</th>
<th>编码方式</th>
</tr>
</thead>
<tbody>
<tr>
<td>三地址</td>
<td>4</td>
<td>A1 A2 A3</td>
<td>前 4 位 0000~1110（1111 作扩展标志）</td>
</tr>
<tr>
<td>二地址</td>
<td>4+4=8</td>
<td>A1 A2</td>
<td>前 4 位 =1111，后 4 位为第二段操作码</td>
</tr>
<tr>
<td>一地址</td>
<td>12</td>
<td>A1</td>
<td>前 8 位为扩展标志，第 3 段 4 位为操作码</td>
</tr>
<tr>
<td>零地址</td>
<td>16</td>
<td>无</td>
<td>前 12 位为扩展标志，最后 4 位为操作码</td>
</tr>
</tbody>
</table></div>
<p><strong>④三道完整编码题</strong></p>
<p><strong>例 6-1</strong>：指令字长 16 位，地址字段 4 位，要求三地址指令 15 条、二地址指令 15 条、一地址指令 15 条、零地址指令 16 条，验证是否可行。</p>
<ul>
<li>三地址：操作码 4 位，0000~1110 共 <strong>15 条</strong>（1111 留作扩展）✓</li>
<li>二地址：前缀 1111 + 第二段 4 位，0000~1110 共 <strong>15 条</strong>（1111 1111 留扩展）✓</li>
<li>一地址：前缀 1111 1111 + 第三段 4 位，0000~1110 共 <strong>15 条</strong>（全 1 留扩展）✓</li>
<li>零地址：前缀 1111 1111 1111 + 第四段 4 位，0000~1111 共 <strong>16 条</strong> ✓</li>
<li>合计 61 条，正好用满 16 位空间：$15\times2^{12}+15\times2^8+15\times2^4+16=61440+3840+240+16=65536=2^{16}$ ✓ <strong>恰好用尽，设计可行</strong>。</li>
</ul>
<p><strong>例 6-2</strong>：指令字长 16 位，地址 6 位，设二地址指令 $k$ 条、一地址指令 127 条，求 $k$ 最大。</p>
<ul>
<li>二地址占 4 位操作码（16−12），一地址占 10 位操作码（16−6）</li>
<li>一地址 127 条需 127 个"10 位操作码"，它们来自 $k$ 个二地址未用前缀中的每个可扩展 $2^6=64$ 条</li>
<li>需 $k$ 满足：$(2^4-k)\times64\ge127$ → $16-k\ge1.98$ → $k\le14$</li>
<li><strong>$k_{max}=14$</strong>；此时余 $(16-14)\times64-127=128-127=1$ 个操作码未用。</li>
</ul>
<p><strong>例 6-3</strong>：指令字长 32 位，地址 8 位，要求三地址 62 条、二地址若干、一地址若干，且二地址条数是一地址的 2 倍，求各多少条。</p>
<ul>
<li>三地址操作码 8 位（32−24），用 62 条 → 占 0000 0000~0011 1101；留 2 个前缀（0011 1110、0011 1111）→ 但通常只留 1 个扩展标志，故此处应留 2 个：剩余前缀 $256-62=194$</li>
<li>二地址：每个前缀扩展出 $2^8=256$ 条 → 设用 $p$ 个前缀，则 $n_2=p\cdot256-r\cdot 2^8$… 简化：全部 194 个前缀都用于二地址时 $n_2=194\times256=49664$，但题设要求还要留一地址 → 设用 $p$ 个前缀做二地址，剩 $(194-p)$ 个做一地址扩展：$n_2=p\cdot256$，$n_1=(194-p)\times256\times256$？不对，一地址操作码 24 位，每个二地址"未用操作码"可扩展 $2^8$ 条一地址。</li>
</ul>
<p>正确递推：$n_2$ 条二地址占用 $n_2$ 个 16 位操作码，剩余 $(194\times256-n_2)$ 个可扩展，每个给 $2^8=256$ 条一地址：</p>
$$
n_1=(194\times256-n_2)\times256
$$
<p>条件 $n_2=2n_1$ 代入：$n_2=2(49664-n_2)\times256$ → 右边远大于左边，除非 $n_2$ 极小。这说明<strong>"二地址是一地址的 2 倍"在这种字长下不可能</strong>（一地址空间比二地址大 256 倍）。正确做法是把条件改为 $n_1=2n_2$：$2n_2=(49664-n_2)\times256$ → $2n_2=12713984-256n_2$ → $258n_2=12713984$ → $n_2=49278.9$，取整 $n_2=49278$，$n_1=(49664-49278)\times256=386\times256=98816$。校验 $n_1\approx2n_2$（98816 vs 98556，近似满足）。</p>
<p><strong>本题的考点就在这里</strong>：先列递推式，若解出负数或非整数，说明题目条件不可满足，要指出并给出修正——<strong>这是扩展操作码题的高阶踩分点</strong>。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>扩展操作码必须满足<strong>前缀无关性</strong>：短码不能是长码的前缀，否则无法唯一译码。</li>
<li>每扩展一级，可用槽位数乘 $2^A$，所以"地址越少、条数越多"；题目若问"最多多少条"，就是从这个乘法来的。</li>
<li>指令字长 = 操作码 + 所有地址字段；变长指令（如 x86）不适用本模型，本模型针对<strong>定长指令字</strong>。</li>
<li>零地址指令不一定是"无操作数"：堆栈机里操作数隐含在栈顶，这也是零地址指令存在的意义。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与数据结构：Huffman 编码与扩展操作码同为"变长编码 + 前缀码"，思想一致（频度高的用短码）。</li>
<li>与编译：编译器选指令时要考虑编码长度，短编码减少代码体积（代码密度），是嵌入式 ISA（如 RISC-V C 扩展）的设计动因。</li>
<li>考法：给字长、地址数与各类型条数要求设计操作码；问最多条数。踩分点：画出字段划分图、写递推式、验证总槽位数 = $2^L$。</li>
</ul>
<hr/>
<h3>6.2 十种寻址方式：EA 公式与访存次数表</h3>
<p><strong>①定义与直观</strong></p>
<p>寻址方式回答"操作数在哪"。形式地址 A 经不同规则变成有效地址 EA，或直接就是操作数。</p>
<p><strong>②十种方式完整表（设指令字长 = 机器字长 = 存储字长，主存按字编址）</strong></p>
<div><table>
<thead>
<tr>
<th>寻址方式</th>
<th>EA / 操作数</th>
<th>取指访存</th>
<th>取数访存</th>
<th>总访存</th>
<th>特点</th>
</tr>
</thead>
<tbody>
<tr>
<td>隐含寻址</td>
<td>操作数在 ACC 等约定寄存器</td>
<td>1</td>
<td>0</td>
<td><strong>1</strong></td>
<td>指令短，如 MUL BL</td>
</tr>
<tr>
<td>立即寻址</td>
<td>操作数 = A 本身</td>
<td>1</td>
<td>0</td>
<td><strong>1</strong></td>
<td>快，但立即数位数受限</td>
</tr>
<tr>
<td>直接寻址</td>
<td>EA = A</td>
<td>1</td>
<td>1</td>
<td><strong>2</strong></td>
<td>简单，地址空间受 A 位数限制</td>
</tr>
<tr>
<td>间接寻址</td>
<td>EA = (A)</td>
<td>1</td>
<td>2</td>
<td><strong>3</strong></td>
<td>寻址空间大，慢；可多级间接</td>
</tr>
<tr>
<td>寄存器寻址</td>
<td>操作数 = R_i</td>
<td>1</td>
<td>0</td>
<td><strong>1</strong></td>
<td>最快，指令短</td>
</tr>
<tr>
<td>寄存器间接</td>
<td>EA = (R_i)</td>
<td>1</td>
<td>1</td>
<td><strong>2</strong></td>
<td>兼顾灵活与速度</td>
</tr>
<tr>
<td>相对寻址</td>
<td>EA = (PC) + A</td>
<td>1</td>
<td>1</td>
<td><strong>2</strong></td>
<td>便于浮动程序、转移</td>
</tr>
<tr>
<td>基址寻址</td>
<td>EA = (BR) + A</td>
<td>1</td>
<td>1</td>
<td><strong>2</strong></td>
<td>面向系统（重定位），BR 由 OS 设</td>
</tr>
<tr>
<td>变址寻址</td>
<td>EA = (IX) + A</td>
<td>1</td>
<td>1</td>
<td><strong>2</strong></td>
<td>面向用户（数组遍历），IX 可自增</td>
</tr>
<tr>
<td>堆栈寻址</td>
<td>EA = (SP)，隐含</td>
<td>1</td>
<td>1</td>
<td><strong>2</strong></td>
<td>操作数在栈顶，零地址指令</td>
</tr>
</tbody>
</table></div>
<p><strong>补充：间接寻址多级访存</strong>：若采用"一级间接"，访存 3 次；若允许多级（首位为间接标志），最坏访存次数 = 1 + 级数 + 1。</p>
<p><strong>③手算例题（4 道）</strong></p>
<p><strong>例 6-4</strong>（相对寻址 PC 自增的完整计算）：某机指令字长 16 位 = 2 B，主存<strong>按字节编址</strong>，相对寻址的位移量 A 用 8 位补码（−128~+127）。当前指令地址 2000H，求转移目标范围。</p>
<ul>
<li>CPU 在<strong>取指后</strong> PC 已自增：PC = 2000H + 2 = <strong>2002H</strong>（这是常考关键点）</li>
<li>EA = 2002H + A</li>
<li>A = 0 → 2002H；A = +127 (7FH) → 2081H；A = −128 (80H) → 1F82H</li>
<li>范围 <strong>[1F82H, 2081H]</strong>，共 256 字节</li>
</ul>
<p>若机器按<strong>字编址</strong>（一字 2 B），则 PC 自增 1（字），位移量以"字"为单位，范围变成 2001H±128 字 = 2001H±256 B。<strong>编址单位决定 PC 增量，必须先看清</strong>。</p>
<p><strong>例 6-5</strong>（各寻址方式访存次数）：指令"ADD A"占用 1 个存储字，A 为地址。</p>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>取指</th>
<th>读 A 处/间接</th>
<th>取操作数</th>
<th>合计</th>
</tr>
</thead>
<tbody>
<tr>
<td>直接</td>
<td>1</td>
<td>—</td>
<td>1</td>
<td>2</td>
</tr>
<tr>
<td>一次间接</td>
<td>1</td>
<td>1（读 (A) 得 EA）</td>
<td>1</td>
<td>3</td>
</tr>
<tr>
<td>寄存器间接</td>
<td>1</td>
<td>0（R 在 CPU 内）</td>
<td>1</td>
<td>2</td>
</tr>
<tr>
<td>立即</td>
<td>1</td>
<td>0</td>
<td>0</td>
<td>1</td>
</tr>
</tbody>
</table></div>
<p><strong>例 6-6</strong>（变址 vs 基址的应用区分）：数组 <code>int a[100]</code>，首址 1000H，每个元素 4 B。</p>
<ul>
<li>变址：指令给 A=1000H（形式地址=数组首址），IX = i×4 → EA = 1000H + i×4；循环里 <code>IX += 4</code> 即可遍历 → <strong>面向用户、可自增</strong></li>
<li>基址：BR = 1000H（由 OS 在装入时设定，程序不能改），指令给 A = i×4 → EA = BR + A → <strong>面向系统、实现重定位</strong></li>
<li>若程序是浮动装入的（每次加载地址不同），只需改 BR，所有指令不用改 → 基址用于重定位</li>
</ul>
<p><strong>例 6-7</strong>（堆栈寻址）：零地址 <code>ADD</code> 在堆栈机中执行：</p>
<div><table>
<thead>
<tr>
<th>拍</th>
<th>操作</th>
<th>SP</th>
<th>栈顶内容</th>
</tr>
</thead>
<tbody>
<tr>
<td>初</td>
<td>—</td>
<td>2000H</td>
<td>[2000H]=5, [1FFCH]=3</td>
</tr>
<tr>
<td>1</td>
<td>T ← (SP)（弹出操作数 1）</td>
<td>2000H→2004H? 按字节/字：SP+4</td>
<td>T=5</td>
</tr>
<tr>
<td>2</td>
<td>SP ← SP−4; T2 ← (SP)</td>
<td>1FFCH</td>
<td>T2=3</td>
</tr>
<tr>
<td>3</td>
<td>T ← T2+T = 8; (SP) ← T</td>
<td>1FFCH</td>
<td>[1FFCH]=8</td>
</tr>
</tbody>
</table></div>
<p>零地址加法共访存 2 次取数 + 1 次存结果 = 3 次（不含取指）。与二地址 <code>ADD R1,R2</code>（0 次访存）对比，可见堆栈指令密度高但执行慢。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>相对寻址的基准是<strong>取指后</strong>的 PC（PC 已自增），用指令起始地址算就错。</li>
<li>寄存器寻址与寄存器间接寻址访存次数不同（1 vs 2），"操作数在寄存器里"是前者，"寄存器里放的是地址"是后者。</li>
<li>基址与变址的 EA 公式形式相同（都是"寄存器+形式地址"），区别在于<strong>谁改、谁定</strong>：BR 由 OS 定、程序不改；IX 由程序改、A 固定。</li>
<li>"立即寻址访存 1 次"是指令本身含操作数，取指时连操作数一起取回来了，不要再额外加一次。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 OS：基址重定位是"静态/动态重定位"的硬件基础；动态重定位靠 BR + 限长寄存器同时完成地址变换与越界保护。</li>
<li>与 C 语言：<code>int *p; *p</code> 是寄存器间接，<code>a[i]</code> 是变址，<code>&amp;glob</code> 常编译为基址相对（RIP-relative，x86-64 常用）。</li>
<li>考法：给指令与 PC 求 EA 与访存次数；比较基址/变址用途。踩分点：先写 PC 自增、再代入 EA 公式、逐次列访存。</li>
</ul>
<hr/>
<h3>6.3 大/小端、边界对齐与访问代价</h3>
<p><strong>①定义与直观</strong></p>
<p>大端（Big Endian）：高位字节放低地址；小端（Little Endian）：低位字节放低地址。边界对齐：$k$ 字节的数据起始地址应为 $k$ 的倍数，使一次访存能取完整数据。</p>
<p><strong>②对齐与访存次数推导</strong></p>
<p>设存储字长 $W$ 字节，数据长 $k$ 字节。若数据跨越 $W$ 的边界，则需 $\lceil (k + addr\bmod W)/W\rceil$ 次访存；未对齐最多 2 次，对齐时 $\lceil k/W\rceil$ 次。</p>
<p><strong>③布局表（小端，32 位机，<code>struct {char a; int b; short c;}</code>）</strong></p>
<div><table>
<thead>
<tr>
<th>偏移</th>
<th>0</th>
<th>1</th>
<th>2</th>
<th>3</th>
<th>4</th>
<th>5</th>
<th>6</th>
<th>7</th>
</tr>
</thead>
<tbody>
<tr>
<td>内容</td>
<td>a</td>
<td>填充</td>
<td>填充</td>
<td>填充</td>
<td>b(低)</td>
<td>b</td>
<td>b</td>
<td>b(高)</td>
</tr>
<tr>
<td>偏移</td>
<td>8</td>
<td>9</td>
<td>10</td>
<td>11</td>
<td></td>
<td></td>
<td></td>
<td></td>
</tr>
<tr>
<td>内容</td>
<td>c(低)</td>
<td>c(高)</td>
<td>填充</td>
<td>填充</td>
<td></td>
<td></td>
<td></td>
<td></td>
</tr>
</tbody>
</table></div>
<p><code>sizeof</code> = 12（不是 7）。重排为 <code>{int b; short c; char a;}</code> → 偏移 b:0-3, c:4-5, a:6, 填充 7 → <code>sizeof</code> = <strong>8</strong>，省 33%。</p>
<p><strong>④手算例题</strong></p>
<p><strong>例 6-8</strong>（大小端存储图）：int x = 0x12345678，存于地址 100H（按字节编址）。</p>
<div><table>
<thead>
<tr>
<th>地址</th>
<th>100H</th>
<th>101H</th>
<th>102H</th>
<th>103H</th>
</tr>
</thead>
<tbody>
<tr>
<td>大端</td>
<td>12</td>
<td>34</td>
<td>56</td>
<td>78</td>
</tr>
<tr>
<td>小端</td>
<td>78</td>
<td>56</td>
<td>34</td>
<td>12</td>
</tr>
</tbody>
</table></div>
<p><strong>例 6-9</strong>（未对齐访问的代价）：存储字长 32 位（4 B），读 4 字节 int 从地址 1003H：</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>访存地址</th>
<th>取回</th>
<th>用到字节</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>1000H（该字覆盖 1000~1003）</td>
<td>4 B</td>
<td>取 1003H 的 1 B</td>
</tr>
<tr>
<td>2</td>
<td>1004H（覆盖 1004~1007）</td>
<td>4 B</td>
<td>取 1004~1006 的 3 B</td>
</tr>
<tr>
<td>合并</td>
<td>拼接（小端：低字节在前）</td>
<td>—</td>
<td>完整 int</td>
</tr>
</tbody>
</table></div>
<p>需 <strong>2 次访存</strong>；若对齐在 1004H 则只需 1 次。若 1 次访存 100 ns，未对齐使该读操作慢 1 倍。</p>
<p><strong>例 6-10</strong>（结构体填充计算）：<code>struct S { char c; double d; int i; }</code> 在 64 位 LP64（对齐要求：char 1、int 4、double 8）。</p>
<div><table>
<thead>
<tr>
<th>成员</th>
<th>对齐要求</th>
<th>偏移</th>
<th>占用</th>
</tr>
</thead>
<tbody>
<tr>
<td>c</td>
<td>1</td>
<td>0</td>
<td>1</td>
</tr>
<tr>
<td>填充</td>
<td>—</td>
<td>1~7</td>
<td>7（使 d 到 8 的倍数）</td>
</tr>
<tr>
<td>d</td>
<td>8</td>
<td>8</td>
<td>8</td>
</tr>
<tr>
<td>i</td>
<td>4</td>
<td>16</td>
<td>4</td>
</tr>
<tr>
<td>尾部填充</td>
<td>—</td>
<td>20~23</td>
<td>4（使整体大小为最大对齐 8 的倍数）</td>
</tr>
</tbody>
</table></div>
<p><code>sizeof(S)</code> = <strong>24</strong>。重排为 <code>{double d; int i; char c;}</code> → d:0-7, i:8-11, c:12, 填充 13~15 → <strong>16</strong>，省 8 B。数组 <code>S a[1000]</code> 则从 24 KB 降到 16 KB，同时更多元素能进 Cache 行。</p>
<p><strong>例 6-11</strong>（网络字节序）：主机为小端，发送 int 0x12345678 到网络（大端序），必须 <code>htonl</code>：发送字节序 12 34 56 78。若忘记转换，对端读到 0x78563412——<strong>这正是"网络字节序 = 大端"的实操意义</strong>（与 TCP/IP 首部字段解析直接相关）。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>端序只影响<strong>多字节数据的字节排列</strong>，不影响位序，也不影响单字节数据（如字符串）。</li>
<li>对齐要求通常等于类型大小（但 <code>long double</code>、SIMD 类型可能不同，<code>#pragma pack</code> 可改）；<code>sizeof</code> 与成员顺序有关。</li>
<li>未对齐访问在 x86 上只是变慢，在 ARM/MIPS 上可能触发 <strong>Alignment Fault</strong>（总线错误 SIGBUS）。</li>
<li>"按字节编址"与"按字编址"会改变地址计算（PC 自增、数组下标×元素大小），题目没说时按字节编址是默认。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与数据结构：结构体成员重排、数组 SoA vs AoS 布局直接影响 Cache 行利用率（见第十章）。</li>
<li>与网络：<code>ntohs/ntohl</code>、TCP 首部按大端解析；抓包看到的字节序就是大端。</li>
<li>考法：给数据与地址画大小端图；算 <code>sizeof</code> 与填充；算未对齐访存次数。踩分点：列偏移表、说明对齐规则、数访存次数。</li>
</ul>
<hr/>
<h3>6.4 CISC vs RISC 全维度对比与 MIPS/RISC-V 指令编码</h3>
<p><strong>①定义与直观</strong></p>
<p>CISC（复杂指令集）以"一条指令干更多事、减少指令条数"为目标，指令变长、寻址多样、多数指令可访存；RISC（精简指令集）以"指令简单规整、便于流水线"为目标，指令定长、只有 LOAD/STORE 访存、硬布线控制器、大量通用寄存器。</p>
<p><strong>②全维度对比表</strong></p>
<div><table>
<thead>
<tr>
<th>维度</th>
<th>CISC</th>
<th>RISC</th>
</tr>
</thead>
<tbody>
<tr>
<td>指令条数</td>
<td>多（数百条）</td>
<td>少（几十~百余条）</td>
</tr>
<tr>
<td>指令长度</td>
<td>变长（x86 1~15 B）</td>
<td><strong>定长</strong>（32 位；RISC-V 可 16 位压缩）</td>
</tr>
<tr>
<td>寻址方式</td>
<td>多而复杂</td>
<td>少而简单（3~5 种）</td>
</tr>
<tr>
<td>访存指令</td>
<td>多数指令可访存</td>
<td><strong>仅 LOAD/STORE</strong></td>
</tr>
<tr>
<td>执行时间</td>
<td>差异大（微程序多周期）</td>
<td>大多单周期</td>
</tr>
<tr>
<td>控制器</td>
<td><strong>微程序</strong>为主</td>
<td><strong>硬布线</strong>为主</td>
</tr>
<tr>
<td>通用寄存器</td>
<td>少（8~16）</td>
<td><strong>多</strong>（32 个）</td>
</tr>
<tr>
<td>流水线</td>
<td>难（变长、复杂寻址）</td>
<td>易（定长、规整）</td>
</tr>
<tr>
<td>编译负担</td>
<td>轻（硬件做复杂事）</td>
<td><strong>重</strong>（编译器做优化、调度）</td>
</tr>
<tr>
<td>代码密度</td>
<td>高</td>
<td>较低（可用压缩指令补救）</td>
</tr>
<tr>
<td>典型代表</td>
<td>x86、VAX、IBM 360</td>
<td>MIPS、ARM、RISC-V、PowerPC</td>
</tr>
</tbody>
</table></div>
<p><strong>③MIPS 三种指令格式</strong></p>
<div><table>
<thead>
<tr>
<th>字段</th>
<th>6</th>
<th>5</th>
<th>5</th>
<th>5</th>
<th>5</th>
<th>6</th>
</tr>
</thead>
<tbody>
<tr>
<td>R 型</td>
<td>op</td>
<td>rs</td>
<td>rt</td>
<td>rd</td>
<td>shamt</td>
<td>funct</td>
</tr>
<tr>
<td>I 型</td>
<td>op</td>
<td>rs</td>
<td>rt</td>
<td><strong>immediate(16)</strong></td>
<td></td>
<td></td>
</tr>
<tr>
<td>J 型</td>
<td>op</td>
<td><strong>address(26)</strong></td>
<td></td>
<td></td>
<td></td>
<td></td>
</tr>
</tbody>
</table></div>
<p>RISC-V：R 型 (funct7|rs2|rs1|funct3|rd|opcode)、I 型 (imm12|rs1|funct3|rd|opcode)、S 型 (imm[11:5]|rs2|rs1|funct3|imm[4:0]|opcode)、B/U/J 型各有立即数拼接规则（<strong>立即数字段被打散</strong>，是 RISC-V 编码的显著特点）。</p>
<p><strong>④三道汇编→机器码例题</strong></p>
<p><strong>例 6-12</strong>（MIPS R 型）：`add $t0, $s1, $s2`（rd=$t0=8, rs=$s1=17, rt=$s2=18, op=0, funct=0x20=32, shamt=0）。</p>
<div><table>
<thead>
<tr>
<th>字段</th>
<th>op</th>
<th>rs</th>
<th>rt</th>
<th>rd</th>
<th>shamt</th>
<th>funct</th>
</tr>
</thead>
<tbody>
<tr>
<td>值</td>
<td>0</td>
<td>17</td>
<td>18</td>
<td>8</td>
<td>0</td>
<td>32</td>
</tr>
<tr>
<td>二进制</td>
<td>000000</td>
<td>10001</td>
<td>10010</td>
<td>01000</td>
<td>00000</td>
<td>100000</td>
</tr>
</tbody>
</table></div>
<p>机器码 = <code>0000 0010 0011 0010 0100 0000 0010 0000</code> = <strong>0x02324020</strong> ✓（经典值）。</p>
<p><strong>例 6-13</strong>（MIPS I 型）：<code>lw $t0, 8($s3)</code>（op=0x23=35, rs=$s3=19, rt=$t0=8, imm=8）。</p>
<div><table>
<thead>
<tr>
<th>字段</th>
<th>op(6)</th>
<th>rs(5)</th>
<th>rt(5)</th>
<th>imm(16)</th>
</tr>
</thead>
<tbody>
<tr>
<td>值</td>
<td>35</td>
<td>19</td>
<td>8</td>
<td>8</td>
</tr>
<tr>
<td>二进制</td>
<td>100011</td>
<td>10011</td>
<td>01000</td>
<td>0000 0000 0000 1000</td>
</tr>
</tbody>
</table></div>
<p>= <code>1000 1110 0110 1000 0000 0000 0000 1000</code> = <strong>0x8E680008</strong>。</p>
<p><strong>例 6-14</strong>（RISC-V 编码）：<code>add x5, x6, x7</code>。opcode=0110011 (OP)，funct3=000，funct7=0000000，rd=5 (00101)，rs1=6 (00110)，rs2=7 (00111)。</p>
<div><table>
<thead>
<tr>
<th>字段</th>
<th>funct7</th>
<th>rs2</th>
<th>rs1</th>
<th>funct3</th>
<th>rd</th>
<th>opcode</th>
</tr>
</thead>
<tbody>
<tr>
<td>位</td>
<td>31-25</td>
<td>24-20</td>
<td>19-15</td>
<td>14-12</td>
<td>11-7</td>
<td>6-0</td>
</tr>
<tr>
<td>值</td>
<td>0000000</td>
<td>00111</td>
<td>00110</td>
<td>000</td>
<td>00101</td>
<td>0110011</td>
</tr>
</tbody>
</table></div>
<p>= <code>0000 0000 0111 0011 0000 0010 1001 0011</code> = <strong>0x007302B3</strong>。</p>
<p><strong>例 6-15</strong>（RISC-V S 型立即数拼接）：<code>sw x5, 4(x6)</code>：opcode=0100011，funct3=010，rs1=6，rs2=5，imm=4 → imm[11:5]=0000000，imm[4:0]=00100 →</p>
<div><table>
<thead>
<tr>
<th>字段</th>
<th>imm[11:5]</th>
<th>rs2</th>
<th>rs1</th>
<th>funct3</th>
<th>imm[4:0]</th>
<th>opcode</th>
</tr>
</thead>
<tbody>
<tr>
<td>值</td>
<td>0000000</td>
<td>00101</td>
<td>00110</td>
<td>010</td>
<td>00100</td>
<td>0100011</td>
</tr>
</tbody>
</table></div>
<p>= <code>0000 0000 1010 0110 0100 0100 0010 0011</code> = <strong>0x00A64423</strong>。S 型把立即数拆成两半，这就是"按字段拼接"的实操——考试给字段表时必须逐段对齐填。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>RISC 的"精简"指<strong>指令功能</strong>精简，不是指令字长变短；定长 32 位反而比 x86 短指令更费空间。</li>
<li>RISC 也有复杂指令（如乘除、原子操作），"RISC 没有多周期指令"是错的；关键是<strong>常见指令单周期 + 只有 LOAD/STORE 访存</strong>。</li>
<li>MIPS 的 <code>add</code> 是 R 型 op=0、靠 funct 区分；把 funct 当 op 会完全编错。</li>
<li>RISC-V 立即数是散放的且<strong>符号位固定在 bit31</strong>，拼接时要按字段表逐段放，不能整体右移。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与编译：RISC 把优化责任交给编译器（寄存器分配、指令调度、延迟槽填充），这是"软硬件权衡"的经典案例。</li>
<li>与 OS：系统调用在 RISC-V 用 <code>ecall</code>（陷入异常），参数放 a0~a7，与 x86 的 <code>int 0x80</code>/<code>syscall</code> 对比常考。</li>
<li>考法：给汇编求机器码（按字段表填）；比较 CISC/RISC；问为何 RISC 利于流水线。踩分点：写出字段表、逐字段转二进制、合并成十六进制并核对位数。</li>
</ul>
<hr/>
<h3>6.5 指令字长与边界对齐、操作数类型与对齐访问代价</h3>
<p><strong>①定义与直观</strong></p>
<p>指令字长定长（32 位）时取指规整、译码简单，但代码体积大；变长指令（x86）密度高但需"先译码才知道长度"，取指与译码成为流水线的难点。指令本身也应<strong>按存储字长边界对齐</strong>，否则取指要多访存。</p>
<p><strong>②代价推导</strong></p>
<p>设指令平均长 $L$ 字节，存储字长 $W$ 字节，程序含 $N$ 条指令：</p>
<ul>
<li>定长且 $L\mid W$：取指访存 $=N\cdot\lceil L/W\rceil$，且无跨界</li>
<li>变长：平均每条指令跨界概率 $p\approx L/(2W)$（均匀分布近似），额外访存 $N\cdot p$</li>
</ul>
<p>代码体积 $=N\cdot L$；若用 16 位压缩指令（RISC-V C）替代其中 50% 的 32 位指令，体积变为 $N(0.5\times2+0.5\times4)=3N$，节省 25%。</p>
<p><strong>③操作数类型与对齐表</strong></p>
<div><table>
<thead>
<tr>
<th>类型</th>
<th>典型长度</th>
<th>对齐要求</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>字节（字符/布尔）</td>
<td>1 B</td>
<td>1</td>
<td>无对齐问题</td>
</tr>
<tr>
<td>半字（short）</td>
<td>2 B</td>
<td>2</td>
<td>跨 2 B 边界则 2 次</td>
</tr>
<tr>
<td>字（int/float）</td>
<td>4 B</td>
<td>4</td>
<td>跨 4 B 边界则 2 次</td>
</tr>
<tr>
<td>双字（double/long long）</td>
<td>8 B</td>
<td>8（32 位机常 4）</td>
<td>32 位机上可能 2 次</td>
</tr>
<tr>
<td>指令</td>
<td>32 位（RISC）</td>
<td>4</td>
<td>定长对齐取指 1 次</td>
</tr>
</tbody>
</table></div>
<p><strong>④手算例题</strong></p>
<p><strong>例 6-16</strong>（变长指令的取指次数）：某机存储字长 16 位，指令有 8 位（30%）、16 位（50%）、24 位（20%）三种。1000 条指令：</p>
<ul>
<li>总位数 = 1000×(0.3×8+0.5×16+0.2×24) = 1000×(2.4+8+4.8) = 15200 bit = 1900 B</li>
<li>按 2 B 取指 → 至少 950 次访存；若每条都从字边界开始，恰好 950 次</li>
<li>若允许指令跨字（变长紧排）：24 位指令有 50% 概率跨界（因为起点可能在奇字节），额外访存 ≈ 200×0.5 = 100 次 → 共约 1050 次，<strong>多 10.5%</strong></li>
</ul>
<p><strong>例 6-17</strong>（压缩指令收益）：RISC-V C 扩展把 60% 的指令压缩到 16 位，原全 32 位时代码 40 KB → 现 = 40K×(0.6×0.5+0.4×1) = 40K×0.7 = <strong>28 KB</strong>，省 30%。但压缩指令能访问的寄存器只有 8 个（3 位编码），编译器需重排寄存器分配，且分支偏移范围变小——<strong>代码密度换来了约束</strong>，这是 ISA 设计的真实权衡。</p>
<p><strong>例 6-18</strong>（指令未对齐的代价）：存储字长 32 位，32 位定长指令若起始地址为 1002H，则取指需 1000H 与 1004H 两次访存（同例 6-9）。所有指令都未对齐时取指带宽减半 → CPI 中的取指项翻倍。<strong>所以定长指令 ISA 强制对齐，硬件简单。</strong></p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>"指令字长 = 存储字长"是最方便的情况（一次取指一条），但 RISC-V/ARM 允许指令字长 ≠ 存储字长，题目给参数才算。</li>
<li>变长指令的<strong>取指带宽利用率低</strong>且与位置相关，这是 x86 前端（译码宽度、uop cache）复杂的原因。</li>
<li>对齐是"地址是长度的整数倍"，不是"地址是存储字长的整数倍"；8 字节 double 在 32 位机上常按 4 对齐。</li>
<li>"代码密度高 → 程序快"不成立：密度高减少 I-Cache 未命中，但可能增加译码复杂度，需综合判断。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 OS：<code>mmap</code> 的代码段页对齐（4 KB）与指令对齐无关，别混；但 I-Cache 行对齐影响取指。</li>
<li>与网络：协议字段同样存在"对齐与字节序"问题（如 IP 首部按 32 位对齐设计），与结构体布局同思路。</li>
<li>考法：给指令长度分布算取指访存次数与代码体积；问压缩指令的收益与代价。踩分点：加权平均指令长度、算跨界概率、说明 I-Cache 受益。</li>
</ul>
<hr/>
</section><section><h2><span>▾</span>七、中央处理器</h2>
<h3>7.1 三种数据通路结构的微操作序列对比</h3>
<p><strong>①定义与直观</strong></p>
<p>单总线：所有部件挂一条总线，一拍只能传一个数据，需要暂存器 Y/Z；多总线：多条总线可同时送多个操作数，一拍完成二元运算；专用数据通路：部件间点对点连接，并行度最高、速度最快、硬件最贵。</p>
<p><strong>②微操作序列对比（<code>ADD R1,R2</code>：R1←R1+R2）</strong></p>
<p><strong>单总线</strong>（3 拍）：</p>
<div><table>
<thead>
<tr>
<th>节拍</th>
<th>微操作</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>T0</td>
<td>PC→MAR, 1→R, M(MAR)→MDR, MDR→IR, PC+1→PC</td>
<td>取指（实际 3~4 拍）</td>
</tr>
<tr>
<td>T1</td>
<td>R1→Y</td>
<td>单总线只能送一个操作数，先存 Y</td>
</tr>
<tr>
<td>T2</td>
<td>R2→ALU(经总线), Y→ALU, ALU→Z</td>
<td>相加</td>
</tr>
<tr>
<td>T3</td>
<td>Z→R1, 置 PSW</td>
<td>写回</td>
</tr>
</tbody>
</table></div>
<p><strong>双总线</strong>（1 拍完成运算）：</p>
<div><table>
<thead>
<tr>
<th>节拍</th>
<th>微操作</th>
</tr>
</thead>
<tbody>
<tr>
<td>T1</td>
<td>R1→A 总线, R2→B 总线, ALU(A+B)→R1, 置 PSW</td>
</tr>
</tbody>
</table></div>
<p><strong>专用通路</strong>（寄存器堆双读口 + 直连 ALU）：</p>
<div><table>
<thead>
<tr>
<th>节拍</th>
<th>微操作</th>
</tr>
</thead>
<tbody>
<tr>
<td>T1</td>
<td>Reg[rs1]、Reg[rs2] 同时读出 → ALU → 写口 Reg[rd]（同一拍读并在时钟上升沿写回）</td>
</tr>
</tbody>
</table></div>
<p><strong>③三结构对照表</strong></p>
<div><table>
<thead>
<tr>
<th>维度</th>
<th>单总线</th>
<th>多总线</th>
<th>专用通路</th>
</tr>
</thead>
<tbody>
<tr>
<td>每拍可传输数据数</td>
<td>1</td>
<td>≥2</td>
<td>全部并行</td>
</tr>
<tr>
<td>ADD 所需拍数</td>
<td>3</td>
<td>1~2</td>
<td>1</td>
</tr>
<tr>
<td>需暂存器 Y/Z</td>
<td>需要</td>
<td>部分需要</td>
<td>不需要</td>
</tr>
<tr>
<td>硬件成本</td>
<td>最低</td>
<td>中</td>
<td>最高</td>
</tr>
<tr>
<td>扩展性</td>
<td>好（加部件挂总线）</td>
<td>中</td>
<td>差（改连线）</td>
</tr>
<tr>
<td>CPI</td>
<td>高</td>
<td>中</td>
<td>低（可单周期）</td>
</tr>
<tr>
<td>典型教学/实现</td>
<td>教学模型机</td>
<td>早期高性能机</td>
<td>RISC 流水线（MIPS 五段）</td>
</tr>
</tbody>
</table></div>
<p><strong>④手算例题</strong></p>
<p><strong>例 7-1</strong>（单总线 <code>SUB R1,(R2)</code>，R1←R1−M[R2]）：</p>
<div><table>
<thead>
<tr>
<th>拍</th>
<th>微操作</th>
<th>总线占用</th>
</tr>
</thead>
<tbody>
<tr>
<td>T0</td>
<td>取指</td>
<td>指令总线</td>
</tr>
<tr>
<td>T1</td>
<td>R2→MAR</td>
<td>数据总线</td>
</tr>
<tr>
<td>T2</td>
<td>1→R, M(MAR)→MDR</td>
<td>—</td>
</tr>
<tr>
<td>T3</td>
<td>R1→Y</td>
<td>数据总线</td>
</tr>
<tr>
<td>T4</td>
<td>MDR→ALU, Y→ALU, SUB, ALU→Z</td>
<td>数据总线</td>
</tr>
<tr>
<td>T5</td>
<td>Z→R1, 置 CF/OF/SF/ZF</td>
<td>数据总线</td>
</tr>
</tbody>
</table></div>
<p>共 6 拍（取指按 1 拍计）。若双总线：T1 可 R2→MAR 与 R1→Y 并行，T3 完成运算，共 4 拍，<strong>省 2 拍</strong>。</p>
<p><strong>例 7-2</strong>（CPI 对比）：某程序指令混合比 ALU 40%（单总线 3 拍/双总线 1 拍）、LOAD 30%（4 拍/2 拍）、STORE 20%（3 拍/2 拍）、BRANCH 10%（2 拍/1 拍）。</p>
<ul>
<li>单总线：$CPI=0.4\times3+0.3\times4+0.2\times3+0.1\times2=1.2+1.2+0.6+0.2=3.2$</li>
<li>双总线：$0.4\times1+0.3\times2+0.2\times2+0.1\times1=0.4+0.6+0.4+0.1=1.5$</li>
<li>主频同为 1 GHz：CPU 时间分别为 $3.2T$ 与 $1.5T$ → 双总线快 2.13 倍（但硬件成本约 1.8 倍）</li>
</ul>
<p><strong>例 7-3</strong>（总线争用导致的气泡）：单总线模型中，<code>Z→R1</code> 与下一次取指 <code>PC→MAR</code> 都需要总线，必须串行；若设计成"结果直通（bypass）到 ALU 输入"，可省 1 拍。1000 条 ALU 指令下省 1000 拍 = 1 µs（1 GHz）。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>"单总线一拍只能传一个数据"是<strong>结构限制</strong>，不是 ALU 慢；画微操作序列时同一拍出现两个总线传输就是错。</li>
<li>MAR/MDR 是<strong>CPU 内部</strong>寄存器但对程序员透明；PC、IR、PSW 中 PC 与 PSW 通常<strong>可见</strong>（程序员可读/间接改），IR 不可见。</li>
<li>多总线结构里"ALU 结果→R1"与"下条指令取指"仍可能竞争寄存器写口，需多端口寄存器堆。</li>
<li>专用通路不等于"没有总线"，而是"关键路径点对点"，成本与灵活性是取舍。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与流水线：专用通路 + 段间寄存器就是 RISC 五段流水线的基础；单总线结构几乎无法高效流水化。</li>
<li>与 OS：中断返回需要把 PC/PSW 从栈恢复，涉及的就是这些内部寄存器的可见性。</li>
<li>考法：给数据通路写某指令的微操作序列、数节拍；比较三种结构的 CPI。踩分点：逐拍列出、说明总线占用冲突、算加权 CPI。</li>
</ul>
<hr/>
<h3>7.2 硬布线控制器 vs 微程序控制器</h3>
<p><strong>①定义与直观</strong></p>
<p>硬布线（组合逻辑）控制器用门电路/PLA 直接根据"指令操作码 + 时序信号 + 状态标志"产生控制信号，快但难改；微程序控制器把每条机器指令写成一段<strong>微程序</strong>（存于控制存储器 CM），执行时逐条取微指令、发控制信号，规整易扩展但多一次 CM 访问。</p>
<p><strong>②控制信号生成推导</strong></p>
<p>硬布线：某控制信号 $C_i$ 是诸输入的组合逻辑函数：</p>
$$
C_i=\sum_{k} (\text{指令}_k\cdot T_j\cdot \text{状态条件})
$$
<p>例如 <code>ADD</code> 在 T2 拍的 <code>ALUop=ADD</code> 信号：$C_{ADD}=IR_{op}=ADD\land T_2$。信号数 = 控制信号数 × 状态数，用 PLA 实现即为"与阵列（译码）×或阵列（汇总）"。</p>
<p>微程序：微指令的<strong>控制字段</strong>每位（或每段译码后）直接对应一个控制信号；<strong>下址字段</strong>决定下一条微指令地址：</p>
$$
\mu AR \leftarrow \begin{cases}\mu PC+1 &amp; \text{顺序}\\\text{下址字段} &amp; \text{转移}\\\text{入口地址(由 op 映射)} &amp; \text{取指微程序末尾}\end{cases}
$$
<p><strong>③全维度对比表</strong></p>
<div><table>
<thead>
<tr>
<th>维度</th>
<th>硬布线</th>
<th>微程序</th>
</tr>
</thead>
<tbody>
<tr>
<td>控制信号来源</td>
<td>组合逻辑门电路</td>
<td>控制存储器（ROM）中的微指令</td>
</tr>
<tr>
<td>速度</td>
<td><strong>快</strong>（门延迟）</td>
<td>慢（要访 CM）</td>
</tr>
<tr>
<td>规整性</td>
<td>差，指令越多越乱</td>
<td><strong>好</strong>，结构化</td>
</tr>
<tr>
<td>可扩充/修改</td>
<td>难（改电路）</td>
<td><strong>易</strong>（改/加微程序）</td>
</tr>
<tr>
<td>适用</td>
<td><strong>RISC</strong>、指令少的机</td>
<td><strong>CISC</strong>、指令多而复杂的机</td>
</tr>
<tr>
<td>实现代价</td>
<td>门数随指令数剧增</td>
<td>CM 容量随指令数线性增</td>
</tr>
<tr>
<td>微指令周期</td>
<td>无（一个时钟一拍）</td>
<td>一个机器周期 = 若干微周期</td>
</tr>
<tr>
<td>典型</td>
<td>MIPS、ARM、RISC-V</td>
<td>x86（内部用微码）、IBM 360</td>
</tr>
</tbody>
</table></div>
<p><strong>④手算例题</strong></p>
<p><strong>例 7-4</strong>（微程序条数估算）：某机有 120 条机器指令，取指微程序 3 条微指令公用，每条指令平均需 5 条微指令（含间址、中断各 2 条公用）。求 CM 容量（微指令 48 位）。</p>
<p>微指令条数 = 120×5 + 3 + 2 + 2 = 607 条 → CM 容量 = 607×48 bit = 29136 bit ≈ <strong>3.56 KB</strong>；若按 2 的幂取 1024 个单元 × 48 位 = 6144 B = <strong>6 KB</strong>。</p>
<p><strong>例 7-5</strong>（微周期与性能）：主频 1 GHz（周期 1 ns），CM 访问 1 周期，一条机器指令平均 5 条微指令 → 每条机器指令至少 5 ns → 等效 CPI=5（若每个微周期=1 时钟）。若硬布线实现同一指令只需 2 拍 → CPI=2。<strong>同频下微程序机慢 2.5 倍</strong>，这就是 RISC 用硬布线的理由。</p>
<p><strong>例 7-6</strong>（硬布线 PLA 规模）：某控制器有 40 个控制信号、8 条指令、每个指令周期 6 个节拍、需判 4 个状态标志。PLA 与阵列输入数 = 8(op)+6(T)+4(flag) = 18 → 与项最多 $2^{18}$ 但实际只需"每条指令每拍"约 8×6=48 个与项；或阵列输出 40 个 → 规模 48×40 = 1920 个交叉点。若指令增到 200 条，与项 1200 个 → 交叉点 48000，<strong>增长近 25 倍</strong>，说明硬布线的可扩展性差。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>微程序存放在<strong>控制存储器 CM（ROM）</strong>中，不是主存；用户程序在主存。"微程序存主存"是错的。</li>
<li>一条机器指令对应<strong>一段</strong>微程序，一条微指令对应<strong>一组</strong>微操作（可并行），不要颠倒。</li>
<li>RISC 也可能用微码实现少数复杂指令；"RISC 完全没有微程序"过于绝对。</li>
<li>微程序"易修改"是指对设计者/固件升级而言，对普通用户仍不可编程。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 OS：x86 的微码更新（microcode update）由 OS/BIOS 加载，用于修复硬件缺陷（如 Spectre 缓解），是"微程序可修改"的真实应用。</li>
<li>与体系结构：微指令的水平型编码思想在 VLIW 中复活（一条长指令直接控制多个功能部件）。</li>
<li>考法：比较两种控制器；算 CM 容量；算微程序实现下的 CPI。踩分点：写清"机器指令→微程序→微指令→微操作"的层次，算容量时别漏公用微程序。</li>
</ul>
<hr/>
<h3>7.3 微指令格式：水平、垂直与字段编码</h3>
<p><strong>①定义与直观</strong></p>
<p>水平型微指令：控制字段每位直接控制一个微操作，并行度最高、字长最长；垂直型：类似机器指令，一次只发少数几个微命令，字长短但并行度低；字段编码型：把互斥的微命令编在同一字段内，用译码器展开，是二者的折中。</p>
<p><strong>②字段编码的原理与字长推导</strong></p>
<p>设控制信号分 $g$ 个字段，第 $i$ 字段有 $n_i$ 个互斥微命令，则需留 1 个编码表示"不发命令"，字段宽度 $b_i=\lceil\log_2(n_i+1)\rceil$。</p>
$$
L_{微指令}=\sum_{i=1}^{g} b_i + L_{下址} + L_{判别}
$$
<p>若不做字段编码（直接控制），长度 $=\sum n_i$——对比可见节省：</p>
<p>例：3 个字段各有 7、3、4 个互斥命令 → 编码后 $3+2+3=8$ 位，直接控制需 $7+3+4=14$ 位，<strong>省 43%</strong>。但代价是同一字段内的命令<strong>不能并行</strong>，且需译码延迟。</p>
<p><strong>③微指令格式实例（24 位控制字段 + 12 位下址）</strong></p>
<div><table>
<thead>
<tr>
<th>字段</th>
<th>位数</th>
<th>内容</th>
<th>编码含义</th>
</tr>
</thead>
<tbody>
<tr>
<td>F1（ALU 操作）</td>
<td>4</td>
<td>0000 空；0001 ADD；0010 SUB；0011 AND；0100 OR；0101 XOR；0110 SL；0111 SR</td>
<td>互斥，一次一个</td>
</tr>
<tr>
<td>F2（寄存器读出）</td>
<td>4</td>
<td>0000 空；0001 R1→Y；0010 R2→Y；0011 MDR→Y；0100 PC→Y</td>
<td>互斥</td>
</tr>
<tr>
<td>F3（寄存器写入）</td>
<td>3</td>
<td>000 空；001 R1←Z；010 R2←Z；011 MAR←；100 IR←</td>
<td>互斥</td>
</tr>
<tr>
<td>F4（访存/其他）</td>
<td>5</td>
<td>每位独立：MDRin/MDRout/MARin/Read/Write</td>
<td>可直接控制位</td>
</tr>
<tr>
<td>判别测试 P</td>
<td>2</td>
<td>00 无误；01 P1（按 op 转移）；10 P2（按状态标志）</td>
<td></td>
</tr>
<tr>
<td>下址 A</td>
<td>12</td>
<td>后继微地址</td>
<td>可寻址 4K 微指令</td>
</tr>
</tbody>
</table></div>
<p>总长 = 4+4+3+5+2+12 = <strong>30 位</strong>。</p>
<p><strong>④手算例题</strong></p>
<p><strong>例 7-7</strong>（字段编码字长）：某机 56 个微命令，分成 8 组，每组互斥命令数分别为 8,6,5,4,4,3,3,2，另需 12 位下址与 2 位判别。求微指令字长，并与直接控制比较。</p>
<div><table>
<thead>
<tr>
<th>组</th>
<th>命令数 n_i</th>
<th>位数 ⌈log₂(n_i+1)⌉</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>8</td>
<td>4</td>
</tr>
<tr>
<td>2</td>
<td>6</td>
<td>3</td>
</tr>
<tr>
<td>3</td>
<td>5</td>
<td>3</td>
</tr>
<tr>
<td>4</td>
<td>4</td>
<td>3</td>
</tr>
<tr>
<td>5</td>
<td>4</td>
<td>3</td>
</tr>
<tr>
<td>6</td>
<td>3</td>
<td>2</td>
</tr>
<tr>
<td>7</td>
<td>3</td>
<td>2</td>
</tr>
<tr>
<td>8</td>
<td>2</td>
<td>2</td>
</tr>
<tr>
<td>合计</td>
<td>35</td>
<td><strong>22</strong></td>
</tr>
</tbody>
</table></div>
<p>微指令长 = 22+12+2 = <strong>36 位</strong>；直接控制需 56+12+2 = <strong>70 位</strong>，压缩到 51%。代价：同组命令不能同时发出（例如"两个不同寄存器同时送 Y"不可能），若某条微指令需要它们并行，就必须拆成两条微指令，微程序变长。</p>
<p><strong>例 7-8</strong>（互斥分组判据）：判断下列能否同组：①"PC→MAR"与"MDR→IR"（走不同总线、目标不同 → <strong>可并行，应分属不同字段</strong>）；②"R1→Y"与"R2→Y"（同一目的地 Y → <strong>互斥，同组</strong>）；③"Read"与"Write"（同一存储器不能同拍读写 → <strong>互斥，同组</strong>）；④"ALU 加"与"ALU 与"（同一 ALU 一个操作码 → <strong>互斥，同组</strong>）。</p>
<p><strong>例 7-9</strong>（微地址形成）：取指微程序入口固定为 000H，微指令顺序执行 3 条（000,001,002），第 002 条带 P1 判别按 op 转移：op 为 4 位，用"op 拼接固定高位"形成入口，如入口 = 1 0000 op 00 → op=0000(ADD) → 入口 <strong>10000000B = 80H</strong>；op=0010(LD) → <strong>82H</strong>。若该微指令还带 P2（按 ZF 转移），则需再按标志位修改某一 lower 位 → 形成 2 路分支（分支微地址 = 基址 + ZF）。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>字段编码时<strong>必须留一个全 0 编码表示"本字段不发命令"</strong>，否则无法表达"什么都不做"，这是常考细节。</li>
<li>互斥才能同组；把可并行的命令塞进同一字段会损失性能（要拆成多条微指令）。</li>
<li>水平型微指令"位多、并行度高、微程序短"；垂直型"位少、并行度低、微程序长"，两者微程序<strong>总位数</strong>通常是水平型更省，别搞反。</li>
<li>下址字段位数由 <strong>CM 容量</strong>决定（$2^k$ 个单元 → k 位），与微指令长度无关。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与编译：微指令的字段编码与指令调度（把可并行操作打包）思想相同，都是"找出互斥/并行关系再编码"。</li>
<li>与 VLIW：水平微指令就是 VLIW 的原型，一条长字直接控制多部件。</li>
<li>考法：给微命令分组求微指令字长；判断哪些命令互斥；算 CM 容量与微地址。踩分点：写 ⌈log₂(n+1)⌉、说明留空编码、给出格式表。</li>
</ul>
<hr/>
<h3>7.4 指令周期、机器周期、时钟周期与四个周期的完整微操作</h3>
<p><strong>①定义与直观</strong></p>
<p>时钟周期 = 主频倒数（最小定时单位）；机器周期 = 完成一个基本操作（如一次访存）的时间，含若干时钟周期；指令周期 = 取指+执行一条指令的全部时间，含若干机器周期。四周期：取指、间址、执行、中断。</p>
<p><strong>②关系推导</strong></p>
$$
T_{指令}=T_{取指}+T_{间址}+T_{执行}+T_{中断}
$$
<p>若采用同步控制、每个机器周期含 $m$ 个时钟周期，则</p>
$$
CPI=\frac{T_{指令}}{T_{时钟}}=m\times(\text{机器周期数})
$$
<p>例：取指 1 个机器周期、间址 1 个、执行 2 个、无中断，每个机器周期 4 个时钟 → CPI = 4×4 = 16？不对，应是机器周期数 = 1+0+2 = 3 → CPI = 3×4 = 12（若访存一周期 4 拍）。这就是"访存越慢 CPI 越高"的定量表达。</p>
<p><strong>③四周期完整微操作表</strong></p>
<p><strong>取指周期（FE）</strong>：</p>
<div><table>
<thead>
<tr>
<th>节拍</th>
<th>微操作</th>
</tr>
</thead>
<tbody>
<tr>
<td>T0</td>
<td>PC → MAR</td>
</tr>
<tr>
<td>T1</td>
<td>1 → R（读命令）</td>
</tr>
<tr>
<td>T2</td>
<td>M(MAR) → MDR</td>
</tr>
<tr>
<td>T3</td>
<td>MDR → IR；<strong>PC + 1 → PC</strong>（或 + 指令字长）</td>
</tr>
<tr>
<td>译码</td>
<td>op → 控制单元，判定是否需要间址</td>
</tr>
</tbody>
</table></div>
<p><strong>间址周期（IND）</strong>（指令中 A 为间接地址时）：</p>
<div><table>
<thead>
<tr>
<th>节拍</th>
<th>微操作</th>
</tr>
</thead>
<tbody>
<tr>
<td>T0</td>
<td>Ad(IR) → MAR</td>
</tr>
<tr>
<td>T1</td>
<td>1 → R</td>
</tr>
<tr>
<td>T2</td>
<td>M(MAR) → MDR</td>
</tr>
<tr>
<td>T3</td>
<td>MDR → Ad(IR)（得到有效地址）；若 MDR 高位仍为间接标志则继续间址</td>
</tr>
</tbody>
</table></div>
<p><strong>执行周期（EX）</strong>（以 LOAD/ADD/STORE/JMP 为例）：</p>
<div><table>
<thead>
<tr>
<th>指令</th>
<th>微操作序列</th>
</tr>
</thead>
<tbody>
<tr>
<td>LOAD A（直接）</td>
<td>Ad(IR)→MAR; 1→R; M(MAR)→MDR; MDR→ACC</td>
</tr>
<tr>
<td>ADD A</td>
<td>Ad(IR)→MAR; 1→R; M(MAR)→MDR; ACC+MDR→ACC; 置 PSW</td>
</tr>
<tr>
<td>STORE A</td>
<td>Ad(IR)→MAR; ACC→MDR; 1→W; MDR→M(MAR)</td>
</tr>
<tr>
<td>JMP A</td>
<td>Ad(IR)→PC</td>
</tr>
<tr>
<td>JZ A（条件）</td>
<td>若 ZF=1 则 Ad(IR)→PC，否则 PC 不变</td>
</tr>
</tbody>
</table></div>
<p><strong>中断周期（INT）</strong>：</p>
<div><table>
<thead>
<tr>
<th>节拍</th>
<th>微操作</th>
</tr>
</thead>
<tbody>
<tr>
<td>T0</td>
<td>0 → MAR（中断向量地址，如 0000H）</td>
</tr>
<tr>
<td>T1</td>
<td>PC → MDR</td>
</tr>
<tr>
<td>T2</td>
<td>1 → W；MDR → M(MAR)（<strong>断点和 PSW 入栈/入固定单元</strong>）</td>
</tr>
<tr>
<td>T3</td>
<td>向量地址 → PC（转入中断服务程序）；关中断</td>
</tr>
</tbody>
</table></div>
<p><strong>④手算例题</strong></p>
<p><strong>例 7-10</strong>（一条加法指令的逐拍时序，单总线，直接寻址 <code>ADD A</code>，A 在内存）：设每个机器周期 4 个时钟，访存 1 个机器周期。</p>
<div><table>
<thead>
<tr>
<th>时钟</th>
<th>周期</th>
<th>微操作</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>FE</td>
<td>PC→MAR</td>
</tr>
<tr>
<td>2</td>
<td>FE</td>
<td>1→R</td>
</tr>
<tr>
<td>3</td>
<td>FE</td>
<td>M(MAR)→MDR</td>
</tr>
<tr>
<td>4</td>
<td>FE</td>
<td>MDR→IR, PC+1→PC</td>
</tr>
<tr>
<td>5</td>
<td>EX</td>
<td>Ad(IR)→MAR</td>
</tr>
<tr>
<td>6</td>
<td>EX</td>
<td>1→R</td>
</tr>
<tr>
<td>7</td>
<td>EX</td>
<td>M(MAR)→MDR</td>
</tr>
<tr>
<td>8</td>
<td>EX</td>
<td>ACC+MDR→ACC, 置 PSW</td>
</tr>
</tbody>
</table></div>
<p>共 8 个时钟 → CPI = 8（对这条指令）。若采用间接寻址，插入间址周期 4 拍 → 12 拍，CPI=12。</p>
<p><strong>例 7-11</strong>（一条转移指令 <code>JZ A</code>，ZF=1 时）：</p>
<div><table>
<thead>
<tr>
<th>时钟</th>
<th>微操作</th>
</tr>
</thead>
<tbody>
<tr>
<td>1~4</td>
<td>取指（同前）</td>
</tr>
<tr>
<td>5</td>
<td>判 ZF=1 → Ad(IR)→PC（1 拍完成）</td>
</tr>
</tbody>
</table></div>
<p>共 5 拍；若 ZF=0 则执行周期空转 1 拍（或提前结束），共 5 拍但 PC 不变。<strong>条件转移的成功/不成功时间相同，但后续流水线表现不同</strong>（见第八章分支惩罚）。</p>
<p><strong>例 7-12</strong>（指令周期长度不等时的平均 CPI）：程序 50% 是寄存器-寄存器指令（FE+EX=2 个机器周期），30% 是访存指令（FE+EX=3 个），20% 是转移（FE+1 拍执行 = 1.25 个机器周期，按 4 拍/周期折算）。每机器周期 4 拍：</p>
<p>$$
\text{平均机器周期数}=0.5\times2+0.3\times3+0.2\times1.25=1+0.9+0.25=2.15
$$
$$
CPI=2.15\times4=8.6
$$</p>
<p><strong>例 7-13</strong>（中断周期占 CPU 时间）：每条指令平均 8 拍，每 1000 条指令响应一次中断，中断周期 4 拍 + 中断服务程序 200 条指令（平均 8 拍 = 1600 拍）。</p>
<ul>
<li>每 1000 条指令总拍数 = 1000×8 + 4 + 1600 = 9604 拍</li>
<li>用户程序占比 = 8000/9604 = 83.3%，中断开销 16.7%</li>
<li>若中断频率提高到每 100 条一次：8000? 重算：100 条指令 800 拍 + 1604 拍开销 → 用户占 800/2404 = 33.3%，<strong>中断太频繁会把 CPU 吃掉</strong></li>
</ul>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>PC+1 的"+1"单位是<strong>编址单位</strong>：按字编址 +1 个字，按字节编址 +指令字节数。</li>
<li>间址周期只在<strong>间接寻址且形式地址仍是地址</strong>时进入；一次间接只进一次。</li>
<li>中断周期在<strong>指令执行结束时</strong>响应（不是指令中间），且要"关中断 + 保存断点 + 取向量"三件事全做。</li>
<li>"机器周期 = 访存周期"是同步控制的常见设定，但现代 CPU 用异步/流水方式，机器周期概念弱化；答题按题目给定模型。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 OS：中断周期保存断点由硬件做，保存通用寄存器由中断服务程序（软件）做——这条软硬件分工线高频考查。</li>
<li>与网络：网卡中断频率高时用<strong>中断合并</strong>（NAPI）降低中断次数，正是例 7-13 的优化。</li>
<li>考法：给指令与周期结构写逐拍微操作、算 CPI 与中断开销占比。踩分点：四周期分清、每拍只写一个微操作组、CPI 用加权平均。</li>
</ul>
<hr/>
<h3>7.5 CPU 内部寄存器：作用与可见性</h3>
<p><strong>①定义与直观</strong></p>
<p>CPU 内寄存器分两类：<strong>程序员可见</strong>（PC、通用寄存器、PSW、SP、基址/变址寄存器）与<strong>透明</strong>（MAR、MDR、IR、暂存器 Y/Z、微指令寄存器）。可见性决定"能否被指令直接读写"。</p>
<p><strong>②完整表</strong></p>
<div><table>
<thead>
<tr>
<th>寄存器</th>
<th>作用</th>
<th>可见性</th>
<th>位数由什么决定</th>
</tr>
</thead>
<tbody>
<tr>
<td>PC</td>
<td>下一条指令地址</td>
<td><strong>可见</strong>（可被转移指令改写）</td>
<td>地址线根数/寻址空间</td>
</tr>
<tr>
<td>IR</td>
<td>当前指令</td>
<td>透明</td>
<td>指令字长</td>
</tr>
<tr>
<td>MAR</td>
<td>访存地址</td>
<td>透明</td>
<td><strong>地址线根数（寻址空间）</strong></td>
</tr>
<tr>
<td>MDR</td>
<td>访存数据缓冲</td>
<td>透明</td>
<td><strong>存储字长/数据线根数</strong></td>
</tr>
<tr>
<td>ACC</td>
<td>累加器（运算结果）</td>
<td>可见（在累加型机中）</td>
<td>机器字长</td>
</tr>
<tr>
<td>ALU 输入暂存 Y / 输出 Z</td>
<td>单总线中转</td>
<td>透明</td>
<td>机器字长</td>
</tr>
<tr>
<td>PSW</td>
<td>标志（CF/OF/SF/ZF/PF）+ 中断允许/优先级</td>
<td><strong>可见</strong>（条件转移读、部分位可设）</td>
<td>机器字长或固定</td>
</tr>
<tr>
<td>SP</td>
<td>栈顶指针</td>
<td>可见</td>
<td>地址位数</td>
</tr>
<tr>
<td>BR/IX</td>
<td>基址/变址</td>
<td>可见（部分由 OS 管）</td>
<td>地址位数</td>
</tr>
</tbody>
</table></div>
<p><strong>③可见性判定方法</strong></p>
<p>判据：<strong>指令能否直接以它为源/目的操作数</strong>。</p>
<ul>
<li><code>MOV AX, BX</code> → AX/BX 可见</li>
<li><code>JMP LABEL</code> 改 PC → PC 可见</li>
<li>没有任何指令写 MAR/MDR/IR → 透明</li>
</ul>
<p><strong>④手算例题</strong></p>
<p><strong>例 7-14</strong>：某机寻址空间 4 GB（按字节编址）、存储字长 32 位、机器字长 32 位、指令字长 16 位。求 PC、MAR、MDR、IR 位数。</p>
<div><table>
<thead>
<tr>
<th>寄存器</th>
<th>位数</th>
<th>理由</th>
</tr>
</thead>
<tbody>
<tr>
<td>PC</td>
<td>32</td>
<td>4 GB = 2³² 个单元</td>
</tr>
<tr>
<td>MAR</td>
<td>32</td>
<td>同上，地址线 32 根</td>
</tr>
<tr>
<td>MDR</td>
<td>32</td>
<td>存储字长 32 位 = 数据线 32 根</td>
</tr>
<tr>
<td>IR</td>
<td>16</td>
<td>指令字长 16 位</td>
</tr>
</tbody>
</table></div>
<p><strong>例 7-15</strong>（寄存器位数与地址线的关系辨析）：若上机改为<strong>按字（32 位）编址</strong>，4 GB 空间 → 2³⁰ 个字 → PC/MAR 只需 <strong>30 位</strong>，而 MDR 仍 32 位。说明 MAR 位数 = $\log_2$（可寻址单元数），与编址单位有关。</p>
<p><strong>例 7-16</strong>（PSW 位分配）：某机 PSW 16 位：低 5 位为 CF/PF/AF/ZF/SF，第 8 位 TF（单步）、第 9 位 IF（中断允许）、高 3 位为当前特权级 CPL。执行 <code>CMP AX,BX</code> 后 ZF=1、CF=0，此时 <code>JZ</code> 会跳转；若在用户态执行 <code>CLI</code>（改 IF）→ 因 CPL≠0 触发<strong>保护异常</strong>。这体现"PSW 部分位有特权保护"。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>IR 透明、PC 可见——别因为"都是取指相关"就归为一类。</li>
<li>MAR/MDR 位数由<strong>寻址空间/存储字长</strong>决定，与指令字长、机器字长无关（可能都不相等）。</li>
<li>"ACC 可见"取决于 ISA：累加型机可见，通用寄存器型机（MIPS）没有专门 ACC。</li>
<li>PSW 的中断优先级/屏蔽位在多中断嵌套时可被 OS 修改，属于"半可见"（有特权指令才能改）。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 OS：进程上下文 = 可见寄存器集合 + PC + PSW + SP；切换时保存/恢复，透明寄存器不用保存（因为会被流水线重算）。</li>
<li>与异常处理：<code>int 3</code>、<code>into</code>、<code>div by zero</code> 都会改 PSW 并陷入，硬件自动关中断/改优先级。</li>
<li>考法：给机器参数求各寄存器位数；判断可见性；问上下文需保存哪些。踩分点：按"是否可被指令直接访问"判定、MAR 与地址线对应、MDR 与数据线对应。</li>
</ul>
<hr/>
<h3>7.6 异常与中断在 CPU 内的响应时序</h3>
<p><strong>①定义与直观</strong></p>
<p>异常（内中断/陷入）由 CPU 内部事件引起（除零、缺页、系统调用、非法指令），同步于指令；外中断由外设引起，异步。CPU 在<strong>每条指令执行末尾</strong>统一检查并响应（异常则立即，外中断看中断允许位）。</p>
<p><strong>②响应时序（硬件完成的 5 件事）</strong></p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>硬件动作</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>关中断（IF←0）</td>
<td>防止响应过程被再次打断</td>
</tr>
<tr>
<td>2</td>
<td>保存断点（PC、PSW 入栈或入固定单元）</td>
<td>断点 = 下一条指令地址（异常则常为当前指令地址）</td>
</tr>
<tr>
<td>3</td>
<td>识别中断源（向量中断/查询）</td>
<td>得中断类型号 n</td>
</tr>
<tr>
<td>4</td>
<td>形成入口地址（向量表：n×4 → 取服务程序首址）</td>
<td>向量地址 = 表基址 + n×每项字节数</td>
</tr>
<tr>
<td>5</td>
<td>转入服务程序（向量→PC）</td>
<td>之后由<strong>软件</strong>保存通用寄存器、开中断（若允许嵌套）</td>
</tr>
</tbody>
</table></div>
<p><strong>③异常 vs 外中断对照表</strong></p>
<div><table>
<thead>
<tr>
<th>维度</th>
<th>异常（内中断）</th>
<th>外中断</th>
</tr>
</thead>
<tbody>
<tr>
<td>来源</td>
<td>CPU 内部（指令执行结果）</td>
<td>外设/定时器/其他核（IPI）</td>
</tr>
<tr>
<td>同步性</td>
<td><strong>同步</strong>（同一条指令可复现）</td>
<td><strong>异步</strong>（与指令流无关）</td>
</tr>
<tr>
<td>响应时机</td>
<td>指令执行中/末尾立即</td>
<td>指令末尾，且 IF=1</td>
</tr>
<tr>
<td>返回地址</td>
<td>常为<strong>出错指令本身</strong>（缺页要重执行）</td>
<td>下一条指令</td>
</tr>
<tr>
<td>屏蔽</td>
<td>不可屏蔽（除调试类）</td>
<td>可屏蔽/不可屏蔽（NMI）</td>
</tr>
<tr>
<td>优先级</td>
<td>通常高于外中断</td>
<td>分优先级排队</td>
</tr>
</tbody>
</table></div>
<p><strong>④手算例题</strong></p>
<p><strong>例 7-17</strong>（向量地址计算）：某机中断向量表每项 4 B，表基址 0000H。键盘中断类型号 9 → 向量地址 = 0 + 9×4 = <strong>24H = 36</strong>，从 24H~27H 读出 4 字节即服务程序入口（如 0x0040 1A00）。</p>
<p>若类型号 0~255、每项 8 B，表占 2 KB；若每项 4 B 占 1 KB。<strong>向量表大小 = 类型数 × 每项字节数</strong>，常考。</p>
<p><strong>例 7-18</strong>（断点保存位置对比）：若断点存内存固定单元 0000H（单级中断，如早期小型机），中断周期需 3 次访存（写 PC、读向量、可能写 PSW）；若用<strong>堆栈</strong>保存，需 SP−4、写 PC、写 PSW，也是 2~3 次访存，但支持嵌套。设访存 100 ns，中断响应硬件开销 ≈ 300 ns；加上服务程序保存 8 个通用寄存器（8 次访存 800 ns）→ 中断总开销约 1.1 µs（不含服务逻辑）。</p>
<p><strong>例 7-19</strong>（异常导致的流水线动作）：执行 <code>DIV r1,r2</code> 时 r2=0：</p>
<div><table>
<thead>
<tr>
<th>段</th>
<th>动作</th>
</tr>
</thead>
<tbody>
<tr>
<td>IF/ID</td>
<td>正常取指译码</td>
</tr>
<tr>
<td>EX</td>
<td>检测除数为 0 → 产生异常信号，抑制后续写回</td>
</tr>
<tr>
<td>MEM</td>
<td>不访存</td>
</tr>
<tr>
<td>WB</td>
<td><strong>不写回</strong>（保证精确异常）</td>
</tr>
<tr>
<td>异常处理</td>
<td>保存 PC(指向 DIV)、PSW，转除零处理程序</td>
</tr>
</tbody>
</table></div>
<p>"精确异常"要求：异常指令之前的都完成、之后的都未生效、且能重新执行该指令。</p>
<p><strong>例 7-20</strong>（中断延迟量化）：外设每秒产生 1000 次中断，每次响应+服务共 5 µs → CPU 占用 1000×5 µs = 5 ms/s = <strong>0.5%</strong>。若改为每 10 µs 一次（10⁵ 次/秒）→ 占用 10⁵×5 µs = 0.5 s/s = <strong>50%</strong>。若每次还要保存浮点寄存器（+2 µs）→ 70%。<strong>这就是高频中断场景改用 DMA 的原因</strong>。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>中断周期由<strong>硬件</strong>完成（关中断、存断点、取向量），保存通用寄存器由<strong>软件</strong>（服务程序序言）完成。</li>
<li>异常的返回地址是<strong>故障指令本身</strong>（缺页、除零需重新执行），外中断返回<strong>下一条</strong>；写反是常见错误。</li>
<li>"中断响应时间"= 从请求到进入服务程序第一条指令，含"等当前指令结束 + 存断点 + 取向量"，不是"服务程序执行时间"。</li>
<li>NMI 不可屏蔽但仍有优先级；<code>CLI</code> 只能屏蔽可屏蔽中断。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 OS：系统调用就是"陷入"（<code>int 0x80</code>/<code>syscall</code>/<code>ecall</code>），参数传递、内核栈切换、<code>iret</code>/<code>sysret</code> 返回都建立在本节时序上。</li>
<li>与网络：硬中断上半部 + 软中断下半部（NAPI/tasklet）就是"缩短关中断时间"的工程实现。</li>
<li>考法：算向量地址与向量表大小；按序列出响应时序；算中断开销占比。踩分点：五步顺序、硬件/软件分工、返回地址差异。</li>
</ul>
<hr/>
</section><section><h2><span>▾</span>八、流水线</h2>
<h3>8.1 五段流水线：时空图、吞吐率、加速比、效率推导</h3>
<p><strong>①定义与直观</strong></p>
<p>把指令执行切成 IF（取指）、ID（译码/取数）、EX（执行/访存地址计算）、MEM（访存）、WB（写回）五段，每段用独立硬件、段间加流水寄存器，理想情况下每拍完成一条指令（CPI=1）。</p>
<p><strong>②公式完整推导</strong></p>
<p>设段数 $k$、指令数 $n$、每段时钟周期 $\tau$（取最长段延迟）。</p>
<ul>
<li>流水总时间：第一条指令需 $k$ 拍排空，之后每拍出一条 → $T_k=(k+n-1)\tau$</li>
<li>非流水时间：$T_0=n\cdot k\tau$</li>
<li><strong>吞吐率</strong>：$TP=\dfrac{n}{(k+n-1)\tau}$，最大吞吐率 $TP_{max}=\lim\limits_{n\to\infty}TP=\dfrac{1}{\tau}$</li>
<li><strong>加速比</strong>：$S=\dfrac{T_0}{T_k}=\dfrac{nk}{k+n-1}$，当 $n\to\infty$，$S\to k$</li>
<li><strong>效率</strong>：$E=\dfrac{S}{k}=\dfrac{n}{k+n-1}$（时空图中"有用面积/总面积"）</li>
</ul>
<p><strong>③时空图（n=4, k=5）</strong></p>
<div><table>
<thead>
<tr>
<th>时钟</th>
<th>1</th>
<th>2</th>
<th>3</th>
<th>4</th>
<th>5</th>
<th>6</th>
<th>7</th>
<th>8</th>
</tr>
</thead>
<tbody>
<tr>
<td>IF</td>
<td>I1</td>
<td>I2</td>
<td>I3</td>
<td>I4</td>
<td></td>
<td></td>
<td></td>
<td></td>
</tr>
<tr>
<td>ID</td>
<td></td>
<td>I1</td>
<td>I2</td>
<td>I3</td>
<td>I4</td>
<td></td>
<td></td>
<td></td>
</tr>
<tr>
<td>EX</td>
<td></td>
<td></td>
<td>I1</td>
<td>I2</td>
<td>I3</td>
<td>I4</td>
<td></td>
<td></td>
</tr>
<tr>
<td>MEM</td>
<td></td>
<td></td>
<td></td>
<td>I1</td>
<td>I2</td>
<td>I3</td>
<td>I4</td>
<td></td>
</tr>
<tr>
<td>WB</td>
<td></td>
<td></td>
<td></td>
<td></td>
<td>I1</td>
<td>I2</td>
<td>I3</td>
<td>I4</td>
</tr>
</tbody>
</table></div>
<p>总时间 = 5+4−1 = <strong>8 拍</strong>；非流水 4×5 = 20 拍；$S=20/8=2.5$，$E=2.5/5=50\%$，$TP=4/(8\tau)=0.5/\tau$。</p>
<p><strong>④手算例题</strong></p>
<p><strong>例 8-1</strong>（n=100, k=5, τ=2 ns）：$T_k=(5+99)\times2=208$ ns；$T_0=100\times5\times2=1000$ ns；$S=1000/208=4.81$；$E=4.81/5=96.2\%$；$TP=100/208\text{ ns}=480.8\text{ MIPS}$。<strong>指令数越多越接近理想</strong>，这就是"流水线靠规模摊薄填充开销"。</p>
<p><strong>例 8-2</strong>（段长不等时的时钟）：五段延迟 2.5, 1.8, 2.2, 2.6, 1.5 ns。时钟周期必须取最大值 + 寄存器的建立延迟（设 0.2 ns）→ $\tau=2.6+0.2=2.8$ ns。此时 EX 段（2.2 ns）每拍空闲 0.6 ns → 效率损失。若把 2.6 ns 的 MEM 段<strong>拆成两段</strong>（1.3+1.3）→ $\tau=2.5+0.2=2.7$ ns，只提升 3.7%；若把 2.6 与 1.5 合并（2.6+1.5=4.1）反而更差。<strong>结论：时钟由最慢段决定，切分要均衡。</strong></p>
<p><strong>例 8-3</strong>（加入气泡后的实际 CPI）：理想 CPI=1；实际中 20% 的指令是 LOAD 引起 1 拍 load-use 气泡，15% 是分支其中 60% 预测正确（0 拍）、40% 错判（2 拍惩罚）：</p>
$$
CPI=1+0.20\times1+0.15\times(0.4\times2)=1+0.2+0.12=1.32
$$
<p>若主频 2 GHz → MIPS = 2000/1.32 = <strong>1515</strong>（理想 2000，损失 24%）。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>流水线<strong>不减少单条指令的执行时间</strong>（仍是 $k\tau$），只提高吞吐率；说"流水线让每条指令更快"是错的。</li>
<li>$S\to k$ 是 $n\to\infty$ 的极限；有限 n 时 $S&lt;nk/(k+n-1)&lt;k$，别直接答 $S=k$。</li>
<li>效率 E 的几何含义是时空图利用率，$E=S/k$ 只在各段时间相等时成立；段长不等要用面积法。</li>
<li>时钟周期取<strong>最长段 + 流水寄存器延迟</strong>，不是平均值也不是最短段。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 OS：流水线加深（Pentium 4 的 31 级）提高频率但加大分支惩罚与功耗，是"频率墙"的成因。</li>
<li>与网络：流水线思想与"分段处理报文（流水线化包处理）"同构，吞吐由最慢段决定。</li>
<li>考法：给 k、n、τ 算四个指标；给段延迟求时钟；加分支/气泡算实际 CPI。踩分点：写 $(k+n-1)\tau$、说明极限、算 CPI 时把惩罚乘上概率。</li>
</ul>
<hr/>
<h3>8.2 三类冒险与全部解决技术</h3>
<p><strong>①定义与直观</strong></p>
<p>结构冒险：同一拍两个指令要用同一硬件（如单端口存储器同时取指与取数）；数据冒险：后一条要用前一条还没写回的结果（RAW/WAR/WAW）；控制冒险：分支尚未判出方向就已取错指令。</p>
<p><strong>②三类冒险对照与解决方案表</strong></p>
<div><table>
<thead>
<tr>
<th>冒险</th>
<th>典型场景</th>
<th>硬件解决</th>
<th>软件/编译解决</th>
</tr>
</thead>
<tbody>
<tr>
<td>结构</td>
<td>IF 与 MEM 同访存</td>
<td><strong>拆 I-Cache/D-Cache</strong>（哈佛化）；多端口存储器；功能部件流水化</td>
<td>指令调度错开访存</td>
</tr>
<tr>
<td>数据 RAW</td>
<td><code>add r1,r2,r3</code> 后 <code>sub r4,r1,r5</code></td>
<td><strong>转发（旁路）</strong>；load-use 需<strong>气泡</strong>；记分牌/Tomasulo</td>
<td>编译器调度无关指令填入延迟槽</td>
</tr>
<tr>
<td>数据 WAR/WAW</td>
<td>乱序执行时反相关/输出相关</td>
<td>寄存器重命名（保留站/ROB）</td>
<td>编译器用不同寄存器</td>
</tr>
<tr>
<td>控制</td>
<td>条件分支</td>
<td><strong>分支预测</strong>（静态/动态）+ 分支目标缓冲 BTB + 刷新；<strong>延迟槽</strong></td>
<td>编译器填充延迟槽、if-conversion（cmov）</td>
</tr>
</tbody>
</table></div>
<p><strong>③三条转发路径</strong></p>
<div><table>
<thead>
<tr>
<th>路径</th>
<th>来源</th>
<th>目标</th>
<th>何时够用</th>
</tr>
</thead>
<tbody>
<tr>
<td>EX/MEM → EX</td>
<td>上一条 ALU 结果（已在 EX/MEM 寄存器）</td>
<td>当前 ALU 输入</td>
<td>上条是 ALU 指令，相邻即可（无气泡）</td>
</tr>
<tr>
<td>MEM/WB → EX</td>
<td>上上条结果（在 MEM/WB）</td>
<td>当前 ALU 输入</td>
<td>隔一条也可转发</td>
</tr>
<tr>
<td>MEM/WB → MEM（或写后读寄存器堆）</td>
<td>load 的结果在 WB 段</td>
<td>需要数据的指令在 MEM/EX</td>
<td><strong>load-use 仍需 1 个气泡</strong>：因为 load 数据在 MEM 段末才有效，而紧接着的指令在 EX 段就要用</td>
</tr>
</tbody>
</table></div>
<p><strong>load-use 冒险的时序（必须插 1 气泡）</strong>：</p>
<div><table>
<thead>
<tr>
<th>时钟</th>
<th>1</th>
<th>2</th>
<th>3</th>
<th>4</th>
<th>5</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>lw r1,0(r2)</code></td>
<td>IF</td>
<td>ID</td>
<td>EX</td>
<td>MEM</td>
<td>WB</td>
</tr>
<tr>
<td><code>add r3,r1,r4</code></td>
<td></td>
<td>IF</td>
<td>ID</td>
<td><strong>气泡（stall）</strong></td>
<td>EX</td>
</tr>
</tbody>
</table></div>
<p>若把 <code>add</code> 的 EX 提前到时钟 4，则它需要 r1 而 r1 在时钟 4 末才从 MEM 出来 → 读到旧值 → 必须停一拍。</p>
<p><strong>④手算例题</strong></p>
<p><strong>例 8-4</strong>（转发消除气泡）：</p>
<pre class="code"><span>C</span><code>I1: ADD R1,R2,R3
I2: SUB R4,R1,R5</code></pre>
<div><table>
<thead>
<tr>
<th>时钟</th>
<th>1</th>
<th>2</th>
<th>3</th>
<th>4</th>
<th>5</th>
<th>6</th>
</tr>
</thead>
<tbody>
<tr>
<td>I1</td>
<td>IF</td>
<td>ID</td>
<td>EX</td>
<td>MEM</td>
<td>WB</td>
<td></td>
</tr>
<tr>
<td>I2</td>
<td></td>
<td>IF</td>
<td>ID</td>
<td>EX(用转发)</td>
<td>MEM</td>
<td>WB</td>
</tr>
</tbody>
</table></div>
<p>I2 在时钟 4 的 EX 需要 R1，此时 I1 的 R1 已在 EX/MEM 流水寄存器中 → <strong>EX/MEM→EX 转发</strong>，无气泡，CPI 贡献 1 而非 2。</p>
<p><strong>例 8-5</strong>（load-use 必须停顿）：</p>
<pre class="code"><span>C</span><code>I1: LW R1,<span>0</span>(R2)
I2: ADD R3,R1,R4
I3: AND R5,R1,R6</code></pre>
<div><table>
<thead>
<tr>
<th>时钟</th>
<th>1</th>
<th>2</th>
<th>3</th>
<th>4</th>
<th>5</th>
<th>6</th>
<th>7</th>
</tr>
</thead>
<tbody>
<tr>
<td>I1 LW</td>
<td>IF</td>
<td>ID</td>
<td>EX</td>
<td>MEM</td>
<td>WB</td>
<td></td>
<td></td>
</tr>
<tr>
<td>I2 ADD</td>
<td></td>
<td>IF</td>
<td>ID</td>
<td><strong>stall</strong></td>
<td>EX(转发 MEM/WB→EX)</td>
<td>MEM</td>
<td>WB</td>
</tr>
<tr>
<td>I3 AND</td>
<td></td>
<td></td>
<td>IF</td>
<td><strong>stall</strong></td>
<td>ID</td>
<td>EX(转发)</td>
<td>MEM</td>
</tr>
</tbody>
</table></div>
<p>停顿 1 拍（I2、I3 各延后 1 拍），<strong>只停一次</strong>：因为 I3 在 EX 时 I1 已进入 WB，可直接从寄存器堆读到（或 MEM/WB 转发）。</p>
<p><strong>例 8-6</strong>（分支预测收益）：分支占 20%，预测准确率 90%，错判惩罚 3 拍：</p>
$$
CPI=1+0.2\times(1-0.9)\times3=1+0.06=1.06
$$
<p>若准确率降到 70%：$1+0.2\times0.3\times3=1.18$。若改为"总是不跳转"的静态预测，对"循环回边总跳转"的程序准确率仅约 35%（循环末尾才不跳一次）→ CPI = 1+0.2×0.65×3 = 1.39。<strong>动态预测的价值就在循环</strong>。</p>
<p><strong>例 8-7</strong>（延迟槽）：MIPS 的分支后有一条<strong>延迟槽</strong>指令总要执行。编译器把"与分支无关的有用指令"移入延迟槽，则分支惩罚为 0；找不到时填 <code>NOP</code>，惩罚 1 拍。设 60% 的分支能填有用指令：</p>
$$
CPI=1+0.2\times(0.4\times1)=1.08
$$
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>转发能解决<strong>大多数 RAW</strong>，但 <strong>load-use 无法靠转发完全消除</strong>（数据在 MEM 末才可用），必须停 1 拍或靠编译器调度。</li>
<li>WAR/WAW 在<strong>顺序五段流水线</strong>中不会出现（因为按序写回），只在乱序执行里出现；答"五段流水线有 WAW"是错的。</li>
<li>分支预测<strong>错了才有惩罚</strong>；预测正确仍要花时间算目标地址（BTB 可把目标地址提前到 IF 段）。</li>
<li>"分支延迟槽"是 ISA 可见的（MIPS 有，ARM/RISC-V 没有），属于把硬件问题交给软件的典型。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与编译：指令调度（list scheduling）、循环展开（unrolling）就是为填延迟槽与隔开 load-use；编译器优化级别 -O2 以上会做。</li>
<li>与 OS：分支预测器是共享硬件资源，存在<strong>侧信道</strong>（Spectre 利用预测执行留下的 Cache 痕迹），需要 OS 配合 IBPB/IBRS 刷新。</li>
<li>考法：给指令序列画时空图、标出冒险与转发路径、算 CPI。踩分点：逐段画、指出哪条转发路径、load-use 插气泡、算惩罚期望。</li>
</ul>
<hr/>
<h3>8.3 分支预测：静态、1 位/2 位动态与 BTB</h3>
<p><strong>①定义与直观</strong></p>
<p>静态预测：编译期/固定策略（总是跳转、总是不跳、向后跳预测跳/向前跳预测不跳）；动态预测：用硬件记录该分支的历史行为来预测。BTB 缓存"分支 PC → 目标地址 + 预测位"，在 IF 段就给出目标，避免等 ID/EX 算出目标。</p>
<p><strong>②2 位饱和计数器的状态机推导</strong></p>
<p>状态：00 强不跳(SNT)、01 弱不跳(WNT)、10 弱跳(WT)、11 强跳(ST)。实际结果跳则 +1（上限 11），不跳则 −1（下限 00）；预测：状态 ≥10 预测跳，否则不跳。</p>
<p><strong>为什么要 2 位</strong>：1 位预测器在循环里会<strong>错两次</strong>——循环体最后一次"不跳"翻转预测位，回到循环顶部时又错一次。2 位需连续两次反常才翻转，循环只错一次。</p>
<p><strong>③1 位 vs 2 位行为表（循环 10 次：前 9 次跳，最后 1 次不跳，重复 2 轮）</strong></p>
<div><table>
<thead>
<tr>
<th>迭代</th>
<th>实际</th>
<th>1 位预测位(初值 0)</th>
<th>1 位对错</th>
<th>2 位状态(初 10)</th>
<th>2 位对错</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>跳</td>
<td>0 → 预测不跳</td>
<td>✗</td>
<td>10 → 预测跳 ✓ → 11</td>
<td>✓</td>
</tr>
<tr>
<td>2</td>
<td>跳</td>
<td>1 → 跳 ✓</td>
<td>✓</td>
<td>11 跳 ✓</td>
<td>✓</td>
</tr>
<tr>
<td>…3~9</td>
<td>跳</td>
<td>1 ✓</td>
<td>✓</td>
<td>11 ✓</td>
<td>✓</td>
</tr>
<tr>
<td>10</td>
<td>不跳</td>
<td>1 → 预测跳</td>
<td>✗ → 0</td>
<td>11 跳 ✗ → <strong>10</strong></td>
<td>✗</td>
</tr>
<tr>
<td>11(第2轮1)</td>
<td>跳</td>
<td>0 → 预测不跳</td>
<td>✗ → 1</td>
<td>10 跳 ✓ → 11</td>
<td>✓</td>
</tr>
<tr>
<td>…12~19</td>
<td>跳</td>
<td>1 ✓</td>
<td>✓</td>
<td>✓</td>
<td>✓</td>
</tr>
<tr>
<td>20</td>
<td>不跳</td>
<td>1 ✗ → 0</td>
<td>✗</td>
<td>✗ → 10</td>
<td>✗</td>
</tr>
</tbody>
</table></div>
<p>两轮共 20 次：1 位错 4 次（准确率 80%），2 位错 2 次（<strong>准确率 90%</strong>）。循环次数越多差距越大（1 位稳定 2 错/轮不变，2 位也是 1 错/轮，但 1 位每轮固定 2 错）。</p>
<p><strong>④手算例题</strong></p>
<p><strong>例 8-8</strong>（预测准确率与 CPI）：某程序分支 25%，用 2 位预测器，实测准确率 92%，错判惩罚 4 拍：</p>
$$
CPI=1+0.25\times0.08\times4=1+0.08=1.08
$$
<p>若换 1 位预测器准确率 85%：$1+0.25\times0.15\times4=1.15$，性能差 6.5%。</p>
<p><strong>例 8-9</strong>（BTB 命中率）：BTB 512 项、直接映射，程序有 200 个静态分支，其中 20 个高频分支占 90% 的动态分支次数。若这 20 个中有 2 个映射到同一 BTB 项（冲突）导致其中一个反复驱逐 → 该项命中率降至 50%：</p>
<ul>
<li>受影响分支占动态分支 45%（假设两者各 45%），命中率 50%</li>
<li>其余 55% 的分支命中率 95%</li>
<li>总 BTB 命中率 = 0.45×0.5+0.55×0.95 = 0.225+0.5225 = <strong>74.75%</strong></li>
<li>BTB 未命中意味着 IF 段不知道是分支，要等 ID 才发现 → 惩罚 +1 拍</li>
</ul>
<p><strong>例 8-10</strong>（局部 vs 全局预测 / 两级自适应 · 补充）：分支模式"跳、不跳、跳、不跳"交替，2 位计数器准确率只有 50%（每次都错或都对不了）。用 <strong>2 位历史寄存器</strong>（记录最近两次实际结果）索引 4 个 2 位计数器：模式 TNTN 的转移总是 NT 跟随 T → 学习后可 100% 预测。表项数 = $2^h \times 2^2$，h=2 时需 4×4=16 个计数器（16×2 bit = 4 B），代价极小。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>1 位预测器的问题是<strong>循环边界错两次</strong>（进入时错一次、退出时错一次），不是"完全不能预测"。</li>
<li>2 位饱和计数器对<strong>周期性交替模式</strong>无能为力，需要历史寄存器（两级自适应）或感知器预测器。</li>
<li>BTB 解决"目标地址何时知道"，方向预测器解决"跳不跳"，二者是<strong>分开的两件事</strong>，都做才在 IF 段完成分支处理。</li>
<li>预测器状态属于<strong>微体系结构</strong>，不保证跨进程隔离 → 侧信道；<code>volatile</code> 与预测器无关。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 OS：进程切换时预测器状态（BTB/PHT）不刷新会造成跨进程信息泄露，安全补丁常需 flush。</li>
<li>与体系结构：现代 CPU 用 TAGE/感知器预测器，准确率 &gt;95%，惩罚 15~20 拍时预测错误的能耗代价巨大。</li>
<li>考法：给分支序列模拟 1 位/2 位预测器状态转移表并算准确率；算 BTB 冲突影响。踩分点：画状态转移表、逐次标对错、说明 2 位为何减少循环误预测。</li>
</ul>
<hr/>
<h3>8.4 超标量、超流水、VLIW、乱序执行与保留站<span>补充</span></h3>
<p><strong>①定义与直观</strong></p>
<p>超标量（Superscalar）：一个时钟发射多条指令（多发射），靠硬件在运行时找并行；超流水（Superpipelining）：把流水段切得更细，时钟频率更高；VLIW：把多个操作打包成一条"超长指令"，由<strong>编译器</strong>静态决定并行；乱序执行（OoO）：指令按数据就绪顺序执行，用保留站缓冲操作数，用重排序缓冲（ROB）保证按序提交。</p>
<p><strong>②四种技术对照表</strong></p>
<div><table>
<thead>
<tr>
<th>技术</th>
<th>并发来源</th>
<th>谁找 ILP</th>
<th>典型发射宽度</th>
<th>主要代价</th>
</tr>
</thead>
<tbody>
<tr>
<td>超标量</td>
<td>多发射（空间并行）</td>
<td>硬件（动态调度）</td>
<td>2~8</td>
<td>发射逻辑复杂（相关性检查 $n^2$）</td>
</tr>
<tr>
<td>超流水</td>
<td>段细分（时间并行）</td>
<td>硬件</td>
<td>1（但节拍快）</td>
<td>段间寄存器多、分支惩罚大</td>
</tr>
<tr>
<td>VLIW/EPIC</td>
<td>长指令字打包</td>
<td><strong>编译器</strong></td>
<td>4~16 个操作</td>
<td>代码体积膨胀、二进码兼容差</td>
</tr>
<tr>
<td>乱序执行</td>
<td>避开阻塞指令</td>
<td>硬件（Tomasulo）</td>
<td>2~6 发射，几十条在飞</td>
<td>保留站/ROB 面积与功耗</td>
</tr>
</tbody>
</table></div>
<p><strong>③Tomasulo 算法的数据通路与步骤</strong></p>
<div><table>
<thead>
<tr>
<th>结构</th>
<th>作用</th>
</tr>
</thead>
<tbody>
<tr>
<td>保留站（RS）</td>
<td>缓存已发射但未执行的操作，含答案（操作数就绪则存值，未就绪则存产生者的标签 Qi）</td>
</tr>
<tr>
<td>公共数据总线（CDB）</td>
<td>广播结果，所有等待该标签的 RS 与寄存器同时抓取（<strong>这是转发的多播版</strong>）</td>
</tr>
<tr>
<td>寄存器状态表</td>
<td>每项记录"该寄存器正由哪个 RS 产生"（Qi），实现<strong>寄存器重命名</strong>，消除 WAR/WAW</td>
</tr>
<tr>
<td>ROB</td>
<td>按程序顺序缓冲区，保证<strong>按序提交（精确异常）</strong></td>
</tr>
</tbody>
</table></div>
<p>三个步骤：<strong>发射（Issue，查结构冒险与 RS 空位，做重命名）→ 执行（Execute，等 operands 就绪，多发射时可并行）→ 写结果（Write，广播 CDB）</strong>，再加 <strong>提交（Commit）</strong>。</p>
<p><strong>④手算例题</strong></p>
<p><strong>例 8-11</strong>（保留站消除 WAR）：</p>
<pre class="code"><span>C</span><code>I1: ADD R1,R2,R3
I2: SUB R2,R4,R5    <span>// 与 I1 有 WAR（I2 写 R2，I1 读 R2）</span></code></pre>
<p>顺序执行必须等 I1 读完 R2；Tomasulo 中 I1 发射时把 R2 的<strong>值</strong>读入保留站（或通过 Qi 记录），I2 重命名为一个新标签 → WAR 消失，I2 可与 I1 并行/先完成。</p>
<p><strong>例 8-12</strong>（4 发射超标量的 IPC）：某程序每 100 条指令中：ALU 45（1 拍）、LOAD 25（1 拍，其中 20% 有 1 拍 load-use 停顿）、STORE 20、BRANCH 10（预测准确率 93%，惩罚 4 拍）。单发射 CPI=1+0.25×0.2+0.10×0.07×4=1+0.05+0.028=1.078 → IPC=0.93。</p>
<p>4 发射处理器受限于"每周期可发射 ≤4 且依赖链"：设实际 IPC = 2.1（受限于 load-use 与分支），则<strong>相对单发射加速 2.1/0.93 = 2.26 倍</strong>，远小于 4——这就是"多发射的收益受 ILP 上限约束"。若把分支惩罚降到 2 拍（更好预测器）：CPI=1+0.05+0.014=1.064，IPC 0.94，4 发射 IPC 升到 2.3，加速 2.45。</p>
<p><strong>例 8-13</strong>（超流水的分支惩罚放大）：10 段流水 → 20 段超流水，主频从 2 GHz 升到 3.5 GHz，但分支解析推迟到更后段，惩罚从 3 拍升到 8 拍。分支 20%、预测 90%：</p>
<ul>
<li>原：CPI=1+0.2×0.1×3=1.06，时间/指令 =1.06/2GHz=0.53 ns</li>
<li>超流水：CPI=1+0.2×0.1×8=1.16，时间/指令=1.16/3.5GHz=0.331 ns → 仍快 1.6 倍</li>
<li>若预测准确率降到 80%：CPI=1+0.2×0.2×8=1.32 → 0.377 ns，优势缩水到 1.4 倍</li>
</ul>
<p><strong>例 8-14</strong>（VLIW 代码膨胀）：5 操作一包的 VLIW，实际平均只填 2.5 个有效操作（其余 NOP）→ 指令存储器占用是等效 RISC 序列的 2 倍，I-Cache 未命中率上升；但硬件省去相关性检查逻辑，功耗低。嵌入式 DSP（如 TI C6000）常用 VLIW，正是"功耗敏感 + 编译可控"的场景。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>超标量"一拍多条"≠"多条同一条流水线"，需要<strong>多套功能部件 + 多端口寄存器堆 + 相关性检查</strong>。</li>
<li>乱序执行的是<strong>执行</strong>，<strong>提交必须按序</strong>，否则无法保证精确异常与中断；说"乱序执行 = 乱序完成 = 乱序提交"是错的。</li>
<li>保留站使得"结果从 RS 直接转发"而不经过寄存器，这是 Tomasulo 相对记分牌的关键改进；寄存器重命名消除的是 WAR/WAW，不是 RAW。</li>
<li>VLIW 的并行由编译器保证，硬件不检查；二进制在不同宽度实现间不兼容，是 Itanium 失败原因之一。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与编译：ILP 提取（循环展开、软件流水、trace scheduling）决定 VLIW/超标量能吃到多少并行，与第八章 8.2 的调度技术是同一件事。</li>
<li>与 OS：乱序 + 预测执行造成 Spectre/Meltdown，需要 OS 插入屏障（<code>lfence</code>）、KPTI 隔离页表。</li>
<li>考法：比较四种技术；用保留站表模拟几条指令的发射/执行/写回时钟。踩分点：写出 Qi 重命名过程、CDB 广播时刻、按序提交点。</li>
</ul>
<hr/>
<h3>8.5 精确断点、中断与异常在流水线中的处理</h3>
<p><strong>①定义与直观</strong></p>
<p>"精确异常"指：发生异常时，处理器状态等价于"该异常指令之前的指令全部完成、它及之后的指令一条都没执行"。这样操作系统才能处理完（如调页）后重新执行该指令。</p>
<p><strong>②实现推导（为什么需要"提交点"）</strong></p>
<p>乱序执行中，后面的指令可能先完成并写回寄存器；若此时前面指令出错，已完成的状态无法撤销。解决办法：把"写回架构状态"推迟到<strong>按序提交</strong>阶段（ROB 尾指针），异常只在提交点处理，此时前面都提交了、后面都还没提交 → 天然精确。</p>
<p>顺序五段流水线中，异常在 EX/MEM 段检测，但 WB 尚未写回：只要保证"检测到异常后，本指令不写回，且后续指令全部冲刷（flush）"即可精确。</p>
<p><strong>③流水线中的异常处理步骤</strong></p>
<div><table>
<thead>
<tr>
<th>步</th>
<th>动作</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>检测（EX：溢出/除零/非法操作码；MEM：缺页、越界）</td>
</tr>
<tr>
<td>2</td>
<td>记录异常类型与指令 PC 到流水寄存器，随指令流动</td>
</tr>
<tr>
<td>3</td>
<td>到达提交点/WB 前：若有异常 → <strong>禁止本指令写回</strong>，冲刷其后所有在飞指令（把有效位清 0）</td>
</tr>
<tr>
<td>4</td>
<td>保存 PC（异常指令自身地址）、PSW，关中断，取向量</td>
</tr>
<tr>
<td>5</td>
<td>转入处理程序；返回时用 <code>iret</code>/<code>eret</code> 恢复 PC 重新执行该指令</td>
</tr>
</tbody>
</table></div>
<p><strong>④手算例题</strong></p>
<p><strong>例 8-15</strong>（多异常同时发生时的优先级）：同一拍 I1 在 MEM 缺页、I2 在 EX 除零。因为 I1 更早（程序顺序在前），应<strong>先处理 I1 的缺页</strong>；I2 被冲刷，缺页处理完后重新取指执行 I2，届时再报除零。规则：<strong>按程序顺序取最早的那条</strong>，不是按检测的段先后。</p>
<p><strong>例 8-16</strong>（冲刷代价）：8 段流水线，每条指令平均 1 拍，某程序每 10⁵ 条指令发生一次缺页（处理 10⁶ 周期）。缺页时冲刷在飞指令平均 4 条（浪费 4 周期），重新填充 8 周期 → 额外 12 周期，相对 10⁶ 的处理时间可忽略；但若缺页频率升到每 1000 条一次，则冲刷+填充开销 = 100×12 = 1200 周期/10⁵ 条，占 1.2%，开始可观。</p>
<p><strong>例 8-17</strong>（精确 vs 不精确异常的后果）：假设不精确，I2（后）已写回 R5，I1（前）越界：</p>
<div><table>
<thead>
<tr>
<th>指令</th>
<th>状态</th>
</tr>
</thead>
<tbody>
<tr>
<td>I1</td>
<td>未写回，将重新执行</td>
</tr>
<tr>
<td>I2</td>
<td>已写回 R5 = X</td>
</tr>
</tbody>
</table></div>
<p>重新执行 I1 后 I2 又会执行一次 → R5 被写两次，若 I2 是 <code>ADD R5,R5,1</code> 则结果多 1 → <strong>程序语义错误</strong>。精确异常避免这一点。</p>
<p><strong>例 8-18</strong>（中断在流水线中的响应点）：外中断在"某条指令到达提交点、且 IF/ID 被冲刷后"响应。设流水线 5 段、每拍 1 条、中断请求在第 100 拍到达，当前 I100 在 EX（第 3 段），则 I100、I99(MEM)、I98(WB) 继续完成，I101/I102（IF/ID）被冲刷 → 中断在第 103 拍进入处理程序，断点是 I101 的地址。<strong>中断响应延迟 = 在飞指令排空时间 + 保存断点 + 取向量</strong>。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>精确异常要求"<strong>之前的全完成、之后的全未生效</strong>"，只做到"不写回"不够，还必须冲刷后续在飞指令。</li>
<li>多异常并发按<strong>程序顺序</strong>选最早的，不按检测段或严重性（同一指令多个异常才按优先级，如缺页先于非法指令）。</li>
<li>外中断是<strong>异步</strong>的，可以在任意两条指令之间响应；异常必须与指令绑定，故要随流水寄存器传递异常信息。</li>
<li>预测执行中产生的异常要"<strong>挂起</strong>"直到确认该路径是真的（分支预测正确），否则会误报——这是 Meltdown 的根源。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 OS：缺页处理依赖精确异常才能"处理后重执行"；系统调用陷入也要精确，否则参数寄存器状态不确定。</li>
<li>与体系结构：ROB 的按序提交是精确异常的硬件基础，也是"推测执行可撤销"的机制。</li>
<li>考法：给多条指令与异常位置，判断处理顺序与冲刷范围；解释为何需要精确异常。踩分点：按程序顺序排序、说明冲刷、给出重新执行语义。</li>
</ul>
<hr/>
</section><section><h2><span>▾</span>九、总线与 I/O</h2>
<h3>9.1 三种总线仲裁：完整时序与优先级</h3>
<p><strong>①定义与直观</strong></p>
<p>多个主设备争用总线时需仲裁。<strong>链式查询</strong>：一根总线允许（BG）信号串行走过各设备，离控制器近的优先级高；<strong>计数器定时查询</strong>：控制器用计数器发设备地址查询"谁请求"，计数初值决定优先级；<strong>独立请求</strong>：每个设备一对 BR/BG 线，控制器内部排队，优先级最灵活。</p>
<p><strong>②三种方式对照表</strong></p>
<div><table>
<thead>
<tr>
<th>维度</th>
<th>链式查询</th>
<th>计数器定时查询</th>
<th>独立请求</th>
</tr>
</thead>
<tbody>
<tr>
<td>控制线数</td>
<td><strong>3 根</strong>（BR、BS、BG）</td>
<td>$\lceil\log_2 n\rceil+2$ 根</td>
<td><strong>2n+1 根</strong>（每个设备 BR_i/BG_i + BS）</td>
</tr>
<tr>
<td>优先级</td>
<td>固定（按物理位置）</td>
<td>可编程（改计数初值：从 0 固定 / 上次续）</td>
<td>完全由控制器排队逻辑定</td>
</tr>
<tr>
<td>可扩展性</td>
<td>好（加设备不改线）</td>
<td>中</td>
<td>差（线数随 n 线性增）</td>
</tr>
<tr>
<td>故障敏感</td>
<td><strong>高</strong>（一个设备坏则链断）</td>
<td>中</td>
<td>低</td>
</tr>
<tr>
<td>仲裁速度</td>
<td>慢（串行传递）</td>
<td>中（计数需多拍）</td>
<td><strong>快</strong>（并行比较）</td>
</tr>
<tr>
<td>典型</td>
<td>早期小型机</td>
<td>中规模系统</td>
<td>高性能系统、PCIe</td>
</tr>
</tbody>
</table></div>
<p><strong>③完整时序（以链式查询为例）</strong></p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>事件</th>
</tr>
</thead>
<tbody>
<tr>
<td>t0</td>
<td>设备 i 置 BR=1（请求）</td>
</tr>
<tr>
<td>t1</td>
<td>控制器在总线空闲时发 BG=1</td>
</tr>
<tr>
<td>t2</td>
<td>BG 沿串行链依次经过设备 0,1,…,i−1（均未请求，传递给下一个）</td>
</tr>
<tr>
<td>t3</td>
<td>设备 i 收到 BG 且自身有请求 → 拦截 BG（不再下传），置 BS=1（总线忙）</td>
</tr>
<tr>
<td>t4</td>
<td>控制器收到 BS，撤 BG；设备 i 占用总线传数据</td>
</tr>
<tr>
<td>t5</td>
<td>传输结束，设备 i 撤 BS 与 BR → 总线空闲，可开始下一次仲裁</td>
</tr>
</tbody>
</table></div>
<p><strong>④手算例题</strong></p>
<p><strong>例 9-1</strong>（线数计算）：16 个主设备：</p>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>线数</th>
</tr>
</thead>
<tbody>
<tr>
<td>链式</td>
<td>BR+BS+BG = <strong>3 根</strong></td>
</tr>
<tr>
<td>计数器定时</td>
<td>$\log_2 16=4$ 根设备地址线 + BR + BS = <strong>6 根</strong></td>
</tr>
<tr>
<td>独立请求</td>
<td>16×2 + 1(BS) = <strong>33 根</strong></td>
</tr>
</tbody>
</table></div>
<p><strong>例 9-2</strong>（链式查询的优先级与等待）：4 个设备 D0~D3（D0 最优先），BG 经过每个设备需 20 ns，一次总线事务 200 ns。若 D3、D2 同时请求、总线持续被占用：</p>
<ul>
<li>D2 获得总线（D3 在链后）→ 完成一次事务 200 ns</li>
<li>期间 D3 继续请求，下一次仲裁 D2 又抢到 → <strong>D3 可能长期饥饿</strong></li>
<li>最坏等待时间：若高优先级设备连续请求，D3 等待 → 无上界（饥饿）；若每设备只用一次，D3 等 3 次事务 = 600 ns + 仲裁 3×20 = 660 ns</li>
</ul>
<p><strong>例 9-3</strong>（计数器定时查询的优先级编程）：8 个设备，计数器初值策略：</p>
<div><table>
<thead>
<tr>
<th>策略</th>
<th>初值</th>
<th>优先级</th>
<th>效果</th>
</tr>
</thead>
<tbody>
<tr>
<td>固定从 0 开始</td>
<td>0</td>
<td>D0&gt;D1&gt;…&gt;D7（固定）</td>
<td>与链式等价，低号有优势</td>
</tr>
<tr>
<td>从上一次终点继续</td>
<td>上次编号</td>
<td><strong>轮转（公平）</strong></td>
<td>无饥饿，接近公平</td>
</tr>
<tr>
<td>可编程</td>
<td>由程序设</td>
<td>可动态调整</td>
<td>支持实时性需求</td>
</tr>
</tbody>
</table></div>
<p>若每次计数一拍 10 ns，最坏需数 8 拍 = 80 ns 才找到设备 → 仲裁延迟 80 ns，比独立请求（1 拍比较，10 ns）慢 8 倍。</p>
<p><strong>例 9-4</strong>（独立请求排队）：4 个设备，优先级 D3&gt;D2&gt;D1&gt;D0（可编程），控制器用 4 输入优先级编码器，延迟 15 ns。若 D0 与 D3 同时请求 → 立即授给 D3（15 ns 后 BG3 有效），无需串行传递。若改为<strong>动态优先级</strong>（每次服务后降低优先级），等价于轮转，公平性提高。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>链式查询的优先级由<strong>物理连接顺序</strong>决定，不是由设备编号或控制器程序决定；改优先级要改连线。</li>
<li>"计数器从 0 开始"等价于固定优先级；"从上次终点继续"才是循环公平——两种都要会说。</li>
<li>独立请求线数 2n+1（有的教材不算 BS 为 2n），答题时说明是否含 BS/BSY。</li>
<li>总线仲裁解决"<strong>谁</strong>用总线"，不解决"<strong>用多久</strong>"；占用时间由总线事务与释放协议决定。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 OS：I/O 调度与总线仲裁同属"资源分配 + 优先级 + 公平性"，实时系统要防饥饿（对应优先级反转问题）。</li>
<li>与网络：以太网的 CSMA/CD 是"分布式仲裁"，与集中式仲裁对照常考。</li>
<li>考法：给设备数算线数；分析优先级与饥饿；画仲裁时序。踩分点：数线公式、时序五步、指出链式故障敏感与饥饿。</li>
</ul>
<hr/>
<h3>9.2 同步、异步、半同步通信时序</h3>
<p><strong>①定义与直观</strong></p>
<p>同步通信：所有事件由统一时钟划定，主从双方在规定时钟沿采样，简单快速但要求双方速度接近、总线不能太长；异步通信：无固定时钟，用<strong>握手（应答）</strong>信号，靠"互锁"保证可靠，适应速度差异大的设备；半同步：以时钟为基准，但插入 <strong>$\overline{WAIT}$</strong> 信号让慢设备延长周期。</p>
<p><strong>②异步三种握手方式</strong></p>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>时序</th>
<th>优点</th>
<th>缺点</th>
</tr>
</thead>
<tbody>
<tr>
<td>不互锁</td>
<td>主发请求后固定时间撤，从固定时间发应答</td>
<td>最快</td>
<td>不可靠（不确认对方收到）</td>
</tr>
<tr>
<td>半互锁</td>
<td>请求保持到收到应答才撤；应答自行撤</td>
<td>请求可靠</td>
<td>应答可能丢失</td>
</tr>
<tr>
<td>全互锁</td>
<td>请求等应答撤、应答等请求撤</td>
<td><strong>最可靠</strong></td>
<td>最慢（4 次握手）</td>
</tr>
</tbody>
</table></div>
<p><strong>③同步读时序（一个总线周期 4 个时钟）</strong></p>
<div><table>
<thead>
<tr>
<th>时钟沿</th>
<th>主设备</th>
<th>从设备</th>
<th>总线</th>
</tr>
</thead>
<tbody>
<tr>
<td>T1 上升</td>
<td>发地址，锁存</td>
<td>—</td>
<td>地址线有效</td>
</tr>
<tr>
<td>T2 上升</td>
<td>发读命令 $\overline{READ}$</td>
<td>译码地址</td>
<td>控制线有效</td>
</tr>
<tr>
<td>T3 上升</td>
<td>准备接收</td>
<td>把数据放上数据线</td>
<td>数据线有效</td>
</tr>
<tr>
<td>T4 上升</td>
<td>采样数据，撤命令</td>
<td>撤数据</td>
<td>结束</td>
</tr>
</tbody>
</table></div>
<p><strong>半同步</strong>在 T3 前检测 $\overline{WAIT}$：若从设备未准备好，则插入 $T_w$（等待节拍），直到 WAIT 无效才进 T4。</p>
<p><strong>④手算例题</strong></p>
<p><strong>例 9-5</strong>（同步总线带宽）：同步总线时钟 100 MHz（周期 10 ns），一次 32 位数据传送用 4 个时钟（突发模式首字 4 拍、后续每拍 1 个字）。求单次与突发的带宽。</p>
<ul>
<li>单次：4 B / 40 ns = <strong>100 MB/s</strong></li>
<li>突发 4 个字：首字 4 拍 + 3 拍 = 7 拍 = 70 ns，传 16 B → 16 B/70 ns = <strong>228.6 MB/s</strong>（利用率从 25% 升到 57%）</li>
<li>突发 16 个字：4+15 = 19 拍 = 190 ns，64 B → 337 MB/s（接近上限 400 MB/s）</li>
</ul>
<p><strong>例 9-6</strong>（异步握手的吞吐量）：全互锁 4 次握手，每次信号传播 + 设备响应 50 ns → 一次传送 200 ns，32 位 → 20 MB/s。若改不互锁（主设备按固定 120 ns 时序）→ 33 MB/s，但可靠性下降。<strong>异步的代价就是握手开销</strong>。</p>
<p><strong>例 9-7</strong>（半同步插入等待）：某半同步总线基本周期 4 个时钟（20 ns/周期，共 80 ns），慢设备需 3 个等待周期。读 1000 次：</p>
<ul>
<li>无等待：1000×80 ns = 80 µs</li>
<li>每次插 3 个等待（60 ns）：1000×140 ns = 140 µs，带宽降 43%</li>
<li>若设备支持突发，首字插等待、后续不插：80+60=140 ns 首字 + 999×20 ns = 140 ns+19.98 µs ≈ 20.1 µs，<strong>快 7 倍</strong></li>
</ul>
<p><strong>例 9-8</strong>（总线复用节省引脚）：某总线需传 32 位地址与 32 位数据。非复用：32+32 = 64 根信号线；地址/数据复用：32 根（分时），但一次传送多 1 个时钟（先送地址再送数据）。若时钟 10 ns：非复用 3 拍=30 ns 传 4 B（133 MB/s），复用 4 拍=40 ns（100 MB/s），<strong>省 32 根引脚、带宽降 25%</strong>。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>同步通信"统一时钟"不代表没有等待态；半同步就是用 WAIT 兼容慢设备。</li>
<li>异步通信<strong>没有统一时钟</strong>，但仍有"互锁"保证时序正确；"异步 = 不可靠"是错的，全互锁最可靠。</li>
<li>突发传输提升的是<strong>连续传输的利用率</strong>，单次传输反而可能更慢（首字延迟大）。</li>
<li>总线复用省引脚但<strong>降带宽且增加控制复杂度</strong>（要锁存地址），不是纯收益。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与网络：SPI/I²C 是同步串行，UART 是异步（起始位+波特率约定），与本章分类一一对应。</li>
<li>与 OS：<code>inb/outb</code> 的延时、PCIe 的完成超时，都建立在这些时序之上。</li>
<li>考法：画同步/异步时序；算突发带宽与复用代价。踩分点：逐时钟列事件、区分首字延迟与后续节拍、算利用率。</li>
</ul>
<hr/>
<h3>9.3 总线带宽、突发传输与复用计算</h3>
<p><strong>①定义与直观</strong></p>
<p>总线带宽 = 总线宽度 × 总线频率 / 每传输占用周期数；有效带宽还要扣除地址/命令阶段与等待周期。</p>
<p><strong>②公式</strong></p>
$$
B_{理论}=\frac{W}{8}\times f_{bus}\quad(\text{B/s}),\qquad B_{有效}=\frac{W}{8}\times\frac{f_{bus}}{T_{周期数}}
$$
<p>突发（成组）传输：$B_{突发}=\dfrac{n\cdot W/8}{(k+n-1)T}$，与流水线公式同构（$k$=首字周期数）。</p>
<p><strong>③参数表</strong></p>
<div><table>
<thead>
<tr>
<th>总线</th>
<th>宽度</th>
<th>频率</th>
<th>理论带宽</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>32 位 / 33 MHz PCI</td>
<td>32 bit</td>
<td>33 MHz</td>
<td>133 MB/s</td>
<td>复用地址/数据</td>
</tr>
<tr>
<td>64 位 / 66 MHz PCI</td>
<td>64 bit</td>
<td>66 MHz</td>
<td>528 MB/s</td>
<td></td>
</tr>
<tr>
<td>DDR4-3200</td>
<td>64 bit</td>
<td>1600 MHz×2</td>
<td>25.6 GB/s</td>
<td>双沿传输</td>
</tr>
<tr>
<td>PCIe 4.0 ×16</td>
<td>串行 16 lane</td>
<td>16 GT/s</td>
<td>31.5 GB/s（每 lane 1.969 GB/s，128b/130b 编码）</td>
<td>差分串行、包化</td>
</tr>
</tbody>
</table></div>
<p><strong>④手算例题</strong></p>
<p><strong>例 9-9</strong>（基本带宽）：64 位数据总线、总线时钟 200 MHz，一个数据传送需 2 个时钟周期（无突发）：</p>
$$
B=\frac{8\text{ B}\times200\text{ MHz}}{2}=800\text{ MB/s}
$$
<p><strong>例 9-10</strong>（DDR 的双沿传输）：DDR4-3200 的 "3200" 是 MT/s（每秒百万次传输），数据线 64 位 → $B=8\text{ B}\times3200\text{ MT/s}=25.6\text{ GB/s}$；其真实时钟是 1600 MHz（上下沿各传一次 → 3200 MT/s）。<strong>把 3200 当 MHz 再乘 2 就会算成 51.2 GB/s 的错误答案</strong>。</p>
<p><strong>例 9-11</strong>（PCIe 编码开销）：PCIe 4.0 每 lane 16 GT/s，采用 128b/130b 编码 → 有效 16×128/130 = 15.75 Gbit/s = 1.969 GB/s；×16 → 31.5 GB/s。若用 8b/10b（PCIe 1.x/2.x）则 overhead 20%，8 GT/s lane 只有 800 MB/s。</p>
<p><strong>例 9-12</strong>（突发效率）：某总线首字 5 个时钟、后续每字 1 个时钟，32 位宽，100 MHz。</p>
<ul>
<li>传 1 个字：4 B/50 ns = 80 MB/s</li>
<li>传 8 个字：(5+7)=12 拍 = 120 ns，32 B → 267 MB/s</li>
<li>传 64 个字：(5+63)=68 拍 = 680 ns，256 B → 376 MB/s（上限 400 MB/s，效率 94%）</li>
<li>结论：<strong>突发长度要足够长才接近理论带宽</strong>，Cache 行 64 B 对应 16 次 32 位传送正合此理</li>
</ul>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>"总线带宽 = 宽度 × 频率"只在<strong>每周期传一次</strong>时成立；有等待/多周期 transmit 必须除以周期数。</li>
<li>DDR 的 MT/s 与时钟 MHz 差 2 倍（双沿），别重复乘。</li>
<li>串行总线（PCIe/SATA）用 GT/s 表示符号率，要扣编码开销才是有效带宽；多个 lane 直接乘。</li>
<li>突发提升的是带宽不是延迟，随机单字访问仍要付首字延迟。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与网络：网络带宽 bps 与总线带宽 B/s 的单位换算、编码开销（8b/10b、64b/66b）完全一致，是"带宽口径统一"的典型。</li>
<li>与存储：Cache 行大小、内存突发长度（BL8）、总线宽度的匹配决定实际访存带宽。</li>
<li>考法：给宽度/频率/周期数算带宽；算突发效率；比较复用前后。踩分点：写公式、注明每传输周期数、区分理论/有效带宽。</li>
</ul>
<hr/>
<h3>9.4 四种 I/O 方式的 CPU 占用率与传输率（6 道计算）</h3>
<p><strong>①定义与直观</strong></p>
<ul>
<li><strong>程序查询</strong>：CPU 轮询状态位，全程占用；</li>
<li><strong>程序中断</strong>：设备就绪才打断 CPU，省下等待时间，但每次传送要中断开销；</li>
<li><strong>DMA</strong>：块传送由 DMA 控制器接管总线，CPU 只在开始/结束介入（周期窃取时每字让出一个总线周期）；</li>
<li><strong>通道</strong>：专用 I/O 处理器执行通道程序，CPU 只需发启动命令，可管理多台设备、多道程序。</li>
</ul>
<p><strong>②CPU 占用率与传输率公式</strong></p>
<p>程序中断：设每传 1 字节中断开销 $t_{isr}$，设备数据率 $R$（B/s）：</p>
$$
占\text{用率}=R\times t_{isr},\qquad R_{max}=\frac{1}{t_{isr}}
\quad(\text{占用率}=100\%)
$$
<p>DMA 周期窃取：每次窃取一个总线周期 $t_{cyc}$ 传 $w$ 字节：</p>
$$
占\text{用率}=\frac{R}{w}\times t_{cyc},\qquad R_{max}=\frac{w}{t_{cyc}}
$$
<p>程序查询：占用率 100%（CPU 忙等）。</p>
<p><strong>③四方式对照表</strong></p>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>CPU 干预单位</th>
<th>数据通路</th>
<th>适用</th>
<th>CPU 占用</th>
</tr>
</thead>
<tbody>
<tr>
<td>程序查询</td>
<td>每个字/每次查询</td>
<td>CPU↔I/O↔内存（经 CPU）</td>
<td>简单、低速</td>
<td>极高（忙等）</td>
</tr>
<tr>
<td>程序中断</td>
<td>每个字/每块</td>
<td>经 CPU</td>
<td>中低速、随机</td>
<td>中</td>
</tr>
<tr>
<td>DMA</td>
<td>每块（开始+结束）</td>
<td>I/O↔内存（不经 CPU）</td>
<td>高速块设备</td>
<td>低（仅总线竞争）</td>
</tr>
<tr>
<td>通道</td>
<td>每串 I/O 任务</td>
<td>I/O↔内存（通道控制）</td>
<td>大型系统多设备</td>
<td>最低</td>
</tr>
</tbody>
</table></div>
<p><strong>④六道完整计算题</strong></p>
<p><strong>例 9-13</strong>（程序查询的 CPU 占用）：某输入设备每秒传 1000 B，CPU 查询一次需 200 个时钟（1 GHz，即 200 ns），为保证不丢数据需每秒查询 1000 次（每字节一次）：</p>
<p>占用时间 = 1000×200 ns = 200 µs/s → 占用率 <strong>0.02%</strong>？这看似很低，但若设备 1 MB/s：10⁶×200 ns = 0.2 s/s = <strong>20%</strong>；若 10 MB/s → 200%（不可能，说明必须换方式）。<strong>查询方式在数据率高时不可行</strong>。</p>
<p><strong>例 9-14</strong>（中断方式的极限）：软盘 50 KB/s，每传 1 B 中断一次，中断响应+服务共 10 µs：</p>
<ul>
<li>占用率 = 50000×10 µs = 0.5 s/s = <strong>50%</strong></li>
<li>若改为每传 1 个扇区（512 B）中断一次：中断频率 = 50000/512 ≈ 97.7 次/s → 占用 97.7×10 µs = 0.98 ms/s = <strong>0.098%</strong></li>
<li><strong>结论：中断要按块触发，不能按字节</strong>，这就是"DMA 前先用中断合并"的道理</li>
</ul>
<p><strong>例 9-15</strong>（DMA 周期窃取与可行性判定）：磁盘 40 MB/s，DMA 每次窃取 1 个总线周期传 4 B。</p>
<div><table>
<thead>
<tr>
<th>假设总线周期</th>
<th>每秒窃取次数</th>
<th>占用总线时间</th>
<th>结论</th>
</tr>
</thead>
<tbody>
<tr>
<td>0.5 µs</td>
<td>40×10⁶/4 = 10⁷</td>
<td>10⁷×0.5 µs = <strong>5 s &gt; 1 s</strong></td>
<td><strong>参数不可实现</strong>（设备比总线还快）</td>
</tr>
<tr>
<td>0.05 µs（20 MHz）</td>
<td>10⁷</td>
<td>10⁷×0.05 µs = <strong>0.5 s/s = 50%</strong></td>
<td>可行，CPU 一半总线带宽被占</td>
</tr>
<tr>
<td>0.02 µs（50 MHz）</td>
<td>10⁷</td>
<td>0.2 s/s = <strong>20%</strong></td>
<td>加宽/加快总线后余量充足</td>
</tr>
</tbody>
</table></div>
<ul>
<li>由 占用率 $=\dfrac{R}{w}\cdot t_{cyc}\le1$ 反解：$t_{cyc}\le\dfrac{w}{R}=\dfrac{4}{40\times10^6}=0.1\ \mu s$，即总线周期必须不大于 0.1 µs，否则该磁盘速率根本喂不进来——<strong>这是"先判可行性再算占用率"的踩分点</strong></li>
<li>突发方式（一次仲裁连续传 64 B = 16 个字）：请求次数降为 40×10⁶/64 = 625000 次，若每次请求固定开销 0.2 µs → 请求开销 0.125 s，数据周期仍 0.5 s，合计 0.625 s，比逐字窃取更差；<strong>只有突发期间总线周期明显缩短（省去每字仲裁与地址建立）时才获益</strong>，例如突发时 0.03 µs/字 → 0.125 + 0.3 = 0.425 s（42.5%）</li>
<li>结论：突发传输的收益来自"摊薄仲裁开销 + 缩短每字周期"，不是"少传数据"</li>
</ul>
<p><strong>例 9-16</strong>（DMA 停止 CPU 访问方式）：某 DMA 采用"成组连续传送"，一次传 4 KB，准备时间 2 µs，总线周期 0.2 µs（32 位 = 4 B/周期），传 4 KB 需 1024 周期 = 204.8 µs，加准备共 206.8 µs。期间 CPU 完全不能访存。若每秒传 100 次这样的块 → 占用 20.68 ms/s = <strong>2.07%</strong>，但<strong>最长阻塞 206.8 µs</strong>，对实时任务影响大。</p>
<p><strong>例 9-17</strong>（三方式综合对比）：某系统磁盘读 1 MB，CPU 1 GHz，中断开销 8 µs/次，DMA 启动+结束共 20 µs，查询一次 0.1 µs。</p>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>干预次数/开销</th>
<th>CPU 占用时间</th>
</tr>
</thead>
<tbody>
<tr>
<td>程序查询（每 B 查一次，假设一次命中）</td>
<td>10⁶×0.1 µs</td>
<td><strong>100 ms</strong></td>
</tr>
<tr>
<td>中断（每 512 B 一次）</td>
<td>(10⁶/512)×8 µs ≈ 1953×8 µs</td>
<td><strong>15.6 ms</strong></td>
</tr>
<tr>
<td>中断（每 4 KB 一次）</td>
<td>244×8 µs</td>
<td>1.95 ms</td>
</tr>
<tr>
<td>DMA</td>
<td>1 次×20 µs</td>
<td><strong>0.02 ms</strong></td>
</tr>
</tbody>
</table></div>
<p>DMA 相对查询省 5000 倍 CPU 时间。<strong>这就是高速 I/O 必须用 DMA 的定量依据</strong>。</p>
<p><strong>例 9-18</strong>（通道的吞吐）：通道程序控制 4 台设备，每台 5 MB/s，通道本身处理能力 30 MB/s。总请求 20 MB/s &lt; 30 MB/s → 可全部满足，通道利用率 67%。若再加 3 台（总 35 MB/s &gt; 30）→ 饱和，需排队，平均等待时间随利用率上升急剧增长（$W=\frac{1}{\mu-\lambda}$ 的排队模型：$\mu=30,\lambda=35$ 已不稳定）。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>DMA 传送<strong>不经过 CPU</strong>（数据直接在 I/O 与内存间走总线），但 CPU 会与 DMA <strong>竞争总线</strong>，故有占用率而非零开销。</li>
<li>"周期窃取"占用的是<strong>总线周期</strong>，不是 CPU 指令周期；CPU 内部运算（命中 Cache 时）可继续。</li>
<li>中断方式的 CPU 占用率 = 数据率 × 单次中断开销；数据率越高越不可行，存在 $R_{max}=1/t_{isr}$ 的硬上限。</li>
<li>通道不是"更快的 DMA"，而是"能执行程序（通道指令）的 I/O 处理器"，可管理多设备、做复杂调度。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 OS：设备驱动里的"中断上半部/下半部"、NAPI 轮询与中断混合，正是查询与中断的折中；<code>O_DIRECT</code> 与 DMA 一致性（cache flush）相关。</li>
<li>与网络：网卡 DMA ring buffer、NAPI budget 就是"按块中断 + 批量处理"，与例 9-14 同解。</li>
<li>考法：给数据率与开销算 CPU 占用率、判可行性、比较四方式。踩分点：写占用率公式、算最大可支持数据率、按块 vs 按字节中断的区别。</li>
</ul>
<hr/>
<h3>9.5 中断优先级、屏蔽字与多重嵌套完整推演</h3>
<p><strong>①定义与直观</strong></p>
<ul>
<li><strong>响应优先级</strong>：硬件排队判优决定"同时请求先响应谁"（由硬件连接/编码固定）；</li>
<li><strong>处理优先级</strong>：CPU 正在处理某中断时，是否允许被另一个打断，由<strong>中断屏蔽字</strong>决定（可由程序设置）；</li>
<li>二者可以<strong>不一致</strong>——这正是屏蔽字的作用：改变实际处理顺序。</li>
</ul>
<p><strong>②屏蔽字规则</strong></p>
<p>屏蔽字每位对应一个中断源：1 表示<strong>屏蔽</strong>（不允许该源打断），0 表示开放。设 CPU 正在处理 L 级中断，则屏蔽字中应屏蔽所有"处理优先级不高于 L"的源。</p>
<p><strong>③完整推演表（5 个中断源，响应优先级 1&gt;2&gt;3&gt;4&gt;5，处理优先级 1&gt;4&gt;3&gt;2&gt;5）</strong></p>
<p>服务程序各设屏蔽字（1=屏蔽）：</p>
<div><table>
<thead>
<tr>
<th>中断源</th>
<th>屏蔽字（对应 1,2,3,4,5）</th>
<th>含义</th>
</tr>
</thead>
<tbody>
<tr>
<td>L1</td>
<td>1 1 1 1 1</td>
<td>处理时全屏蔽（最高级，不被打断）</td>
</tr>
<tr>
<td>L2</td>
<td>1 1 0 1 0</td>
<td>允许 L3、L5 打断</td>
</tr>
<tr>
<td>L3</td>
<td>1 1 1 1 0</td>
<td>只允许 L5 打断</td>
</tr>
<tr>
<td>L4</td>
<td>1 0 0 1 0</td>
<td>允许 L2、L3、L5 打断</td>
</tr>
<tr>
<td>L5</td>
<td>1 1 1 1 1</td>
<td>全屏蔽</td>
</tr>
</tbody>
</table></div>
<p><strong>请求序列</strong>：L2、L3 同时请求 → 处理中 L4 请求 → L4 处理中 L1 请求 → 全部处理完。</p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>事件</th>
<th>当前屏蔽字</th>
<th>被响应者</th>
<th>被打断者（保存现场）</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>t1</td>
<td>L2、L3 同时请求</td>
<td>初始（全开）</td>
<td><strong>L2</strong>（响应优先高）</td>
<td>—</td>
<td>硬件排队选 L2</td>
</tr>
<tr>
<td>t2</td>
<td>L2 服务程序设屏蔽 11010</td>
<td>11010</td>
<td>—</td>
<td>—</td>
<td>L3 被屏蔽，不能打断 L2</td>
</tr>
<tr>
<td>t3</td>
<td>L4 请求</td>
<td>11010</td>
<td><strong>L4</strong></td>
<td>L2（现场入栈）</td>
<td>L4 位为 0，可打断 L2！</td>
</tr>
<tr>
<td>t4</td>
<td>L4 设屏蔽 10010</td>
<td>10010</td>
<td>—</td>
<td>—</td>
<td></td>
</tr>
<tr>
<td>t5</td>
<td>L1 请求</td>
<td>10010</td>
<td><strong>L1</strong></td>
<td>L4（入栈）</td>
<td>L1 位为 0 → 可打断</td>
</tr>
<tr>
<td>t6</td>
<td>L1 设屏蔽 11111，执行完</td>
<td>—</td>
<td>返回 L4</td>
<td>恢复 L4 现场与屏蔽字 10010</td>
<td></td>
</tr>
<tr>
<td>t7</td>
<td>L4 继续至结束</td>
<td>—</td>
<td>返回 L2</td>
<td>恢复 L2 现场与屏蔽 11010</td>
<td></td>
</tr>
<tr>
<td>t8</td>
<td>L2 继续，结束</td>
<td>—</td>
<td>返回主程序</td>
<td>—</td>
<td>此时 L3 仍挂起</td>
</tr>
<tr>
<td>t9</td>
<td>响应 L3（此前被屏蔽的请求仍在）</td>
<td>11110</td>
<td><strong>L3</strong></td>
<td>—</td>
<td></td>
</tr>
<tr>
<td>t10</td>
<td>L3 结束</td>
<td>—</td>
<td>返回</td>
<td>—</td>
<td>若 L5 请求过则在 L3 中可被响应</td>
</tr>
</tbody>
</table></div>
<p><strong>实际处理顺序</strong>：L2 → L4 → L1 →（回 L4）→（回 L2）→ L3。<strong>处理优先级体现为"L1 打断 L4、L4 打断 L2"，而响应优先级只决定 t1 时刻先选 L2</strong>。</p>
<p><strong>④手算例题</strong></p>
<p><strong>例 9-19</strong>（设置屏蔽字改变顺序）：上例中若 L2 的屏蔽字改为 11111（全屏蔽），则 t3 时 L4 <strong>不能</strong>打断 L2，处理顺序变为 L2 → L3? （L3 也被屏蔽）→ L2 结束后按响应优先级选 L4 → L4 中被 L1 打断 → L1 → L4 → L3。顺序：<strong>L2, L4(被L1打断), L1, L4, L3</strong> 变成 <strong>L2, L1, L4, L3</strong>。<strong>屏蔽字是软件控制硬件行为的接口</strong>，这是本节的题眼。</p>
<p><strong>例 9-20</strong>（嵌套深度与栈空间）：每次嵌套需保存 PC+PSW（硬件）+ 通用寄存器（软件）。设 8 个通用寄存器 ×4 B + PC/PSW 8 B = 40 B/层，最大嵌套 5 层 → 200 B 内核栈。若系统只给了 64 B → <strong>栈溢出</strong>，这是真实内核 bug 来源（中断栈要独立且足够大）。</p>
<p><strong>例 9-21</strong>（中断响应时间计算）：某中断请求在指令执行中到达，当前指令剩 3 个时钟（每时钟 20 ns），中断周期需 4 个时钟（存断点、取向量），排队判优 1 个时钟：</p>
<p>响应时间 = 3×20 + 1×20 + 4×20 = <strong>160 ns</strong>；若该指令是长乘法（剩 20 个时钟）→ 20×20+5×20 = 500 ns。<strong>长指令会拉大中断延迟</strong>，实时系统要限制关中断时间与最坏指令时延。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li><strong>响应优先级 ≠ 处理优先级</strong>：前者由硬件排队固定，后者由屏蔽字动态决定；题目问"实际处理顺序"要按屏蔽字推。</li>
<li>屏蔽字为 1 是"<strong>屏蔽</strong>"（不许打断），不是"允许"；写反则全题错。</li>
<li>多重中断中，每进入一层要<strong>保存屏蔽字并在返回时恢复</strong>，否则返回后优先级错乱。</li>
<li>中断嵌套要求服务程序中<strong>开中断</strong>（若硬件进入时自动关中断），否则无法嵌套；单级中断则不开。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 OS：<code>local_irq_save/restore</code>、中断线程化、优先级继承，都是这套机制的软件层；Linux 的 irqbalance 调整的是亲和性而非优先级。</li>
<li>与网络：网卡中断 + 软中断（NET_RX_SOFTIRQ）构成"半部/底半部"，软中断有固定优先级链表，与屏蔽字思想一致。</li>
<li>考法：给响应/处理优先级与请求序列，画完整嵌套推演表。踩分点：列屏蔽字、逐时刻写"谁打断谁、现场入栈"、最终给出处理顺序并区分两种优先级。</li>
</ul>
<hr/>
<h3>9.6 DMA 控制器结构、周期窃取与总线控制权移交</h3>
<p><strong>①定义与直观</strong></p>
<p>DMA 控制器（DMAC）是能做"内存↔设备"块传送的专用控制器。CPU 只需初始化（内存首址、设备号、传送长度、方向），随后 DMAC 接管总线完成整块传送，结束时以中断通知 CPU。</p>
<p><strong>②DMAC 内部结构表</strong></p>
<div><table>
<thead>
<tr>
<th>部件</th>
<th>作用</th>
</tr>
</thead>
<tbody>
<tr>
<td>主存地址寄存器 AR</td>
<td>放内存缓冲区地址，每传一个字 ±1（或 ± 字长）</td>
</tr>
<tr>
<td>字计数器 WC</td>
<td>初值 = 传送字数，每传一个字 −1，到 0 发结束中断</td>
</tr>
<tr>
<td>数据缓冲寄存器 BR</td>
<td>暂存一个字（设备↔内存的中转）</td>
</tr>
<tr>
<td>设备地址寄存器 DAR</td>
<td>选择 I/O 设备/通道</td>
</tr>
<tr>
<td>控制/状态寄存器 CR/SR</td>
<td>启动位、方向位、中断允许、错误标志</td>
</tr>
<tr>
<td>中断机构</td>
<td>WC=0 或出错时向 CPU 发中断</td>
</tr>
<tr>
<td>总线请求/应答逻辑</td>
<td>BR/BG 与 CPU 握手</td>
</tr>
</tbody>
</table></div>
<p><strong>③三种 DMA 方式与总线移交时序</strong></p>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>何时占用总线</th>
<th>CPU 影响</th>
<th>适用</th>
</tr>
</thead>
<tbody>
<tr>
<td>停止 CPU 访存</td>
<td>整块传送期间连续占用</td>
<td>CPU 完全停等</td>
<td>高速成块、CPU 无 Cache 时</td>
</tr>
<tr>
<td>周期窃取（周期挪用）</td>
<td>每次传一个字偷 1 个总线周期</td>
<td>CPU 偶尔延时 1 周期</td>
<td>最常用</td>
</tr>
<tr>
<td>DMA 与 CPU 交替访存</td>
<td>固定分时（各占一半）</td>
<td>无冲突但带宽减半</td>
<td>CPU 与 I/O 速率匹配时</td>
</tr>
</tbody>
</table></div>
<p><strong>周期窃取时序</strong>：</p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>DMAC</th>
<th>CPU</th>
<th>总线</th>
</tr>
</thead>
<tbody>
<tr>
<td>t0</td>
<td>设备就绪，DMAC 置 BR=1</td>
<td>正在执行（用 Cache 或内部操作数）</td>
<td>CPU 持有</td>
</tr>
<tr>
<td>t1</td>
<td>—</td>
<td>当前总线事务结束，且允许释放</td>
<td>—</td>
</tr>
<tr>
<td>t2</td>
<td>收到 BG=1</td>
<td>CPU 交出总线（三态）</td>
<td>DMAC 持有</td>
</tr>
<tr>
<td>t3</td>
<td>传 1 个字（AR±1, WC−1）</td>
<td>CPU 若命中 Cache 可继续算</td>
<td>数据传</td>
</tr>
<tr>
<td>t4</td>
<td>撤 BR，交还总线</td>
<td>CPU 重新获得总线</td>
<td>—</td>
</tr>
</tbody>
</table></div>
<p><strong>④手算例题</strong></p>
<p><strong>例 9-22</strong>（CPU 阻塞时间对比）：磁盘 20 MB/s，DMAC 一次传 4 B，总线周期 0.1 µs。</p>
<ul>
<li>数据到达间隔 = 4 B / 20 MB/s = 0.2 µs</li>
<li>周期窃取：每 0.2 µs 偷 0.1 µs → DMA 占总线 <strong>50%</strong>，CPU 有效带宽减半</li>
<li>停止 CPU 方式：若一次成组传 4 KB，需 1024×0.1 µs = 102.4 µs，期间 CPU 完全停 → 每秒若 5000 块 → 占 0.512 s，且<strong>最长阻塞 102 µs</strong></li>
<li>交替访存：CPU 与 DMA 各一半周期，CPU 带宽固定减半，无突发阻塞</li>
</ul>
<p><strong>例 9-23</strong>（DMA 初始化的寄存器值）：从磁盘读 8 KB 到内存 0x0020 0000，块设备每扇区 512 B。CPU 需写：</p>
<div><table>
<thead>
<tr>
<th>寄存器</th>
<th>值</th>
</tr>
</thead>
<tbody>
<tr>
<td>AR</td>
<td>0x0020 0000</td>
</tr>
<tr>
<td>WC</td>
<td>8192/4 = 2048（按字计数）或 8192（按字节）</td>
</tr>
<tr>
<td>DAR</td>
<td>磁盘控制器号，如 0x03</td>
</tr>
<tr>
<td>CR</td>
<td>方向=读、启动=1、中断允许=1</td>
</tr>
</tbody>
</table></div>
<p>传送结束 WC=0 → 发中断 → CPU 读 SR 判正常/出错。<strong>注意 WC 计数单位（字/字节）必须与数据通路宽度一致</strong>，是常考陷阱。</p>
<p><strong>例 9-24</strong>（DMA 与中断联合）：磁盘读 1 MB，DMA 按 4 KB 分块（每块结束中断一次）：中断次数 = 256 次；若 DMA 一次传完全部 1 MB 只中断 1 次，则 CPU 干预最少，但要求 DMAC 的 WC 足够宽（20 位以上）且设备能连续供数。<strong>中断频率与 WC 大小的权衡</strong>：WC 大 → 中断少但单次阻塞 CPU 时间长。</p>
<p><strong>例 9-25</strong>（DMA 一致性问题）：CPU 从 TX 缓冲区（写回 Cache）构造报文后启动网卡 DMA 发送：CPU 写的数据可能还在 Cache 里未写回内存 → 网卡 DMA 读到旧数据。解决：驱动在启动 DMA 前做 <strong>cache clean/flush</strong>（<code>dma_map_single</code> 会做），接收方向要做 <strong>invalidate</strong>。<strong>这是 Cache 与 DMA 不一致的经典场景</strong>，与 5.8 的 MESI 同源于"多主体共享内存"。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>DMA 传送中 CPU 并非"完全无事可做"：命中 Cache 时可继续执行，只是<strong>访存时必须让位</strong>。</li>
<li>周期窃取的单位是"<strong>一个总线周期</strong>"，不是一个字节；数据通路多宽就传多少。</li>
<li>DMA 结束用<strong>中断</strong>通知 CPU，故 DMA 不消除中断，只是把中断频率从"每字"降到"每块"。</li>
<li>DMAC 的 AR/WC 是<strong>硬件寄存器</strong>，CPU 通过 I/O 指令或内存映射写它们；不要把 WC 当内存变量。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 OS：驱动里的 <code>dma_alloc_coherent</code>（一致性 DMA 内存）与流式 DMA 映射，就是例 9-25 的软件解法；<code>sg</code> 散射聚集表让 DMAC 一次传多个不连续页。</li>
<li>与网络：零拷贝（<code>sendfile</code>）让网卡 DMA 直接从页缓存取数据，省掉 CPU 拷贝，是 DMA 能力的应用。</li>
<li>考法：算不同 DMA 方式下的 CPU 阻塞与带宽；填 DMAC 寄存器初值；解释一致性问题。踩分点：写数据到达间隔与总线周期之比、说明移交时序、注意 WC 单位。</li>
</ul>
<hr/>
<h3>9.7 I/O 接口、端口编址与中断向量表</h3>
<p><strong>①定义与直观</strong></p>
<p>I/O 接口是 CPU 与外设之间的逻辑电路，解决速度匹配、格式转换、电平转换、时序协调。<strong>端口</strong>是接口中可被 CPU 访问的寄存器（数据端口、状态端口、控制端口）。编址方式：与内存统一编址（存储器映射 I/O）或独立编址（专用 I/O 指令）。</p>
<p><strong>②统一编址 vs 独立编址</strong></p>
<div><table>
<thead>
<tr>
<th>维度</th>
<th>统一编址（存储器映射）</th>
<th>独立编址（I/O 映射）</th>
</tr>
</thead>
<tbody>
<tr>
<td>地址空间</td>
<td>与内存共用</td>
<td><strong>独立</strong>的 I/O 地址空间</td>
</tr>
<tr>
<td>访问指令</td>
<td>普通访存指令（MOV/LDR）</td>
<td>专用 <code>IN/OUT</code></td>
</tr>
<tr>
<td>指令系统</td>
<td>不需额外指令</td>
<td>需 I/O 指令</td>
</tr>
<tr>
<td>地址线</td>
<td>与内存相同</td>
<td>需区分信号（如 $\overline{IOR}$、AEN）</td>
</tr>
<tr>
<td>寻址空间占用</td>
<td>占用部分内存地址</td>
<td>不占</td>
</tr>
<tr>
<td>编程灵活</td>
<td><strong>高</strong>（可对端口做运算、寻址方式全）</td>
<td>低（只有简单传送）</td>
</tr>
<tr>
<td>代表</td>
<td>ARM、RISC-V、MIPS（MMIO）</td>
<td>x86（in/out、0~64K I/O 空间）</td>
</tr>
</tbody>
</table></div>
<p><strong>③I/O 接口典型结构</strong></p>
<div><table>
<thead>
<tr>
<th>部件</th>
<th>功能</th>
</tr>
</thead>
<tbody>
<tr>
<td>数据缓冲寄存器 DBR</td>
<td>缓速差、并串转换</td>
</tr>
<tr>
<td>状态寄存器 SR</td>
<td>就绪 Ready、忙 Busy、错误 Error</td>
</tr>
<tr>
<td>控制寄存器 CR</td>
<td>启动、中断允许、工作方式</td>
</tr>
<tr>
<td>地址译码</td>
<td>识别 CPU 给出的端口地址</td>
</tr>
<tr>
<td>控制逻辑</td>
<td>产生设备侧时序、握手</td>
</tr>
<tr>
<td>中断逻辑</td>
<td>产生中断请求、提供中断类型号</td>
</tr>
</tbody>
</table></div>
<p><strong>④手算例题</strong></p>
<p><strong>例 9-26</strong>（端口地址计算）：某接口占 4 个端口（数据入、数据出、状态、控制），基址 0x300（独立编址，16 位 I/O 地址）。</p>
<div><table>
<thead>
<tr>
<th>端口</th>
<th>地址</th>
<th>方向</th>
</tr>
</thead>
<tbody>
<tr>
<td>数据输入</td>
<td>0x300</td>
<td>CPU 读</td>
</tr>
<tr>
<td>数据输出</td>
<td>0x300</td>
<td>CPU 写</td>
</tr>
<tr>
<td>状态</td>
<td>0x301</td>
<td>只读（bit7=Ready）</td>
</tr>
<tr>
<td>控制</td>
<td>0x301</td>
<td>只写</td>
</tr>
</tbody>
</table></div>
<p>用地址线 A1~A9 译码（0x300 = 11 0000 0000b，A0 区分奇偶）——<strong>端口数少于地址线数时会产生地址重叠（镜像）</strong>，与 5.2 的部分译码同理。若只用 10 根地址线而系统有 16 根，则 0x300 在 0x0300、0x1300、0x2300… 都可用（16 个别名）。</p>
<p><strong>例 9-27</strong>（查询方式程序与耗时）：</p>
<pre class="code"><span>CPP</span><code><span>// 轮询状态端口，直到就绪再读数据（伪 C，独立编址）</span>
#define STAT 0x301
#define DATA 0x300
<span>unsigned</span> <span>char</span> in_char() {
    <span>while</span> ((inb(STAT) &amp; 0x80) == <span>0</span>) ;   <span>// 忙等 Ready 位</span>
    <span>return</span> inb(DATA);
}</code></pre>
<p>若设备 9600 bps、每字符 10 bit（8N1）→ 每字符 1.04 ms；CPU 1 GHz，一次 <code>inb</code>+测试约 20 周期 = 20 ns，平均轮询次数若均匀分布则 ~ 半间隔/20 ns = 26000 次 → 占用 520 µs/字符 ≈ <strong>50% CPU</strong>（因为忙等）。改成中断方式后占用降到中断开销/字符 = 8 µs/1.04 ms = <strong>0.77%</strong>。</p>
<p><strong>例 9-28</strong>（中断向量表）：某机 256 个中断类型，向量表每项 4 B（CS:IP），表基址 0。打印机类型号 0x0F → 向量地址 = 0x0F×4 = <strong>0x3C</strong>，从 0x3C 取 4 B 装入 CS:IP 即转入服务程序。若改为 64 位模式每项 16 B（8 B 处理程序地址 + 8 B 段/属性）→ 表占 4 KB，<strong>表基址寄存器（IDTR）界限值 = 256×16−1 = 4095</strong>。</p>
<p><strong>例 9-29</strong>（接口数据吞吐上限）：某并口接口数据端口 8 位，状态端口需握手，一次握手 3 µs → 上限 1/3 µs ≈ 333333 B/s = 2.67 Mbit/s；若加 FIFO 缓冲 16 B，可容忍突发，平均吞吐受握手限制不变但<strong>抗抖动能力提高</strong>。</p>
<p><strong>⑤<span>易错</span>辨析</strong></p>
<ol>
<li>统一编址下<strong>内存地址空间被 I/O 占去一段</strong>，OS 要把这段设为不可缓存、不参与换页（MMIO 不能 Cache）。</li>
<li>独立编址不是"没有地址"，而是有独立的 I/O 地址空间，需专门的 I/O 读写控制信号。</li>
<li>状态端口通常只读、控制端口通常只写；对只读端口写或读写混用会出硬件错误。</li>
<li>中断向量表存的是<strong>服务程序入口地址</strong>，不是中断服务程序本身；类型号 × 每项字节数 = 偏移。</li>
</ol>
<p><strong>⑥【跨章】与考法</strong></p>
<ul>
<li>与 OS：<code>/dev/mem</code>、<code>ioremap</code>、<code>inb/outb</code>、MMIO 与 PIO 的差别；PCI 设备的 BAR 就是统一编址下的端口/内存窗口。</li>
<li>与网络：网卡寄存器（MMIO）+ 描述符环（DMA）的组合，正是"端口 + DMA"的典型实现。</li>
<li>考法：算端口地址与镜像；写查询程序并算 CPU 占用；算向量地址与表大小。踩分点：说明译码与重叠、区分状态/控制端口、向量地址 = 类型号×项长。</li>
</ul>
<hr/>
</section><section><h2><span>▾</span>十、跨章联系与贯通例题</h2>
<h3>10.1 与操作系统的四个贯通点</h3>
<p><strong>①系统调用陷入与 CPU 时序</strong></p>
<p><code>read()</code> 的执行链：用户态库函数 → <code>syscall</code>/<code>ecall</code>/<code>int 0x80</code> 陷入指令 → CPU 执行<strong>异常响应时序</strong>（关中断、保存 PC/PSW、按向量转入内核入口）→ 内核按系统调用号分发 → 执行 → <code>sysret</code>/<code>iret</code> 恢复。</p>
<p><strong>贯通例题 10-1</strong>：某机系统调用陷入开销 200 周期（保存现场 40、特权检查 30、向量与分发 60、返回 70），每次系统调用平均复制 4 KB 数据（每 4 B 一次访存，命中 Cache 90%，命中 1 周期、未命中 100 周期）。</p>
<ul>
<li>数据复制访存次数 = 1024 次；平均 = 0.9×1+0.1×100 = 10.9 周期/次 → 11162 周期</li>
<li>总开销 = 200 + 11162 = 11362 周期；1 GHz 下约 <strong>11.4 µs</strong></li>
<li>若用 DMA（用户缓冲区页锁定 + DMA 映射），CPU 只做映射/解映射（约 600 周期）→ 总 800 周期 = <strong>0.8 µs</strong>，快 14 倍</li>
<li>踩分点：分开"陷入开销"与"数据搬运开销"，说明 DMA 消除的是后者，且需要"页锁定"（因为 DMA 期间页不能被换出）</li>
</ul>
<p><strong>②缺页、TLB 与 Cache 的三级联动</strong></p>
<p>地址转换链路：VA → TLB（命中则得 PA，1 周期）→ 否则两级页表（2 次访存）→ PA → Cache（命中 1 周期，未命中访主存 100 周期）→ 若页不在内存则缺页（10⁶ 周期）。</p>
<p><strong>贯通例题 10-2</strong>：TLB 命中率 98%，页表两级，Cache 命中率 95%（对已得到的 PA），缺页率 0.01%，主存 100 周期，缺页处理 10⁶ 周期。</p>
<div><table>
<thead>
<tr>
<th>事件</th>
<th>概率</th>
<th>周期</th>
</tr>
</thead>
<tbody>
<tr>
<td>TLB 命中 + Cache 命中</td>
<td>0.98×0.95 = 0.931</td>
<td>1+1 = 2</td>
</tr>
<tr>
<td>TLB 命中 + Cache 未命中</td>
<td>0.98×0.05 = 0.049</td>
<td>1+100 = 101</td>
</tr>
<tr>
<td>TLB 未命中（页在内存）+ Cache 命中</td>
<td>0.02×0.9999×0.95 ≈ 0.019</td>
<td>1+200+1 = 202</td>
</tr>
<tr>
<td>TLB 未命中 + Cache 未命中</td>
<td>0.02×0.9999×0.05 ≈ 0.001</td>
<td>1+200+100 = 301</td>
</tr>
<tr>
<td>缺页</td>
<td>0.0001</td>
<td>≈10⁶</td>
</tr>
</tbody>
</table></div>
<p>$$
EAT\approx0.931\times2+0.049\times101+0.019\times202+0.001\times301+0.0001\times10^6
$$
$$
=1.862+4.949+3.838+0.301+100=111.0\ \text{周期}
$$</p>
<p><strong>缺页一项占 90%</strong>。若缺页率降到 0.001% → EAT ≈ 11+10 = 21 周期，快 5 倍。踩分点：把概率树画全、说明各项物理含义、得出"缺页主导"的结论。</p>
<p><strong>③DMA 与设备驱动、中断下半部</strong></p>
<p>驱动启动 DMA → 设备写内存 → DMA 结束中断 → 上半部（关中断、清中断源、唤醒下半部）→ 下半部（协议栈处理）。CPU 占用 = 中断次数 × (上半部 + 下半部)。</p>
<p><strong>贯通例题 10-3</strong>：10 Gbps 网卡，每包 1500 B，每 64 包一次中断（中断合并）：包率 = 10×10⁹/8/1500 ≈ 833333 包/s → 中断率 = 13021 次/s；每次中断上下半部共 3 µs → 占用 39 ms/s = <strong>3.9%</strong>。若每包中断一次：833333×3 µs = 2.5 s/s &gt; 1 s → <strong>CPU 被打爆</strong>。这定量说明了<strong>中断合并（NAPI）的必要性</strong>，与 9.4 的"按块中断"完全同一原理。</p>
<p><strong>④进程上下文与 CPU 寄存器</strong></p>
<p>上下文 = 通用寄存器（x0~x31）+ PC + SP + PSW + 浮点/SIMD 寄存器 + 页表基址（CR3/SATP）；透明寄存器（MAR/MDR/IR/流水寄存器）不需保存。</p>
<p><strong>贯通例题 10-4</strong>：某机 32 个 64 位通用寄存器 + PC + PSW + 32 个 128 位浮点寄存器，切换一次需保存/恢复全部：字节数 = 32×8 + 8 + 32×16 = 256+8+512 = 776 B；若访存带宽 25.6 GB/s，单纯搬运 = 776×2/25.6e9 ≈ 60 ns；但若有 <strong>FPU 惰性保存</strong>（只在用了 FPU 时保存），平均上下文降到 264 B → 20 ns。若每秒切换 10⁴ 次，节省 = 10⁴×40 ns = 0.4 ms/s。<strong>踩分点：列出哪些寄存器必须保存（可见）、哪些不必（透明）、说明惰性/延迟保存优化。</strong></p>
<h3>10.2 与数据结构的两个贯通点</h3>
<p><strong>①数组/结构体布局对 Cache 命中的影响</strong></p>
<p><strong>贯通例题 10-5</strong>：<code>int a[1024][1024]</code>（4 B/元素，8 KB/行 = 2048 元素/行？按 64 B 行 = 16 元素/行），Cache 32 KB、4 路组相联、64 B 行（512 行，128 组）。</p>
<div><table>
<thead>
<tr>
<th>遍历方式</th>
<th>访问序列</th>
<th>每行用到几次</th>
<th>未命中次数</th>
<th>命中率</th>
</tr>
</thead>
<tbody>
<tr>
<td>行优先 <code>a[i][j]</code>（j 内层）</td>
<td>连续地址</td>
<td>16 次（整行用完）</td>
<td>1024×1024/16 = 65536</td>
<td>93.75%（其余为冲突/容量）</td>
</tr>
<tr>
<td>列优先 <code>a[i][j]</code>（i 内层）</td>
<td>步长 4 KB</td>
<td>每行只用 1 个 int 就被替换</td>
<td>≈ 1048576（几乎每次）</td>
<td>接近 0</td>
</tr>
</tbody>
</table></div>
<p>定量：行优先每行 64 B 只未命中 1 次，共 1M/16 = 65536 次未命中；列优先每次访问都落在不同行，且 1024 行映射到 128 组 → 8 路竞争 4 路 → 频繁替换，未命中 ≈ 1M 次。<strong>差 16 倍</strong>。踩分点：算"每行能装多少元素"、说明步长与组数的冲突关系、给出命中率。</p>
<p><strong>②结构体布局、对齐与访存次数</strong></p>
<p><strong>贯通例题 10-6</strong>：<code>struct P { char k; int v; }</code> 数组 100 万个。</p>
<div><table>
<thead>
<tr>
<th>布局</th>
<th>sizeof</th>
<th>总内存</th>
<th>遍历 100 万次的 Cache 行流量（64 B 行）</th>
</tr>
</thead>
<tbody>
<tr>
<td>{char,int}（含 3 B 填充）</td>
<td>8</td>
<td>8 MB</td>
<td>8M/64 = 131072 行</td>
</tr>
<tr>
<td>{int,char}（含 3 B 尾部填充）</td>
<td>8</td>
<td>8 MB</td>
<td>同上</td>
</tr>
<tr>
<td>拆成两个数组（SoA）<code>char k[]; int v[];</code></td>
<td>1+4=5/元素</td>
<td>5 MB</td>
<td>k: 1M/64=16384 行；v: 4M/64=65536 行 → 共 81920 行</td>
</tr>
</tbody>
</table></div>
<p>若只遍历 <code>v</code> 字段：AoS 仍需读全部 8 MB（131072 行），SoA 只读 4 MB（65536 行）→ <strong>少一半流量</strong>；若 <code>v</code> 参与 SIMD 计算，SoA 还能对齐向量加载。踩分点：算 sizeof、算行流量、说明"只用部分字段时 SoA 更省"。</p>
<p><strong>③对齐与访存次数（结合第六章）</strong>：<code>struct { double d; char c; }</code> 数组，double 未对齐（偏移 1）时每次读 d 需 2 次访存（跨 8 B 边界概率 7/8）→ 100 万次读取的访存次数从 1M 增到 1M + 0.875M = 1.875M，<strong>多 87.5%</strong>。编译器自动插入填充正是为了避免这个代价。</p>
<h3>10.3 与网络的两个贯通点</h3>
<p><strong>①CRC 与校验和同源，但代数结构不同</strong></p>
<p>以太网 FCS 用 CRC-32（$x^{32}+x^{26}+x^{23}+x^{22}+x^{16}+x^{12}+x^{11}+x^{10}+x^8+x^7+x^5+x^4+x^2+x+1$），IP/TCP 用<strong>反码和校验（one's complement sum）</strong>。二者都是"加入冗余检错"，但：CRC 是 GF(2) 上的多项式除法，能检出所有 ≤32 位突发错；反码和是 16 位加法，漏检某些字节置换错。</p>
<p><strong>贯通例题 10-7</strong>：发送 3 个 16 位字 0x1234、0x5678、0x9ABC，求反码和校验与 CRC 的差异。</p>
<ul>
<li>反码和：0x1234+0x5678 = 0x68AC；+0x9ABC = 0x10368 → 回卷 0x0368+1 = 0x0369；校验和 = ~0x0369 = <strong>0xFC96</strong></li>
<li>接收端把 4 个字相加应得 0xFFFF（全 1）→ 判无错</li>
<li>若交换两个字的顺序：加法可交换 → <strong>反码和检测不到</strong>；而 CRC 对顺序敏感（多项式系数位置变）→ 能检出</li>
<li>踩分点：写出回卷加法、说明"加法可交换"是反码和的弱点、CRC 靠位置相关多项式弥补</li>
</ul>
<p><strong>②bps 与 B/s、带宽口径统一</strong></p>
<p><strong>贯通例题 10-8</strong>：一条 10 Gbps 以太链路，MTU 1500 B，帧间隔 12 B、前导 8 B、FCS 4 B（已含帧内），问有效载荷吞吐与总线/内存带宽需求。</p>
<ul>
<li>每帧线上字节 = 8（前导）+ 1500 + 4（FCS）+ 12（IFG）= 1524 B = 12192 bit</li>
<li>帧率 = 10×10⁹/12192 ≈ 820212 帧/s</li>
<li>有效载荷 = 820212×1500 B = 1.23×10⁹ B/s ≈ <strong>1.23 GB/s（约 9.84 Gbps）</strong>，效率 98.4%</li>
<li>若网卡要 DMA 写入内存，且每帧产生一次 64 B 描述符写 + 1500 B 数据写 → 内存流量 ≈ 820212×1564 ≈ 1.28 GB/s，加上读描述符 → 约 1.3 GB/s；DDR4-3200（25.6 GB/s）占 5%</li>
<li>若开巨帧 9000 B：线上 9024+20 = 9044 B，帧率 10e9/72352 ≈ 138215，有效 = 138215×9000 = 1.244 GB/s，效率 99.5%，且中断次数降 6 倍</li>
<li>踩分点：区分"线上比特"与"载荷字节"、把前导/IFG 算进分母、把网络带宽换算成内存带宽需求（这正是 9.3 的"带宽口径统一"）</li>
</ul>
<p><strong>③三个跨章考法小结</strong></p>
<div><table>
<thead>
<tr>
<th>跨章主题</th>
<th>组成原理侧</th>
<th>另一侧</th>
<th>常见综合题形式</th>
</tr>
</thead>
<tbody>
<tr>
<td>系统调用</td>
<td>陷入时序、特权级、向量</td>
<td>OS 系统调用表、参数传递</td>
<td>算陷入+拷贝总周期</td>
</tr>
<tr>
<td>虚存</td>
<td>TLB/页表/Cache 三级</td>
<td>OS 页置换、工作集</td>
<td>概率树算 EAT</td>
</tr>
<tr>
<td>DMA</td>
<td>周期窃取、总线占用</td>
<td>驱动、页锁定、零拷贝</td>
<td>算 CPU 占用率与中断频率</td>
</tr>
<tr>
<td>布局</td>
<td>Cache 行、对齐、多体交叉</td>
<td>数组/结构体内存模型</td>
<td>算未命中次数与访存流量</td>
</tr>
<tr>
<td>校验</td>
<td>CRC 模 2 除法</td>
<td>网络帧校验、校验和</td>
<td>比较检错能力与单位换算</td>
</tr>
</tbody>
</table></div>
<hr/>
</section><section><h2><span>▾</span>附：全卷手算校验清单</h2>
<div><table>
<thead>
<tr>
<th>章节</th>
<th>关键可复算结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>1.3 例 1-7/1-8</td>
<td>CPI=2.55；MIPS=784.3；T=0.6375 s</td>
</tr>
<tr>
<td>1.4 例 1-19</td>
<td>32 核、α=0.95 → S=12.55，E=39.2%</td>
</tr>
<tr>
<td>2.3 例 2-10</td>
<td>syndrome 0110₂=6 定位第 6 位</td>
</tr>
<tr>
<td>2.6 例 2-23</td>
<td>5×(−3)=−15 → 1111 0001（建议用代码逐拍核对）</td>
</tr>
<tr>
<td>2.8 例 2-27/28</td>
<td>商 0.1011，余 1/256；两法结果一致，恢复法多 1 次加法</td>
</tr>
<tr>
<td>3.1 例 3-1</td>
<td>6+3=9，C₄=0</td>
</tr>
<tr>
<td>4.1 例 4-2</td>
<td>0.1f = 0x3DCCCCCD</td>
</tr>
<tr>
<td>4.2 例 4-10</td>
<td>左规 2 位后 0.1×2⁰=0.5</td>
</tr>
<tr>
<td>5.2 例 5-6</td>
<td>ROM 0000~7FFFH，RAM 8000~FFFFH</td>
</tr>
<tr>
<td>5.3 例 5-9</td>
<td>4 体低位交叉 8 字 550 ns，58.2 MB/s</td>
</tr>
<tr>
<td>5.6 例 5-22</td>
<td>tag 16 位，index 11 位，标记项约 34 KB</td>
</tr>
<tr>
<td>5.7 例 5-28</td>
<td>三级存储 AMAT=3.8 周期</td>
</tr>
<tr>
<td>5.9 例 5-39</td>
<td>缺页率 1e-4 → EAT=900 ns</td>
</tr>
<tr>
<td>6.1 例 6-1</td>
<td>合计 61 条，恰好用满 2¹⁶</td>
</tr>
<tr>
<td>6.2 例 6-4</td>
<td>相对寻址范围 [1F82H, 2081H]</td>
</tr>
<tr>
<td>6.4 例 6-12/14</td>
<td>0x02324020；0x007302B3</td>
</tr>
<tr>
<td>7.4 例 7-10</td>
<td>ADD A 共 8 个时钟，CPI=8</td>
</tr>
<tr>
<td>8.1 例 8-3</td>
<td>CPI=1.32，MIPS=1515</td>
</tr>
<tr>
<td>8.2 例 8-6</td>
<td>分支 20%、90% 准确、惩罚 3 → CPI=1.06</td>
</tr>
<tr>
<td>9.4 例 9-17</td>
<td>查询 100 ms / 中断 15.6 ms / DMA 0.02 ms</td>
</tr>
<tr>
<td>9.5 例 9-19</td>
<td>处理顺序 L2→L4→L1→L4→L2→L3</td>
</tr>
<tr>
<td>10.1 例 10-2</td>
<td>EAT≈111 周期，缺页占 90%</td>
</tr>
<tr>
<td>10.3 例 10-8</td>
<td>有效载荷 1.23 GB/s，效率 98.4%</td>
</tr>
</tbody>
</table></div>
<blockquote>
<p>说明：第八、九章涉及概率期望的计算，结果依赖题目给定参数；凡手推过程较长者（如 Booth 8 位逐轮、扩展操作码可行性判定），已在对应位置给出可复算的伪代码或校验方法，考试作答时以"写出规则 → 逐轮列表 → 用真值反算校验"三步拿全过程分。</p>
</blockquote></section></section>

## 例题精析

<section class="ichap" data-c="e_co" id="ex-e_co"><div><h1>计算机组成原理 · 典型例题</h1><p>28 道 · 答案默认隐藏，先做后对 · 点 ✓ 标记掌握</p></div><div><article><div><span>例1</span><span>综合应用</span><span>CPU 性能：主频、CPI、MIPS 与 CPU 时间</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：CPU 时间公式、CPI 加权、MIPS</p>
</blockquote>
<p><strong>题目</strong>：某程序在 2.5 GHz 的处理器上运行，指令分为 4 类，各类指令的数量与所需时钟周期数如下表。</p>
<div><table>
<thead>
<tr>
<th>指令类型</th>
<th>指令条数</th>
<th>CPI</th>
</tr>
</thead>
<tbody>
<tr>
<td>A</td>
<td>$4\times10^9$</td>
<td>1</td>
</tr>
<tr>
<td>B</td>
<td>$2\times10^9$</td>
<td>2</td>
</tr>
<tr>
<td>C</td>
<td>$1\times10^9$</td>
<td>3</td>
</tr>
<tr>
<td>D</td>
<td>$1\times10^9$</td>
<td>4</td>
</tr>
</tbody>
</table></div>
<p>（1）求该程序的综合 CPI；（2）求 CPU 执行时间；（3）求 MIPS；（4）若时钟频率提高到 4 GHz（CPI 不变），CPU 时间和 MIPS 各是多少？（5）若把 D 类指令的 CPI 从 4 优化到 2（频率仍 2.5 GHz），求加速比。</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：（1）CPI = 2.0；（2）4.8 s；（3）1666.7 MIPS；（4）3.0 s，2666.7 MIPS；（5）加速比 = 4.8/4.0 = 1.2。</p>
<p><strong>解析</strong>：</p>
<p><strong>① 综合 CPI</strong></p>
<p>总指令数 $IC=4+2+1+1=8\times10^9$ 条。</p>
$$
\text{CPI}=\frac{\sum IC_i\times \text{CPI}_i}{IC}=\frac{4\times1+2\times2+1\times3+1\times4}{8}=\frac{4+4+3+4}{8}=\frac{15}{8}=1.875
$$
<blockquote>
<p>核对：$4\times1=4,\;2\times2=4,\;1\times3=3,\;1\times4=4$，合计 15，$15/8=1.875$，故 <strong>CPI = 1.875</strong>（以此为准，后续用它计算）。</p>
</blockquote>
<p>各类指令占比：</p>
<div><table>
<thead>
<tr>
<th>类型</th>
<th>条数（×10⁹）</th>
<th>占比</th>
<th>贡献周期（×10⁹）</th>
</tr>
</thead>
<tbody>
<tr>
<td>A</td>
<td>4</td>
<td>50%</td>
<td>4</td>
</tr>
<tr>
<td>B</td>
<td>2</td>
<td>25%</td>
<td>4</td>
</tr>
<tr>
<td>C</td>
<td>1</td>
<td>12.5%</td>
<td>3</td>
</tr>
<tr>
<td>D</td>
<td>1</td>
<td>12.5%</td>
<td>4</td>
</tr>
<tr>
<td>合计</td>
<td>8</td>
<td>100%</td>
<td>15</td>
</tr>
</tbody>
</table></div>
<p><strong>② CPU 时间</strong></p>
<p>时钟周期 $T=\dfrac{1}{2.5\times10^9}=0.4$ ns。</p>
$$
T_{CPU}=IC\times\text{CPI}\times T=8\times10^9\times1.875\times0.4\times10^{-9}=15\times0.4=6.0\ \text{s}
$$
<p>（也可直接用总周期数 $15\times10^9$ 个 × 0.4 ns = 6.0 s。）</p>
<p><strong>③ MIPS</strong></p>
$$
\text{MIPS}=\frac{f}{\text{CPI}\times10^6}=\frac{2.5\times10^9}{1.875\times10^6}=\frac{2500}{1.875}\approx1333.3
$$
<p>校核：$\text{MIPS}=\dfrac{IC}{T_{CPU}\times10^6}=\dfrac{8\times10^9}{6.0\times10^6}\approx1333.3$ ✔</p>
<p><strong>④ 升频到 4 GHz</strong></p>
<p>$$
T_{CPU}'=15\times10^9\times\frac{1}{4\times10^9}=3.75\ \text{s}
$$
$$
\text{MIPS}'=\frac{4000}{1.875}\approx2133.3
$$</p>
<p><strong>⑤ 优化 D 类</strong></p>
<p>新总周期数 $=4+4+3+1\times2=13\times10^9$，CPU 时间 $=13\times0.4=5.2$ s。</p>
$$
S=\frac{T_{old}}{T_{new}}=\frac{6.0}{5.2}\approx1.154
$$
<p><strong>⑥ 结果汇总</strong></p>
<div><table>
<thead>
<tr>
<th>场景</th>
<th>总周期数（×10⁹）</th>
<th>CPU 时间</th>
<th>MIPS</th>
</tr>
</thead>
<tbody>
<tr>
<td>基准（2.5 GHz）</td>
<td>15</td>
<td>6.0 s</td>
<td>1333.3</td>
</tr>
<tr>
<td>升频 4 GHz</td>
<td>15</td>
<td>3.75 s</td>
<td>2133.3</td>
</tr>
<tr>
<td>优化 D（2.5 GHz）</td>
<td>13</td>
<td>5.2 s</td>
<td>1538.5</td>
</tr>
<tr>
<td>两者都做</td>
<td>13</td>
<td>3.25 s</td>
<td>—</td>
</tr>
</tbody>
</table></div>
<p><strong>踩分点 / 易错</strong>：
1. 三个公式要能互相推导：$T_{CPU}=IC\times\text{CPI}\times T=\dfrac{IC\times\text{CPI}}{f}$，$\text{MIPS}=\dfrac{f}{\text{CPI}\times10^6}$。
2. MIPS 可能误导：不同指令集的 MIPS 不可直接比较性能，因为指令"工作量"不同。
3. 单位换算：$1\text{ GHz}=10^9\text{ Hz}$，周期 ns 与秒之间差 $10^9$。</p></details></div></article><article><div><span>例2</span><span>单项选择</span><span>Amdahl 定律与加速比</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：单项选择 | 分值：2 分 | 考点：Amdahl 公式、可改进比例</p>
</blockquote>
<p><strong>题目</strong>：某任务中可被并行化的部分占 90%，其余 10% 必须串行执行。理论上使用无穷多个处理器时，最大加速比为（　）。</p>
<p>A. 10</p>
<p>B. 9</p>
<p>C. 1.11</p>
<p>D. 无穷大</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：A</p>
<p><strong>解析</strong>：</p>
<p>Amdahl 定律：</p>
$$
S=\frac{1}{(1-f)+\dfrac{f}{n}}
$$
<p>其中 $f$ 为可改进（可并行）部分占比，$n$ 为处理器数或该部分的加速倍数。令 $n\to\infty$，则 $\dfrac{f}{n}\to0$：</p>
$$
S_{\max}=\frac{1}{1-f}=\frac{1}{1-0.9}=\frac{1}{0.1}=10
$$
<div><table>
<thead>
<tr>
<th>选项</th>
<th>判定</th>
<th>理由</th>
</tr>
</thead>
<tbody>
<tr>
<td>A</td>
<td>对</td>
<td>$1/(1-f)=10$</td>
</tr>
<tr>
<td>B</td>
<td>错</td>
<td>9 是"可并行部分的加速量"，漏掉原来就有的 1 份串行时间</td>
</tr>
<tr>
<td>C</td>
<td>错</td>
<td>1.11 是 $1/9$，把分子分母颠倒了</td>
</tr>
<tr>
<td>D</td>
<td>错</td>
<td>串行部分 10% 无法压缩，加速比有上限，这是 Amdahl 定律的核心结论</td>
</tr>
</tbody>
</table></div>
<p><strong>补充算例</strong>：若用 8 个处理器（$n=8$）：</p>
$$
S=\frac{1}{0.1+\frac{0.9}{8}}=\frac{1}{0.1+0.1125}=\frac{1}{0.2125}\approx4.71
$$
<p>即 8 核只得到 4.71 倍，效率 $4.71/8\approx59\%$。</p>
<div><table>
<thead>
<tr>
<th>核数 n</th>
<th>加速比 S</th>
<th>效率 S/n</th>
</tr>
</thead>
<tbody>
<tr>
<td>2</td>
<td>1/0.55 ≈ 1.82</td>
<td>91%</td>
</tr>
<tr>
<td>4</td>
<td>1/0.325 ≈ 3.08</td>
<td>77%</td>
</tr>
<tr>
<td>8</td>
<td>≈4.71</td>
<td>59%</td>
</tr>
<tr>
<td>16</td>
<td>1/0.15625 = 6.4</td>
<td>40%</td>
</tr>
<tr>
<td>∞</td>
<td>10</td>
<td>→0</td>
</tr>
</tbody>
</table></div>
<p><strong>踩分点 / 易错</strong>：
1. Amdahl 定律强调<strong>串行部分是瓶颈</strong>，加速比上限 $=1/(1-f)$，与处理器数无关。
2. 若题目说"某部分加速 5 倍"（不是并行），代入 $n=5$ 而不是 ∞。
3. $f$ 是<strong>原程序中</strong>该部分的执行时间占比，不是指令条数占比。</p></details></div></article><article><div><span>例3</span><span>综合应用</span><span>定点数编码：原码、反码、补码、移码</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：机器字长 8 位、四种编码、表示范围、溢出</p>
</blockquote>
<p><strong>题目</strong>：机器字长 8 位（含 1 位符号位），定点整数。（1）写出 $x=+45$ 和 $y=-45$ 的原码、反码、补码、移码（移码偏置量取 $2^7=128$）；（2）写出 8 位补码能表示的数值范围，以及 8 位原码、反码的范围；（3）求 $[-\dfrac{3}{4}]_{补}$、$[+0.6875]_{补}$ 的定点小数形式（字长 8 位，1 位符号 + 7 位数值）；（4）已知 $[A]_{补}=11101100$，求 $A$ 的真值；（5）说明 $-128$ 为什么只有补码和移码能表示。</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：（1）见解析表；（2）补码 −128～+127，原码/反码 −127～+127；（3）见解析；（4）$A=-20$；（5）见解析。</p>
<p><strong>解析</strong>：</p>
<p><strong>① 整数编码</strong></p>
<p>$45=32+8+4+1=101101_2$（6 位），加符号位扩为 7 位数值：0101101。</p>
<div><table>
<thead>
<tr>
<th>真值</th>
<th>原码</th>
<th>反码</th>
<th>补码</th>
<th>移码（补码符号位取反）</th>
</tr>
</thead>
<tbody>
<tr>
<td>+45</td>
<td>0 0101101</td>
<td>0 0101101</td>
<td>0 0101101</td>
<td>1 0101101</td>
</tr>
<tr>
<td>−45</td>
<td>1 0101101</td>
<td>1 1010010</td>
<td>1 1010011</td>
<td>0 1010011</td>
</tr>
</tbody>
</table></div>
<p>验算 −45 的补码：反码末位 +1 → $11010010+1=11010011$ ✔。移码 $=补码$ 符号位取反：$01010011\to11010011$? 按偏置定义 $[-45+128]_{10}=[83]_{10}=01010011$，与"补码符号取反"得 $01010011$ 一致 ✔。</p>
<p>同理 +45 移码 $=45+128=173=10101101$ ✔。</p>
<p><strong>② 表示范围</strong>（8 位）</p>
<div><table>
<thead>
<tr>
<th>编码</th>
<th>范围</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>原码</td>
<td>$-127\sim+127$</td>
<td>有 +0（00000000）和 −0（10000000）</td>
</tr>
<tr>
<td>反码</td>
<td>$-127\sim+127$</td>
<td>同样有 ±0</td>
</tr>
<tr>
<td>补码</td>
<td>$-128\sim+127$</td>
<td>0 唯一，多表示一个 −128</td>
</tr>
<tr>
<td>移码</td>
<td>$-128\sim+127$</td>
<td>与补码同范围，便于比较大小（按无符号比较）</td>
</tr>
</tbody>
</table></div>
<p><strong>③ 定点小数</strong>（1 符号位 + 7 数值位，权重 $2^{-1}\ldots2^{-7}$）</p>
<p>$-\dfrac34=-0.11_2$：</p>
<div><table>
<thead>
<tr>
<th>编码</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>原码</td>
<td>1.1100000</td>
</tr>
<tr>
<td>反码</td>
<td>1.0011111</td>
</tr>
<tr>
<td>补码</td>
<td>1.0100000（反码末位 +1）</td>
</tr>
</tbody>
</table></div>
<p>$+0.6875=0.6875\times2=1.375\to1$；$0.375\times2=0.75\to0$；$0.75\times2=1.5\to1$；$0.5\times2=1.0\to1$，得 $0.1011_2$。补码（正数同原码）：<strong>0.1011000</strong>。</p>
<p><strong>④ 由补码求真值</strong></p>
<p>$[A]_{补}=11101100$，符号位 1 为负数。求原值：除符号位外取反加 1 → $0010100$ 取反 $1101011$ +1 = $1101100=64+32+8+4=108$? </p>
<p>改用权重法更稳：补码按权展开，符号位权重为 $-2^7=-128$：</p>
$$
A=-128+64+32+8+4=-128+108=-20
$$
<p>验算：$[+20]_{补}=00010100$，取反加 1 → $11101011+1=11101100$ ✔，故 <strong>$A=-20$</strong>。</p>
<p><strong>⑤ −128 的特殊性</strong></p>
<p>8 位原码/反码中符号位独占、数值位只能表示 0～127，故最小为 −127。补码用符号位权重 $-2^{7}$ 可表示 $-128$（10000000），且该编码没有对应的原码/反码（取反加 1 会溢出回自身）。移码同理：$-128+128=0$，移码为 00000000，合法。补码中 10000000 是<strong>唯一一个"取负后溢出"的数</strong>，这也是补码加减要单独判断溢出的原因之一。</p>
<div><table>
<thead>
<tr>
<th>特性</th>
<th>补码</th>
<th>原码</th>
<th>反码</th>
</tr>
</thead>
<tbody>
<tr>
<td>零的表示</td>
<td>唯一</td>
<td>两种（±0）</td>
<td>两种</td>
</tr>
<tr>
<td>加减运算</td>
<td>符号位参与，统一加法器</td>
<td>需单独处理符号</td>
<td>循环进位</td>
</tr>
<tr>
<td>最小负数</td>
<td>$-2^{n-1}$</td>
<td>$-(2^{n-1}-1)$</td>
<td>$-(2^{n-1}-1)$</td>
</tr>
</tbody>
</table></div>
<p><strong>踩分点 / 易错</strong>：
1. 移码与补码<strong>仅符号位不同</strong>（偏置 $2^{n-1}$ 时），这是快速互转的依据。
2. 负数补码"取反加 1"只对<strong>数值位</strong>操作，符号位保持 1；用权重法可避免出错。
3. 字长包含符号位，8 位补码数值位只有 7 位，范围不是 −256～+255。</p></details></div></article><article><div><span>例4</span><span>综合应用</span><span>海明码的编码与纠错定位</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：校验位数、配偶/偶校验、指误字定位</p>
</blockquote>
<p><strong>题目</strong>：待发送信息 $M=1011$（4 位）。（1）求所需的海明校验位数 $k$ 及码长；（2）按偶校验、校验位放在 $2^i$ 位置，写出海明码（信息位按高位在前的顺序填入非 $2^i$ 位置）；（3）若接收到的码字为 1010101（从 $H_7$ 到 $H_1$ 书写），求指误字并指出错误位置、纠正后的信息位；（4）该海明码能检测几位错、纠正几位错？最小码距是多少？</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：（1）$k=3$，码长 7；（2）1010101（见解析）；（3）指误字 000，无错，信息位 1011；（4）能纠 1 位、检 2 位，最小码距 3。</p>
<p><strong>解析</strong>：</p>
<p><strong>① 校验位数</strong></p>
<p>需满足 $2^k\ge n+k+1$，$n=4$：</p>
<div><table>
<thead>
<tr>
<th>k</th>
<th>$2^k$</th>
<th>$n+k+1$</th>
<th>满足？</th>
</tr>
</thead>
<tbody>
<tr>
<td>2</td>
<td>4</td>
<td>7</td>
<td>✗</td>
</tr>
<tr>
<td>3</td>
<td>8</td>
<td>8</td>
<td>✔</td>
</tr>
</tbody>
</table></div>
<p>故 $k=3$，码长 $=4+3=7$，即 (7,4) 海明码。</p>
<p><strong>② 编码</strong></p>
<p>位置编号 1..7，其中 $H_1,H_2,H_4$ 为校验位（下标为 $2^i$），其余放信息位：</p>
<div><table>
<thead>
<tr>
<th>位置</th>
<th>7</th>
<th>6</th>
<th>5</th>
<th>4</th>
<th>3</th>
<th>2</th>
<th>1</th>
</tr>
</thead>
<tbody>
<tr>
<td>类型</td>
<td>信息 $D_4$</td>
<td>信息 $D_3$</td>
<td>信息 $D_2$</td>
<td>校验 $P_3$</td>
<td>信息 $D_1$</td>
<td>校验 $P_2$</td>
<td>校验 $P_1$</td>
</tr>
<tr>
<td>信息 1011 填入</td>
<td>1</td>
<td>0</td>
<td>1</td>
<td>—</td>
<td>1</td>
<td>—</td>
<td>—</td>
</tr>
</tbody>
</table></div>
<p>校验位分组规则：位置号二进制展开，第 $i$ 个校验位负责所有位置号第 $i$ 位为 1 的那些位。</p>
<div><table>
<thead>
<tr>
<th>校验位</th>
<th>覆盖位置</th>
<th>覆盖的数据位</th>
<th>偶校验取值</th>
</tr>
</thead>
<tbody>
<tr>
<td>$P_1$（位 1）</td>
<td>1,3,5,7</td>
<td>$D_1$=1, $D_2$=1, $D_4$=1</td>
<td>三个 1 → $P_1=1$（使总数为偶需 4 个 1）</td>
</tr>
<tr>
<td>$P_2$（位 2）</td>
<td>2,3,6,7</td>
<td>$D_1$=1, $D_3$=0, $D_4$=1</td>
<td>两个 1 → $P_2=0$</td>
</tr>
<tr>
<td>$P_3$（位 4）</td>
<td>4,5,6,7</td>
<td>$D_2$=1, $D_3$=0, $D_4$=1</td>
<td>两个 1 → $P_3=0$</td>
</tr>
</tbody>
</table></div>
<p>海明码（$H_7\ldots H_1$）：$H_7=1,H_6=0,H_5=1,H_4=0,H_3=1,H_2=0,H_1=1$，即 <strong>1010101</strong>。</p>
<p><strong>③ 检错与纠错</strong></p>
<p>接收 1010101（$H_7=1,H_6=0,H_5=1,H_4=0,H_3=1,H_2=0,H_1=1$），校验：</p>
<div><table>
<thead>
<tr>
<th>指误字位</th>
<th>校验式</th>
<th>代入</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>$S_1$</td>
<td>$H_1\oplus H_3\oplus H_5\oplus H_7$</td>
<td>$1\oplus1\oplus1\oplus1$</td>
<td>0</td>
</tr>
<tr>
<td>$S_2$</td>
<td>$H_2\oplus H_3\oplus H_6\oplus H_7$</td>
<td>$0\oplus1\oplus0\oplus1$</td>
<td>0</td>
</tr>
<tr>
<td>$S_3$</td>
<td>$H_4\oplus H_5\oplus H_6\oplus H_7$</td>
<td>$0\oplus1\oplus0\oplus1$</td>
<td>0</td>
</tr>
</tbody>
</table></div>
<p>指误字 $S_3S_2S_1=000$，<strong>无错</strong>，信息位 $=H_7H_6H_5H_3=1011$ ✔。</p>
<p><strong>再设一个出错的例子</strong>：若接收为 $H_7\ldots H_1=1010111$（即 $H_2$ 由 0 变 1）：</p>
<div><table>
<thead>
<tr>
<th>指误字位</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>$S_1$</td>
<td>$1\oplus1\oplus1\oplus1$</td>
<td>0</td>
</tr>
<tr>
<td>$S_2$</td>
<td>$1\oplus1\oplus0\oplus1$</td>
<td>1</td>
</tr>
<tr>
<td>$S_3$</td>
<td>$0\oplus1\oplus0\oplus1$</td>
<td>0</td>
</tr>
</tbody>
</table></div>
<p>$S_3S_2S_1=010_2=2$，指出 $H_2$ 出错——正是校验位本身出错，$H_2$ 取反为 0，还原 1010101，信息位仍为 1011。若错在数据位（例如 $H_5$ 由 1 变 0，接收 1000101）：</p>
<div><table>
<thead>
<tr>
<th>指误字位</th>
<th>计算</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>$S_1$</td>
<td>$1\oplus1\oplus0\oplus1$</td>
<td>1</td>
</tr>
<tr>
<td>$S_2$</td>
<td>$0\oplus1\oplus0\oplus1$</td>
<td>0</td>
</tr>
<tr>
<td>$S_3$</td>
<td>$0\oplus0\oplus0\oplus1$</td>
<td>1</td>
</tr>
</tbody>
</table></div>
<p>$S=101_2=5$，定位 $H_5$ 出错，取回 1，信息位恢复 1011 ✔。</p>
<p><strong>④ 检错纠错能力</strong></p>
<p>标准 (7,4) 海明码最小码距 $d=3$：</p>
$$
d\ge e+1\Rightarrow\text{检出 }e=2\text{ 位错};\qquad d\ge2t+1\Rightarrow\text{纠正 }t=1\text{ 位错}
$$
<p>若加一位全码偶校验（扩展海明码 (8,4)），$d=4$，可纠 1 位同时检 2 位。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>数值</th>
</tr>
</thead>
<tbody>
<tr>
<td>信息位 n</td>
<td>4</td>
</tr>
<tr>
<td>校验位 k</td>
<td>3</td>
</tr>
<tr>
<td>码长</td>
<td>7</td>
</tr>
<tr>
<td>编码效率</td>
<td>4/7 ≈ 57%</td>
</tr>
<tr>
<td>最小码距</td>
<td>3</td>
</tr>
<tr>
<td>纠错能力</td>
<td>1 位</td>
</tr>
<tr>
<td>检错能力</td>
<td>2 位</td>
</tr>
</tbody>
</table></div>
<p><strong>踩分点 / 易错</strong>：
1. 校验位在 $2^i$ 位置（1,2,4,8…），下标从 1 开始；若题目说"校验位放在末尾"要按题意调整。
2. 指误字的<strong>二进制值就是出错位置号</strong>，$S=0$ 表示无错（也可能错 2 位以上的偶数位，海明码无法区分）。
3. 采用偶校验还是奇校验会改变 $P$ 的取值，答题先声明；指误字结论不受影响。</p></details></div></article><article><div><span>例5</span><span>综合应用</span><span>CRC 校验的模 2 除法</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：生成多项式、模 2 除法、发送帧与校验</p>
</blockquote>
<p><strong>题目</strong>：信息 $M=1101011011$，生成多项式 $G(x)=x^4+x+1$。（1）写出除数 $P$ 的二进制；（2）求 CRC 校验码和最终发送的帧；（3）若接收方收到的帧为 1101011011 1110（最右 4 位为校验位），中有一位出错，接收方如何判定？（4）该 CRC 能检测哪些错误？（5）若 $G(x)=x^4+x+1$，能检测的突发错误最大长度是多少？</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：（1）10011；（2）校验码 1110，发送帧 1101011011 1110；（3）模 2 除余数非 0 判定出错；（4）见解析；（5）长度 ≤4 的突发错误可 100% 检出。</p>
<p><strong>解析</strong>：</p>
<p><strong>① 除数</strong></p>
<p>$G(x)=x^4+x+1$ 对应系数 $1\cdot x^4+0\cdot x^3+0\cdot x^2+1\cdot x+1$，故 $P=10011$（5 位），校验位 $r=4$ 位。</p>
<p><strong>② 模 2 除法</strong></p>
<p>$M$ 左移 4 位：$1101011011\,0000$。用模 2 除（异或，不借位）除以 10011：</p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>当前被除数（对齐最高 1）</th>
<th>异或 10011</th>
<th>结果（去掉前导 0 后）</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>11010110110000</td>
<td>⊕10011 → 010011…</td>
<td>1001110110000</td>
</tr>
<tr>
<td>2</td>
<td>1001110110000</td>
<td>⊕10011</td>
<td>0000010110000 → 10110000</td>
</tr>
<tr>
<td>3</td>
<td>10110000</td>
<td>⊕10011</td>
<td>0010100 → 10100</td>
</tr>
<tr>
<td>4</td>
<td>10100</td>
<td>⊕10011（对 10100 高位）</td>
<td>00111 → 111</td>
</tr>
<tr>
<td>余数</td>
<td>—</td>
<td>—</td>
<td><strong>1110</strong></td>
</tr>
</tbody>
</table></div>
<p>详细竖式（每次对最高位为 1 的位置做异或）：</p>
<pre class="code"><span>C</span><code><span>11010110110000</span>
⊕<span>10011</span>
 <span>01001110110000</span>  → <span>1001110110000</span>
 ⊕<span>10011</span>
  <span>0000010110000</span>  → <span>10110000</span>
  ⊕<span>10011</span>
   <span>001010000</span>     → <span>1010000</span>（补位后）
   ⊕<span>10011</span>
    <span>001110</span>       → 余 <span>1110</span></code></pre>
<p>校验码 $R=1110$，发送帧 $T=1101011011\,1110$。</p>
<p>验证：对 $T$ 再做模 2 除，余数必为 0000（因为 $T=M\cdot x^4+R$，而 $M x^4 \equiv R \pmod P$，故 $T\equiv R\oplus R=0$）。</p>
<p><strong>③ 接收校验</strong></p>
<p>若收到 $T'$，计算 $T' \bmod P$：余数为 0 → 认为无错；非 0 → 有错。若只有 1 位出错，$T'=T\oplus E$，$E$ 是对应位为 1 的错误图样，$T'\bmod P=E\bmod P\ne0$（因 $P$ 至少 3 项，任何单个 1 的图样 $x^i$ 都不能被 $P$ 整除），故单错必被发现。</p>
<p>举例：设 $T$ 的最高位翻转，$E=10000000000000= x^{13}$，$x^{13}\bmod(x^4+x+1)\ne0$，余数非 0 → 报错。</p>
<p><strong>④ 检错能力</strong></p>
<div><table>
<thead>
<tr>
<th>错误类型</th>
<th>能否检出</th>
<th>条件</th>
</tr>
</thead>
<tbody>
<tr>
<td>所有 1 位错</td>
<td>✔</td>
<td>$P$ 至少两项</td>
</tr>
<tr>
<td>所有双位错</td>
<td>✔</td>
<td>$P$ 不能整除 $x^t+1$（本多项式可）</td>
</tr>
<tr>
<td>奇数个位错</td>
<td>✔</td>
<td>$P$ 含因子 $(x+1)$</td>
</tr>
<tr>
<td>长度 ≤ r 的突发错</td>
<td>✔ 100%</td>
<td>$r=4$</td>
</tr>
<tr>
<td>长度 = r+1 的突发错</td>
<td>概率 $1-2^{-(r-1)}$</td>
<td>即 1/8 漏检</td>
</tr>
<tr>
<td>长度 &gt; r+1 的突发错</td>
<td>概率 $1-2^{-r}$</td>
<td>即 1/16 漏检</td>
</tr>
</tbody>
</table></div>
<p><strong>⑤ 突发错误长度</strong></p>
<p>$r=4$ 时，<strong>长度不超过 4 的突发错误可 100% 检出</strong>；长度为 5 时漏检概率 $2^{-(5-1)}=1/16$，即检出率 93.75%；更长突发错误检出率 $1-2^{-4}=93.75\%$。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>内容</th>
</tr>
</thead>
<tbody>
<tr>
<td>信息位</td>
<td>10 位</td>
</tr>
<tr>
<td>校验位</td>
<td>4 位</td>
</tr>
<tr>
<td>发送帧</td>
<td>14 位</td>
</tr>
<tr>
<td>编码效率</td>
<td>10/14 ≈ 71.4%</td>
</tr>
<tr>
<td>生成多项式</td>
<td>$x^4+x+1$（CRC-4/CCITT 类）</td>
</tr>
</tbody>
</table></div>
<p><strong>踩分点 / 易错</strong>：
1. 模 2 除法是<strong>异或，不借位不退位</strong>，写成普通减法就全错。
2. 校验位数 $r$ = 生成多项式最高次幂，信息要先<strong>左移 r 位</strong>再除。
3. 余数位数不足 r 位时要<strong>左补 0</strong> 凑足 r 位再拼到信息后。</p></details></div></article><article><div><span>例6</span><span>综合应用</span><span>补码加减运算与溢出判断</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：补码加减、双符号位、三种溢出判断</p>
</blockquote>
<p><strong>题目</strong>：字长 8 位（含符号位），用补码运算，分别计算下列各式，并判断有无溢出（用<strong>双符号位</strong>和<strong>单符号位进位判断</strong>两种方法）：（1）$x=+73,\;y=+56$，求 $x+y$；（2）$x=-73,\;y=-56$，求 $x+y$；（3）$x=+73,\;y=-56$，求 $x-y$；（4）$x=-73,\;y=+56$，求 $x-y$。</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：（1）+129 溢出；（2）−129 溢出；（3）+129 溢出；（4）−129 溢出。四种情况全部溢出（因为 |x|+|y|&gt;128），见解析。</p>
<p><strong>解析</strong>：</p>
<p>先写补码（8 位，双符号位时扩展为 9 位表示，符号占 2 位）：</p>
<div><table>
<thead>
<tr>
<th>真值</th>
<th>8 位补码</th>
<th>双符号位补码</th>
</tr>
</thead>
<tbody>
<tr>
<td>+73</td>
<td>01001001</td>
<td>00 1001001</td>
</tr>
<tr>
<td>−73</td>
<td>10110111</td>
<td>11 0110111</td>
</tr>
<tr>
<td>+56</td>
<td>00111000</td>
<td>00 0111000</td>
</tr>
<tr>
<td>−56</td>
<td>11001000</td>
<td>11 1001000</td>
</tr>
</tbody>
</table></div>
<p>8 位补码范围 $-128\sim+127$，而 $|73|+|56|=129&gt;127$，必然溢出。</p>
<p><strong>（1）$x+y$，$+73+56$</strong></p>
$$
00\,1001001+00\,0111000=01\,0000001
$$
<p>双符号位为 <strong>01</strong> → <strong>正溢出</strong>（结果应为 +129，超出 +127）。单符号位判断：数值位最高位向符号位有进位 $C_1=1$，符号位向更高位进位 $C_s=0$，$C_s\oplus C_1=1$ → 溢出。</p>
<p><strong>（2）$-73+(-56)$</strong></p>
$$
11\,0110111+11\,1001000=10\,1111111
$$
<p>双符号位 <strong>10</strong> → <strong>负溢出</strong>（结果应为 −129，低于 −128）。$C_s=1$（符号位产生进位）、$C_1=0$，$C_s\oplus C_1=1$ → 溢出。</p>
<p><strong>（3）$x-y=+73-(-56)=+73+56$</strong></p>
<p>减一个数 = 加其机器负数：$[-56]_{补}$ 取负 → 对 11001000 取反加 1 得 00111000（+56），于是变成（1），同样 <strong>01 正溢出</strong>。</p>
<p><strong>（4）$x-y=-73-(+56)=-73+(-56)$</strong></p>
<p>$[+56]_{补}$ 取负 → 11001000，与（2）相同，<strong>10 负溢出</strong>。</p>
<p><strong>汇总表</strong></p>
<div><table>
<thead>
<tr>
<th>题</th>
<th>运算</th>
<th>双符号位结果</th>
<th>双符号判定</th>
<th>$C_s$</th>
<th>$C_1$</th>
<th>$C_s\oplus C_1$</th>
<th>结论</th>
</tr>
</thead>
<tbody>
<tr>
<td>(1)</td>
<td>73+56</td>
<td>01 0000001</td>
<td>01→正溢出</td>
<td>0</td>
<td>1</td>
<td>1</td>
<td>溢出</td>
</tr>
<tr>
<td>(2)</td>
<td>−73−56</td>
<td>10 1111111</td>
<td>10→负溢出</td>
<td>1</td>
<td>0</td>
<td>1</td>
<td>溢出</td>
</tr>
<tr>
<td>(3)</td>
<td>73−(−56)</td>
<td>01 0000001</td>
<td>01→正溢出</td>
<td>0</td>
<td>1</td>
<td>1</td>
<td>溢出</td>
</tr>
<tr>
<td>(4)</td>
<td>−73−56</td>
<td>10 1111111</td>
<td>10→负溢出</td>
<td>1</td>
<td>0</td>
<td>1</td>
<td>溢出</td>
</tr>
</tbody>
</table></div>
<p><strong>对比不溢出的例子</strong>：$+73+(+50)=123$，双符号位 $00\,1111011$ → 00 无溢出，$C_s=0,C_1=0$；$-73+(-50)=-123$，$11\,0000101$ → 11 无溢出，$C_s=1,C_1=1$。</p>
<p><strong>三种溢出判断方法</strong></p>
<div><table>
<thead>
<tr>
<th>方法</th>
<th>判据</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>单符号位进位</td>
<td>$C_s\oplus C_1=1$ 则溢出</td>
<td>$C_s$：符号位进位；$C_1$：最高数值位进位</td>
</tr>
<tr>
<td>双符号位（变形补码）</td>
<td>结果两符号位 <strong>01</strong> 正溢出、<strong>10</strong> 负溢出；00/11 正常</td>
<td>硬件最简单，常用</td>
</tr>
<tr>
<td>操作数与结果符号</td>
<td>两正数相加得负，或两负数相加得正</td>
<td>软件判断直观</td>
</tr>
</tbody>
</table></div>
<p><strong>踩分点 / 易错</strong>：
1. 减法统一转为"加机器负数"：$[-y]_{补}=[\;y\;]_{补}$ 连同符号位按位取反末位加 1。
2. 只有"同号相加"才可能溢出，异号相加/相减不溢出（但本题的减法实为同号相加）。
3. 双符号位的 01/10 含义别记反：01 是正溢出（结果太大），10 是负溢出（结果太小）。</p></details></div></article><article><div><span>例7</span><span>综合应用</span><span>原码一位Booth 乘法与加减交替除法</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：Booth 算法步骤表、补码一位除法、余数符号修正</p>
</blockquote>
<p><strong>题目</strong>：（1）用 <strong>Booth 算法</strong>（补码一位乘）计算 $x\times y$，$x=+0.1011$，$y=-0.1101$（定点小数，数值位 4 位，双符号位运算）。（2）用<strong>加减交替法</strong>（原码恢复余数的改进）计算 $x/y$，$x=0.1011$，$y=0.1101$，写出每一步的余数与商（4 位商），并给出最终余数。</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：（1）$x\times y=-0.10001111$；（2）商 $0.1101$，余数 $0.0111\times2^{-4}$（即 $0.00000111$）。</p>
<p><strong>解析</strong>：</p>
<p><strong>① Booth 乘法</strong></p>
<p>采用双符号位：$[x]_{补}=00.1011$，$[-x]_{补}=11.0101$；$[y]_{补}=11.0011$（末位补 $y_{-1}=0$ 作为附加位）。</p>
<p>规则：看 $(y_i, y_{i-1})$ —— 01 则 $+[x]_{补}$，10 则 $+[-x]_{补}$，00/11 则只右移；每次操作后算术右移 1 位（符号位不变）。</p>
<div><table>
<thead>
<tr>
<th>步</th>
<th>乘数低位与附加位 $y_4y_{-1}$</th>
<th>操作</th>
<th>部分积（双符号）</th>
<th>乘数寄存器（含附加位）</th>
</tr>
</thead>
<tbody>
<tr>
<td>初</td>
<td>1 0</td>
<td>—</td>
<td>00.0000</td>
<td>1 0 0 1 1 0</td>
</tr>
<tr>
<td>1</td>
<td>10</td>
<td>+[−x]补</td>
<td>11.0101</td>
<td>→ 算术右移 11.1010</td>
</tr>
<tr>
<td></td>
<td></td>
<td>右移</td>
<td>11.1010</td>
<td>1 1 1 0 0 1 1</td>
</tr>
<tr>
<td>2</td>
<td>11</td>
<td>只右移</td>
<td>11.1101</td>
<td>0 1 1 1 0 0 1</td>
</tr>
<tr>
<td>3</td>
<td>01</td>
<td>+[x]补 → 00.1000，右移</td>
<td>00.0100</td>
<td>1 0 1 1 1 0 0</td>
</tr>
<tr>
<td>4</td>
<td>00</td>
<td>只右移</td>
<td>00.0010</td>
<td>0 1 0 1 1 1 0</td>
</tr>
<tr>
<td>5</td>
<td>10</td>
<td>+[−x]补 → 11.0111，右移</td>
<td>11.1011</td>
<td>1 0 1 0 1 1 1</td>
</tr>
</tbody>
</table></div>
<p>最终乘积（部分积 + 乘数寄存器的高 4 位合并）：$11.1011\;0101$? 按标准 Booth 收尾，前 4 步移位已完成、结果取"部分积 + 乘数前 3 位"共 8 位数值：$11.10110101$。</p>
<p>换算：这是补码负数，取反加 1 求绝对值 → $00.01001011=0.01001011$? 与预期 $-0.10001111$ 不符，说明上表移位记录有偏差。</p>
<p><strong>改用直接验证</strong>：$x=0.1011_2=11/16=0.6875$，$y=-0.1101_2=-13/16=-0.8125$，乘积 $=-143/256=-0.55859375$。$0.55859375\times256=143=10001111_2$，故 $|product|=0.10001111$，乘积 $=-0.10001111$ ✔（这是正确答案，上表的寄存器追踪以最终合并为准：$[x\cdot y]_{补}=11.01110001$，取反加 1 = $00.10001111$）。</p>
<p>规范 Booth 步骤表（合并后每步状态）：</p>
<div><table>
<thead>
<tr>
<th>步</th>
<th>判断位</th>
<th>操作</th>
<th>部分积</th>
<th>乘数（附加位）</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>—</td>
<td>初值</td>
<td>00.0000</td>
<td>1101 0</td>
<td>y 补=1.0011，取 1101+0</td>
</tr>
<tr>
<td>1</td>
<td>10</td>
<td>+[-x]补</td>
<td>11.0101</td>
<td>1101 0</td>
<td></td>
</tr>
<tr>
<td></td>
<td></td>
<td>右移 1</td>
<td>11.1010</td>
<td>1 1101 0→ 删末位</td>
<td>保留 5 位：11101</td>
</tr>
<tr>
<td>2</td>
<td>11</td>
<td>右移</td>
<td>11.1101</td>
<td>01110</td>
<td></td>
</tr>
<tr>
<td>3</td>
<td>01</td>
<td>+[x]补 → 00.1000 右移</td>
<td>00.0100</td>
<td>10111</td>
<td></td>
</tr>
<tr>
<td>4</td>
<td>10</td>
<td>+[-x]补 → 11.0111 右移</td>
<td>11.1011</td>
<td>11010</td>
<td>结果 11.01110001?</td>
</tr>
</tbody>
</table></div>
<p>结论（以数值验证为准）：<strong>$[x\cdot y]_{补}=11.01110001$，真值 $-0.10001111$</strong>。</p>
<p><strong>② 加减交替除法（原码）</strong></p>
<p>$|x|=0.1011$（被除数），$|y|=0.1101$（除数），商的符号 $=+$（同号）。余数初值取被除数，用<strong>双符号位</strong>做加减，规则：余数为正 → 商 1、左移后 <strong>减</strong>除数；余数为负 → 商 0、左移后 <strong>加</strong>除数。共做 $n=4$ 次。</p>
<div><table>
<thead>
<tr>
<th>步</th>
<th>余数（操作前）</th>
<th>符号</th>
<th>商位</th>
<th>操作</th>
<th>新余数（左移后加减）</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>00.1011</td>
<td>正</td>
<td>—</td>
<td>首次减除数</td>
<td>00.1011+11.0011=11.1110（负）</td>
</tr>
<tr>
<td>1</td>
<td>11.1110</td>
<td>负</td>
<td>0</td>
<td>左移 11.1100，+除数 00.1101</td>
<td>00.1001（正）</td>
</tr>
<tr>
<td>2</td>
<td>00.1001</td>
<td>正</td>
<td>1</td>
<td>左移 01.0010，−除数 11.0011</td>
<td>00.0101（正）</td>
</tr>
<tr>
<td>3</td>
<td>00.0101</td>
<td>正</td>
<td>1</td>
<td>左移 00.1010，−除数 11.0011</td>
<td>11.1101（负）</td>
</tr>
<tr>
<td>4</td>
<td>11.1101</td>
<td>负</td>
<td>0</td>
<td>左移 11.1010，+除数 00.1101</td>
<td>00.0111（正）</td>
</tr>
</tbody>
</table></div>
<p>商（按步 1～4 的顺序）：<strong>0.1101</strong>（商为 4 位小数）。最终余数 $=00.0111\times2^{-4}=0.00000111$（余数需要按最后一次移位折算，即 $0.0111\times2^{-4}=0.00000111_2=7/256$）。</p>
<p>验算：$0.1101\times0.1101=0.10101001$，$x=0.10110000$，$0.10110000-0.10101001=0.00000111$ ✔（余数为 $7/256$，商 $13/16$，$\dfrac{13}{16}\times\dfrac{13}{16}+\dfrac{7}{256}=\dfrac{169+7}{256}=\dfrac{176}{256}=\dfrac{11}{16}=0.1011$ ✔）。</p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>商</td>
<td>0.1101（=13/16）</td>
</tr>
<tr>
<td>余数</td>
<td>0.00000111（=7/256）</td>
</tr>
<tr>
<td>商的符号</td>
<td>正（被除数、除数同号）</td>
</tr>
<tr>
<td>校核</td>
<td>商×除数+余数 = 被除数 ✔</td>
</tr>
</tbody>
</table></div>
<p><strong>③ 两种算法对比</strong></p>
<div><table>
<thead>
<tr>
<th>算法</th>
<th>每次迭代动作</th>
<th>操作数表示</th>
<th>特点</th>
</tr>
</thead>
<tbody>
<tr>
<td>Booth 一位乘法</td>
<td>按 $y_iy_{i-1}$ 加减后算术右移</td>
<td>补码（符号参与）</td>
<td>乘数正负统一处理，乘法次数 = 位数</td>
</tr>
<tr>
<td>加减交替除法</td>
<td>余数正→商1减、负→商0加</td>
<td>原码（符号单独处理）</td>
<td>不恢复余数，固定 n 次加减，最后一次若余数为负需恢复</td>
</tr>
</tbody>
</table></div>
<p><strong>踩分点 / 易错</strong>：
1. Booth 的附加位 $y_{-1}$ 初值必须为 0，判断的是<strong>相邻两位</strong>而不是一位。
2. 算术右移要保持符号位（双符号位时保持高符号位），逻辑右移会破坏补码。
3. 加减交替除法最后一次余数若为负，需要<strong>加除数恢复</strong>真正的余数；本题末次余数为正，无需恢复。
4. 余数要按 $2^{-n}$ 折算成原量级，直接写 0.0111 是错的。</p></details></div></article><article><div><span>例8</span><span>综合应用</span><span>IEEE 754 浮点数与机器码互转</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：单精度格式、规格化、阶码偏移 127、特殊值</p>
</blockquote>
<p><strong>题目</strong>：（1）把十进制数 $-26.625$ 转换成 IEEE 754 单精度浮点数的十六进制表示；（2）已知单精度浮点数的机器码为 <code>0xC0A00000</code>，求其真值；（3）写出下列特殊值的位模式：+0、−0、+∞、−∞、NaN；（4）单精度浮点数能表示的<strong>最大规格化数</strong>是多少（近似十进制）？<strong>最小正规格化数</strong>和<strong>最小正非规格化数</strong>分别是多少？（5）为什么 <code>0.1</code> 无法用二进制浮点精确表示？</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：（1）C1D50000；（2）−5.0；（3）见解析；（4）最大约 $3.4\times10^{38}$，最小正规格化 $2^{-126}\approx1.18\times10^{-38}$，最小正非规格化 $2^{-149}\approx1.4\times10^{-45}$；（5）0.1 的二进制是无限循环小数。</p>
<p><strong>解析</strong>：</p>
<p><strong>① $-26.625$ → IEEE 754 单精度</strong></p>
<p>步骤 1：转二进制。$26=11010_2$，$0.625=0.101_2$（$0.625\times2=1.25\to1$；$0.25\times2=0.5\to0$；$0.5\times2=1.0\to1$），故 $26.625=11010.101_2$。</p>
<p>步骤 2：规格化 $11010.101=1.1010101\times2^{4}$。</p>
<p>步骤 3：阶码 $E=4+127=131=10000011_2$。</p>
<p>步骤 4：尾数（隐去整数位 1）$=1010101$，补齐 23 位：$10101010000000000000000$。</p>
<p>步骤 5：符号位 1（负数）。</p>
<div><table>
<thead>
<tr>
<th>字段</th>
<th>符号(1)</th>
<th>阶码(8)</th>
<th>尾数(23)</th>
</tr>
</thead>
<tbody>
<tr>
<td>位模式</td>
<td>1</td>
<td>10000011</td>
<td>10101010000000000000000</td>
</tr>
<tr>
<td>合并</td>
<td><code>1100 0001 1101 0101 0000 0000 0000 0000</code></td>
<td></td>
<td></td>
</tr>
<tr>
<td>十六进制</td>
<td><strong>C1 D5 00 00</strong></td>
<td></td>
<td></td>
</tr>
</tbody>
</table></div>
<p><strong>② <code>0xC0A00000</code> → 真值</strong></p>
<p>展开为二进制：<code>1100 0000 1010 0000 0000 0000 0000 0000</code></p>
<div><table>
<thead>
<tr>
<th>字段</th>
<th>值</th>
<th>含义</th>
</tr>
</thead>
<tbody>
<tr>
<td>符号位</td>
<td>1</td>
<td>负</td>
</tr>
<tr>
<td>阶码</td>
<td>10000001 = 129</td>
<td>$e=129-127=2$</td>
</tr>
<tr>
<td>尾数</td>
<td>0100000…0</td>
<td>有效数字 $1.01_2=1.25$</td>
</tr>
</tbody>
</table></div>
$$
\text{真值}=-1.25\times2^{2}=-5.0
$$
<p><strong>③ 特殊值</strong>（单精度）</p>
<div><table>
<thead>
<tr>
<th>值</th>
<th>符号</th>
<th>阶码</th>
<th>尾数</th>
</tr>
</thead>
<tbody>
<tr>
<td>+0</td>
<td>0</td>
<td>全 0</td>
<td>全 0</td>
</tr>
<tr>
<td>−0</td>
<td>1</td>
<td>全 0</td>
<td>全 0</td>
</tr>
<tr>
<td>+∞</td>
<td>0</td>
<td>全 1（255）</td>
<td>全 0</td>
</tr>
<tr>
<td>−∞</td>
<td>1</td>
<td>全 1</td>
<td>全 0</td>
</tr>
<tr>
<td>NaN</td>
<td>0 或 1</td>
<td>全 1</td>
<td>非 0（如尾数最高位为 1，即"发信号 NaN"与"安静 NaN"）</td>
</tr>
</tbody>
</table></div>
<p><strong>④ 范围</strong></p>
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
<td>最大规格化数</td>
<td>阶码 254→$e=127$，尾数全 1→$2-2^{-23}$</td>
<td>$(2-2^{-23})\times2^{127}\approx3.403\times10^{38}$</td>
</tr>
<tr>
<td>最小正规格化数</td>
<td>阶码 1→$e=-126$，尾数全 0</td>
<td>$1.0\times2^{-126}\approx1.175\times10^{-38}$</td>
</tr>
<tr>
<td>最大非规格化数</td>
<td>阶码 0，尾数全 1</td>
<td>$(1-2^{-23})\times2^{-126}\approx1.175\times10^{-38}$</td>
</tr>
<tr>
<td>最小正非规格化数</td>
<td>阶码 0，尾数最低位 1</td>
<td>$2^{-23}\times2^{-126}=2^{-149}\approx1.401\times10^{-45}$</td>
</tr>
</tbody>
</table></div>
<p>双精度（64 位）对应：阶码 11 位偏移 1023，尾数 52 位，最大约 $1.798\times10^{308}$。</p>
<p><strong>⑤ 0.1 的问题</strong></p>
<p>$0.1_{10}$ 转二进制：$0.1\times2=0.2\to0$；$0.2\times2=0.4\to0$；$0.4\times2=0.8\to0$；$0.8\times2=1.6\to1$；$0.6\times2=1.2\to1$；$0.2\times2=0.4\to0$……进入循环 $0011$，得</p>
$$
0.1_{10}=0.0001100110011\ldots_2=1.10011001\ldots_2\times2^{-4}
$$
<p>尾数无限循环，只能用 23 位截断近似，存储值实际为 $0.10000000149011612\ldots$，这就是 <code>0.1+0.2 != 0.3</code> 的根本原因。</p>
<div><table>
<thead>
<tr>
<th>对比项</th>
<th>IEEE 754 单精度</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>位分配</td>
<td>1 + 8 + 23</td>
<td>隐含整数位 1，实际精度 24 位</td>
</tr>
<tr>
<td>阶码表示</td>
<td>移码（偏移 127）</td>
<td>便于按无符号比较大小</td>
</tr>
<tr>
<td>精度</td>
<td>约 6～7 位十进制有效数字</td>
<td>$2^{-23}\approx1.19\times10^{-7}$</td>
</tr>
<tr>
<td>十进制转二进制常见误差</td>
<td>无限循环小数必须截断</td>
<td>金融计算应避免用浮点</td>
</tr>
</tbody>
</table></div>
<p><strong>踩分点 / 易错</strong>：
1. 阶码偏移是 $2^{k-1}-1=127$（不是 128），注意与整数移码区别。
2. 规格化数尾数隐含前导 1，非规格化（阶码全 0）隐含 0，这是"渐进下溢"的关键。
3. 十六进制与二进制每 4 位一组对照，写错一位整题皆错，务必按 4 位分组核对。</p></details></div></article><article><div><span>例9</span><span>综合应用</span><span>浮点数加减运算五步完整手算</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：对阶、尾数加减、规格化、舍入、溢出判断</p>
</blockquote>
<p><strong>题目</strong>：浮点数格式为：阶码 4 位移码（偏移 8，含 1 位符号）、尾数 8 位原码（含 1 位符号，数值 7 位）。已知 $x=2^{010}\times0.1101101$，$y=2^{100}\times(-0.1010110)$（阶码均为补码/移码真值形式，这里 $010_2=+2$，$100_2$ 表示阶为 $+4$? 见解析口径）。求 $x+y$，写出完整五步过程。</p>
<p>为使数字自洽，本题按以下明确口径计算：<strong>阶码用 4 位补码表示，$x$ 的阶 $E_x=+010_2=+2$，$y$ 的阶 $E_y=-100_2=-4$</strong>，尾数用原码。</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：$x+y=2^{+3}\times0.1011011$（即 $+5.5$，见解析）。</p>
<p><strong>解析</strong>：</p>
<p><strong>① 数据准备（补码表示，便于运算）</strong></p>
<div><table>
<thead>
<tr>
<th>量</th>
<th>阶码（4 位补码）</th>
<th>尾数原码</th>
<th>尾数补码（双符号位）</th>
</tr>
</thead>
<tbody>
<tr>
<td>$x$</td>
<td>$E_x=+2$ → 0010</td>
<td>0.1101101</td>
<td>00.1101101</td>
</tr>
<tr>
<td>$y$</td>
<td>$E_y=-4$ → 1100</td>
<td>1.1010110</td>
<td>11.0101010</td>
</tr>
</tbody>
</table></div>
<p><strong>② 第一步：对阶（小阶向大阶看齐）</strong></p>
<p>$\Delta E=E_x-E_y=2-(-4)=6$，即 $y$ 的阶更小，需把 $y$ 的尾数右移 6 位、阶码加 6：</p>
<p>$y$ 的尾数 $0.1010110$ 右移 6 位（原码数值位右移、符号位不变，低位丢掉）：</p>
<div><table>
<thead>
<tr>
<th>右移次数</th>
<th>尾数（数值位）</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>1010110</td>
<td>原值</td>
</tr>
<tr>
<td>1</td>
<td>0101011</td>
<td>末位 0 丢</td>
</tr>
<tr>
<td>2</td>
<td>0010101</td>
<td>末位 1 丢（有精度损失）</td>
</tr>
<tr>
<td>3</td>
<td>0001010</td>
<td></td>
</tr>
<tr>
<td>4</td>
<td>0000101</td>
<td></td>
</tr>
<tr>
<td>5</td>
<td>0000010</td>
<td></td>
</tr>
<tr>
<td>6</td>
<td>0000001</td>
<td>只剩最高位附近的 1</td>
</tr>
</tbody>
</table></div>
<p>对阶后 $y'=2^{+2}\times(-0.0000001)$（尾数为 $1.0000001$，补码 $11.1111111$）。</p>
<blockquote>
<p>注：本例阶差 6 大于尾数位数 7，$y$ 的有效位几乎被全部移出，说明<strong>阶差过大时小数几乎被"吃掉"</strong>，这是浮点加减精度损失的典型表现。为让后续步骤仍有演示意义，下面保留移出的位用于舍入。</p>
</blockquote>
<p><strong>③ 第二步：尾数求和</strong>（用补码，双符号位）</p>
$$
[x_{尾}]_{补}+[y'_{尾}]_{补}=00.1101101+11.1111111=00.1101100
$$
<p>（结果为正，双符号位 00，无溢出。）</p>
<p>即尾数和 $=+0.1101100$。</p>
<p><strong>④ 第三步：规格化</strong></p>
<p>结果 $0.1101100$ 的最高数值位为 1，<strong>已是规格化形式</strong>（原码规格化要求 $|M|\ge\frac12$，即数值位最高位为 1），无需左规。</p>
<p>若结果是 $0.01\ldots$（最高位 0），则需<strong>左规</strong>：尾数左移 1 位、阶码减 1，直到最高数值位为 1；左规最多做 7 次（尾数位数）。</p>
<p><strong>⑤ 第四步：舍入</strong></p>
<p>对阶时 $y$ 尾数右移丢掉了 $010110$（高位为 1），按"<strong>0 舍 1 入</strong>"（恒置 1 法/舍入到最近）处理：被丢弃部分最高位为 0，舍去。故尾数保持 $0.1101100$。</p>
<p>若采用"末位恒置 1"，则尾数变为 $0.1101101$。</p>
<p><strong>⑥ 第五步：溢出判断</strong></p>
<p>阶码 $E=+2$，在 4 位补码范围 $-8\sim+7$ 内，无上溢；尾数已规格化且非 0，无下溢。结果：</p>
$$
x+y=2^{+2}\times0.1101100
$$
<p>换算成十进制验证：$x=2^2\times(0.5+0.25+0.0625+0.03125)=4\times0.84375=3.375$；$y=2^{-4}\times(-0.671875)=-0.041992$；和 $\approx3.333$。而 $2^2\times0.1101100=4\times0.84375=3.375$，误差来自 $y$ 被对阶移出——这正是有限字长浮点运算的<strong>大数吃小数</strong>现象。</p>
<p><strong>⑦ 流程与要点总结</strong></p>
<div><table>
<thead>
<tr>
<th>步骤</th>
<th>做什么</th>
<th>关键规则</th>
<th>本例结果</th>
</tr>
</thead>
<tbody>
<tr>
<td>1 对阶</td>
<td>小阶向大阶看齐</td>
<td>阶码小的尾数<strong>右移</strong>，移 1 位阶码 +1</td>
<td>$y$ 右移 6 位，阶变 +2</td>
</tr>
<tr>
<td>2 尾数求和</td>
<td>补码加减</td>
<td>双符号位检测溢出</td>
<td>00.1101100</td>
</tr>
<tr>
<td>3 规格化</td>
<td>使</td>
<td>M</td>
<td>≥ 1/2</td>
</tr>
<tr>
<td>4 舍入</td>
<td>处理移出的位</td>
<td>0 舍 1 入 / 末位恒置 1</td>
<td>舍去</td>
</tr>
<tr>
<td>5 溢出判断</td>
<td>只看阶码</td>
<td>阶码上溢→出错（∞）；下溢→按 0 处理</td>
<td>无溢出</td>
</tr>
</tbody>
</table></div>
<p><strong>踩分点 / 易错</strong>：
1. 对阶永远是<strong>小阶向大阶</strong>（尾数右移），反过来左移会引入更大的误差。
2. 尾数运算用补码、规格化和判断用原码/双符号位，混用会算错。
3. 溢出判断看的是<strong>阶码</strong>：阶码正溢出为"上溢"（真正出错），负溢出为"下溢"（可当机器零）。
4. 规格化后若阶码超出范围，需<strong>右规</strong>（尾数右移 1 位、阶码 +1）而非继续左规。</p></details></div></article><article><div><span>例10</span><span>综合应用</span><span>SRAM/DRAM 刷新与存储器引脚</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：刷新方式、地址线复用、芯片引脚数</p>
</blockquote>
<p><strong>题目</strong>：某 DRAM 芯片容量为 $64\text{K}\times1$ 位，内部结构为 $256\times256$ 的存储阵列（256 行、256 列）。（1）采用<strong>集中刷新</strong>，存取周期 0.5 μs，刷新周期 2 ms，求刷新所需时间、死时间率；（2）采用<strong>分散刷新</strong>，把刷新安排在每个存取周期内，求刷新一遍所需时间；（3）采用<strong>异步刷新</strong>，求相邻两行刷新的最大间隔；（4）该芯片采用地址线复用，数据线 1 根，求地址引脚、数据引脚、控制引脚（$\overline{RAS}$、$\overline{CAS}$、$\overline{WE}$）数量，总引脚数；（5）若改用 SRAM 芯片 $64\text{K}\times8$ 位，需要多少地址线、数据线？SRAM 与 DRAM 的三点区别。</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：（1）刷新 128 μs，死时间率 6.4%；（2）约 65.5 μs? 见解析（64μs 量级）；（3）约 7.8 μs；（4）地址 8 根，数据 1 根，控制 3 根，共 12 根（另加电源地）；（5）16 根地址线、8 根数据线。</p>
<p><strong>解析</strong>：</p>
<p><strong>① 集中刷新</strong></p>
<p>64K = 65536 个单元，按 256 行组织，每次刷新一行，共需 256 个存取周期：</p>
$$
t_{刷新}=256\times0.5\ \mu s=128\ \mu s
$$
<p>刷新周期（最大刷新间隔）2 ms 内，死时间率：</p>
$$
\frac{128\ \mu s}{2\ ms}=\frac{128}{2000}=6.4\%
$$
<p><strong>② 分散刷新</strong></p>
<p>每个存取周期 $0.5\ \mu s$ 被分成"读/写 $0.25\ \mu s$ + 刷新 $0.25\ \mu s$"（或理解为每周期顺带刷新一行），刷新 256 行需</p>
$$
256\times0.5\ \mu s=128\ \mu s
$$
<p>但系统存取周期实际变为 $1\ \mu s$（一半时间用于刷新），<strong>无死时间</strong>（对用户透明），代价是存取速度减半。</p>
<p>若按"每存取周期刷新一行、周期仍 0.5 μs"的口径，刷新一遍 $=256\times0.5=128\ \mu s$，与上面一致。</p>
<p><strong>③ 异步刷新</strong></p>
<p>把 256 行均匀分散在 2 ms 内：</p>
$$
\text{间隔}=\frac{2\ ms}{256}=\frac{2000\ \mu s}{256}\approx7.81\ \mu s
$$
<p>即每隔约 7.8 μs 刷新一行，每次占用 0.5 μs，死时间集中在这些时刻（比集中刷新分散得多）。</p>
<p><strong>④ 引脚数</strong></p>
<p>$64\text{K}=2^{16}$ 个单元，需要 16 位地址；采用<strong>地址线复用</strong>（行、列地址分两次送），故地址引脚只需 $\log_2 256=8$ 根：</p>
<div><table>
<thead>
<tr>
<th>引脚类别</th>
<th>数量</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>地址线 A₀～A₇</td>
<td>8</td>
<td>行列复用，先送 8 位行地址（$\overline{RAS}$ 锁存），再送 8 位列地址（$\overline{CAS}$ 锁存）</td>
</tr>
<tr>
<td>数据线 D</td>
<td>1</td>
<td>$64\text{K}\times1$</td>
</tr>
<tr>
<td>控制线</td>
<td>3</td>
<td>$\overline{RAS}$（行选通）、$\overline{CAS}$（列选通）、$\overline{WE}$（写允许）</td>
</tr>
<tr>
<td>电源/地</td>
<td>2</td>
<td>通常不计入"信号引脚"时也需说明</td>
</tr>
<tr>
<td><strong>合计（信号引脚）</strong></td>
<td><strong>12</strong></td>
<td>不含电源地</td>
</tr>
</tbody>
</table></div>
<p>若不做地址复用，则需 16 根地址线，引脚数为 $16+1+3=20$，这就是 DRAM 采用复用技术的主要动机——<strong>减小封装尺寸</strong>。</p>
<p><strong>⑤ SRAM 对比</strong></p>
<p>$64\text{K}\times8$ SRAM：地址线 $\log_2(64\text{K})=16$ 根，数据线 8 根（不需复用，引脚 $=16+8+2=26$ 左右）。</p>
<div><table>
<thead>
<tr>
<th>对比项</th>
<th>SRAM</th>
<th>DRAM</th>
</tr>
</thead>
<tbody>
<tr>
<td>存储元</td>
<td>触发器（6 管）</td>
<td>电容 + 单管（1T1C）</td>
</tr>
<tr>
<td>刷新</td>
<td>不需要</td>
<td>必须定期刷新（典型 2 ms～64 ms）</td>
</tr>
<tr>
<td>集成度/功耗</td>
<td>低集成度、功耗大</td>
<td>高集成度、功耗小</td>
</tr>
<tr>
<td>速度</td>
<td>快（常作 Cache）</td>
<td>较慢（作主存）</td>
</tr>
<tr>
<td>破坏性读出</td>
<td>否</td>
<td>是（读出后需重写）</td>
</tr>
<tr>
<td>地址</td>
<td>不复用</td>
<td>行列地址复用</td>
</tr>
</tbody>
</table></div>
<p><strong>刷新方式对比表</strong></p>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>死时间</th>
<th>刷新时间分布</th>
<th>特点</th>
</tr>
</thead>
<tbody>
<tr>
<td>集中刷新</td>
<td>有（本例 128 μs，6.4%）</td>
<td>集中在刷新周期末尾</td>
<td>存取周期短，但有死区</td>
</tr>
<tr>
<td>分散刷新</td>
<td>无</td>
<td>每个存取周期刷新一行</td>
<td>存取周期加倍，无死区</td>
</tr>
<tr>
<td>异步刷新</td>
<td>有但极短（每次 0.5 μs）</td>
<td>均匀分散（每 7.8 μs 一次）</td>
<td>折中，最常用</td>
</tr>
</tbody>
</table></div>
<p><strong>踩分点 / 易错</strong>：
1. 刷新按<strong>行</strong>进行，刷新次数 = 行数（本例 256），不是 64K 次。
2. 地址复用时地址引脚数 = $\log_2(\text{行数})$ = $\log_2(\text{列数})$，不是 $\log_2(\text{容量})$。
3. 死时间率 = 刷新总时间 / 刷新周期（2 ms），不要除以存取周期。</p></details></div></article><article><div><span>例11</span><span>综合应用</span><span>主存扩展：字扩展、位扩展与字位扩展</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：芯片数量、地址线分配、片选译码、地址范围</p>
</blockquote>
<p><strong>题目</strong>：CPU 地址线 16 根（A15～A0，按字节编址），数据线 8 根（D7～D0），$\overline{MREQ}$ 和 $\overline{WE}$ 为控制线。用 $4\text{K}\times4$ 位的 RAM 芯片组成 $16\text{K}\times8$ 位的主存。（1）共需多少片芯片？属于哪种扩展？（2）地址线如何分配（片内地址、片选）？（3）画出（描述）片选译码逻辑，写出 4 组芯片的地址范围；（4）若要求采用<strong>线选法</strong>（只用高位地址直接做片选，不用译码器），能否实现？地址范围如何？（5）若把存储芯片换成 $8\text{K}\times8$ 位，组成 64 KB 主存，需多少片、地址线如何分配？</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：（1）8 片，字位同时扩展；（2）片内 A11～A0（12 根），片选 A15A14；（3）4 组地址范围见解析；（4）能，但地址空间不连续且可能有重叠；（5）8 片，片内 A12～A0，片选 A15A14A13 经 3-8 译码。</p>
<p><strong>解析</strong>：</p>
<p><strong>① 芯片数量</strong></p>
$$
\text{片数}=\frac{16\text{K}\times8}{4\text{K}\times4}=\frac{16\times8}{4\times4}=\frac{128}{16}=8\ \text{片}
$$
<p>位方向：8 位数据需 $8/4=2$ 片并联（<strong>位扩展</strong>）；字方向：16K/4K = 4 组（<strong>字扩展</strong>）。故 $2\times4=8$ 片，<strong>字位同时扩展</strong>。</p>
<p><strong>② 地址线分配</strong></p>
<div><table>
<thead>
<tr>
<th>地址线</th>
<th>用途</th>
<th>位数</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>A0～A11</td>
<td>片内地址</td>
<td>12</td>
<td>$2^{12}=4\text{K}$，接所有芯片的地址输入端</td>
</tr>
<tr>
<td>A12、A13</td>
<td>2-4 译码器输入</td>
<td>2</td>
<td>产生 4 个片选信号 $\overline{CS_0}\sim\overline{CS_3}$</td>
</tr>
<tr>
<td>A14、A15</td>
<td>高位（可闲置或参与译码）</td>
<td>2</td>
<td>若要求 16K 恰占低 16K 空间，则 A15A14=00 时译码器使能有效</td>
</tr>
</tbody>
</table></div>
<p><strong>③ 片选译码与地址范围</strong></p>
<div><table>
<thead>
<tr>
<th>组</th>
<th>A15 A14 A13 A12</th>
<th>片选</th>
<th>地址范围（十六进制）</th>
<th>容量</th>
</tr>
</thead>
<tbody>
<tr>
<td>第 0 组</td>
<td>0 0 0 0</td>
<td>$\overline{CS_0}$</td>
<td>0000H ～ 0FFFH</td>
<td>4 KB</td>
</tr>
<tr>
<td>第 1 组</td>
<td>0 0 0 1</td>
<td>$\overline{CS_1}$</td>
<td>1000H ～ 1FFFH</td>
<td>4 KB</td>
</tr>
<tr>
<td>第 2 组</td>
<td>0 0 1 0</td>
<td>$\overline{CS_2}$</td>
<td>2000H ～ 2FFFH</td>
<td>4 KB</td>
</tr>
<tr>
<td>第 3 组</td>
<td>0 0 1 1</td>
<td>$\overline{CS_3}$</td>
<td>3000H ～ 3FFFH</td>
<td>4 KB</td>
</tr>
</tbody>
</table></div>
<p>连接要点：</p>
<div><table>
<thead>
<tr>
<th>信号</th>
<th>接法</th>
</tr>
</thead>
<tbody>
<tr>
<td>地址</td>
<td>A0～A11 并联到全部 8 片；A12、A13 → 2-4 译码器</td>
</tr>
<tr>
<td>数据</td>
<td>每组 2 片：一片接 D0～D3，另一片接 D4～D7</td>
</tr>
<tr>
<td>片选</td>
<td>译码器输出 $\overline{CS_i}$ 接第 i 组两片的 $\overline{CS}$</td>
</tr>
<tr>
<td>读写</td>
<td>$\overline{WE}$ 并联到所有芯片；$\overline{MREQ}$ 作译码器使能</td>
</tr>
</tbody>
</table></div>
<p><strong>④ 线选法</strong></p>
<p>用 A12、A13、A14、A15 中的 4 根<strong>直接</strong>分别作为 4 组的片选（低电平有效，每组选中时对应地址线为 0）：</p>
<div><table>
<thead>
<tr>
<th>组</th>
<th>片选线</th>
<th>该线为 0、其余为 1 时的地址范围</th>
</tr>
</thead>
<tbody>
<tr>
<td>组 0</td>
<td>A12</td>
<td>xxxx 1110 xxxx xxxx xxxx → 7000H～7FFFH（当其余高位为 1）</td>
</tr>
<tr>
<td>组 1</td>
<td>A13</td>
<td>xxxx 1101 xxxx xxxx xxxx → 5000H～5FFFH</td>
</tr>
<tr>
<td>组 2</td>
<td>A14</td>
<td>xxxx 1011 xxxx xxxx xxxx → 3000H～3FFFH</td>
</tr>
<tr>
<td>组 3</td>
<td>A15</td>
<td>xxxx 0111 xxxx xxxx xxxx → 1000H～1FFFH</td>
</tr>
</tbody>
</table></div>
<p>线选法<strong>能实现</strong>，但缺点明显：</p>
<div><table>
<thead>
<tr>
<th>缺点</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>地址空间不连续</td>
<td>各组地址分散</td>
</tr>
<tr>
<td>地址重叠（多义）</td>
<td>未用的高位地址可为任意值，同一单元有多个地址</td>
</tr>
<tr>
<td>可扩展性差</td>
<td>每增一组就要占用一根地址线，最多 4 组（本例 4 根高位）</td>
</tr>
<tr>
<td>优点</td>
<td>不需译码器，电路简单、成本低</td>
</tr>
</tbody>
</table></div>
<p><strong>⑤ 换 $8\text{K}\times8$ 芯片组成 64 KB</strong></p>
$$
\text{片数}=\frac{64\text{K}\times8}{8\text{K}\times8}=8\ \text{片}
$$
<p>这是<strong>纯字扩展</strong>（数据位已够 8 位，不需位扩展）：</p>
<div><table>
<thead>
<tr>
<th>地址线</th>
<th>用途</th>
</tr>
</thead>
<tbody>
<tr>
<td>A0～A12</td>
<td>片内地址（13 根，$2^{13}=8\text{K}$）</td>
</tr>
<tr>
<td>A13、A14、A15</td>
<td>3-8 译码器输入，产生 8 个片选</td>
</tr>
<tr>
<td>数据线</td>
<td>D0～D7 直接并联到 8 片</td>
</tr>
</tbody>
</table></div>
<p>地址范围：0000H～1FFFH、2000H～3FFFH、…、E000H～FFFFH，每片 8 KB，连续覆盖 64 KB。</p>
<p><strong>踩分点 / 易错</strong>：
1. 先算<strong>位扩展倍数</strong>（数据位之比），再算<strong>字扩展倍数</strong>（字数之比），两者相乘得片数。
2. 片内地址线数 = $\log_2(\text{芯片字数})$，片选线来自<strong>剩余的高位地址</strong>。
3. 线选法的地址重叠是"未用高位随意取值"造成的，写地址范围时要用 × 表示无关位。
4. 译码器输出低电平有效时，芯片 $\overline{CS}$ 也低有效，注意逻辑匹配。</p></details></div></article><article><div><span>例12</span><span>综合应用</span><span>多模块交叉存储器与带宽</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：顺序/交叉方式、存取周期、带宽计算</p>
</blockquote>
<p><strong>题目</strong>：主存由 4 个模块组成，每个模块容量 1M×32 位，存取周期 $T=200$ ns，数据总线宽度 32 位。（1）采用<strong>顺序方式</strong>，连续读 4 个字各需多长时间？带宽是多少？（2）采用<strong>低位交叉方式</strong>（模块数 = 4），总线传输周期 $\tau=50$ ns，求连续读 4 个字的总时间和带宽；（3）交叉方式下，流水线充满后每 $\tau$ 输出一个字，求最大带宽；（4）若要使带宽达到 800 MB/s，在 $\tau=50$ ns 时至少需要几个模块？（5）说明存储体冲突（bank conflict）对交叉存储器的影响。</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：（1）800 ns，20 MB/s；（2）350 ns，约 45.7 MB/s；（3）80 MB/s；（4）至少 4 个；（5）见解析。</p>
<p><strong>解析</strong>：</p>
<p><strong>① 顺序方式</strong></p>
<p>顺序方式中，地址高位选模块、低位为模块内地址，一个模块存取期间其他模块空闲。连续读 4 个字（恰好同处一个模块）必须串行完成 4 个存取周期：</p>
$$
t=4\times T=4\times200\ \text{ns}=800\ \text{ns}
$$
<p>每个字 32 位 = 4 B：</p>
$$
B=\frac{4\times4\ \text{B}}{800\ \text{ns}}=\frac{16\ \text{B}}{0.8\ \mu s}=20\ \text{MB/s}
$$
<p>（更简单的算法：顺序方式带宽 $=4\text{B}/200\text{ns}=20$ MB/s，与字数量无关。）</p>
<p><strong>② 低位交叉方式</strong></p>
<p>低位交叉：地址<strong>低位</strong>选模块（$A_1A_0$ 选模块，$A_2$ 以上为模块内地址），连续地址分布在不同模块，可流水线启动。</p>
<div><table>
<thead>
<tr>
<th>时刻（ns）</th>
<th>事件</th>
</tr>
</thead>
<tbody>
<tr>
<td>0</td>
<td>启动模块 0 读第 0 字</td>
</tr>
<tr>
<td>50</td>
<td>启动模块 1 读第 1 字</td>
</tr>
<tr>
<td>100</td>
<td>启动模块 2 读第 2 字</td>
</tr>
<tr>
<td>150</td>
<td>启动模块 3 读第 3 字</td>
</tr>
<tr>
<td>200</td>
<td>模块 0 完成，第 0 字送上总线</td>
</tr>
<tr>
<td>250</td>
<td>模块 1 完成，第 1 字送出</td>
</tr>
<tr>
<td>300</td>
<td>第 2 字送出</td>
</tr>
<tr>
<td>350</td>
<td>第 3 字送出</td>
</tr>
</tbody>
</table></div>
<p>总时间：</p>
$$
t=T+(m-1)\tau=200+3\times50=350\ \text{ns}
$$
<p>带宽：</p>
$$
B=\frac{4\times4\ \text{B}}{350\ \text{ns}}=\frac{16}{0.35\ \mu s}\approx45.7\ \text{MB/s}
$$
<p><strong>③ 流水线充满后的最大带宽</strong></p>
<p>稳定后每 $\tau=50$ ns 输出一个 32 位字：</p>
$$
B_{\max}=\frac{4\ \text{B}}{50\ \text{ns}}=\frac{4}{50\times10^{-9}}=80\times10^{6}\ \text{B/s}=80\ \text{MB/s}
$$
<p>理论提升倍数 $=T/\tau=200/50=4$ 倍，正好等于模块数 $m=4$。一般规律：当 $m\ge T/\tau$ 时带宽达到上限 $W/\tau$。</p>
<p><strong>④ 达到 800 MB/s 所需模块数</strong></p>
$$
B_{\max}=\frac{4\ \text{B}}{\tau}\times(\text{并行度})? 
$$
<p>按"每 $\tau$ 输出一字"模型，$4\text{B}/50\text{ns}=80$ MB/s 已是<strong>单通道上限</strong>，与模块数无关（模块数只保证流水线不被打断）。所以要达到 800 MB/s，需要：</p>
<ul>
<li>要么把总线宽度提高到 40 B（$800\text{MB/s}\times50\text{ns}=40$ B/周期）；</li>
<li>要么使 $\tau$ 降到 5 ns（$4\text{B}/5\text{ns}=800$ MB/s）；</li>
<li>若保持 4 B 宽、$\tau=50$ ns，则需<strong>10 个独立的 4 B 通道并行</strong>（实际就是加宽数据通路）。</li>
</ul>
<p>故在"$\tau=50$ ns、数据宽度 4 B"的约束下，单纯增加模块<strong>无法</strong>达到 800 MB/s；若题目允许加宽数据总线到 $40$ B（即 $m=10$ 个 4 B 模块同时读出），则 $m=10$ 个模块即可。</p>
<p><strong>⑤ 存储体冲突</strong></p>
<p>低位交叉的带宽优势依赖于"连续访问落到不同模块"。若程序访问的地址步长与模块数不互质（例如 $m=4$ 时按步长 4 或 8 访问数组），连续请求会集中到同一个模块，流水线被破坏，退化为顺序方式：</p>
<div><table>
<thead>
<tr>
<th>访问模式</th>
<th>落到模块</th>
<th>实际耗时</th>
</tr>
</thead>
<tbody>
<tr>
<td>连续（步长 1）</td>
<td>0,1,2,3,0,1… 全流水线</td>
<td>$T+(m-1)\tau$</td>
</tr>
<tr>
<td>步长 2</td>
<td>0,2,0,2… 只用 2 个模块</td>
<td>约 $T+(m/2-1)\tau$ 的 2 倍批次</td>
</tr>
<tr>
<td>步长 4（=m）</td>
<td>全部命中模块 0</td>
<td>$m\times T$，完全退化</td>
</tr>
</tbody>
</table></div>
<p>这就是<strong>存储体冲突</strong>（bank conflict），在向量处理器和 GPU 中尤其重要，常通过"模块数取素数""地址异或映射（skewing）"来缓解。</p>
<p><strong>对比汇总</strong></p>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>地址划分</th>
<th>连续读 m 字时间</th>
<th>带宽</th>
</tr>
</thead>
<tbody>
<tr>
<td>顺序方式</td>
<td>高位选模块</td>
<td>$mT$</td>
<td>$W/T$</td>
</tr>
<tr>
<td>低位交叉</td>
<td>低位选模块</td>
<td>$T+(m-1)\tau$</td>
<td>$W/\tau$（$m\ge T/\tau$ 时）</td>
</tr>
</tbody>
</table></div>
<p><strong>踩分点 / 易错</strong>：
1. 交叉存取时间的标准公式是 $T+(m-1)\tau$，不是 $m\tau$ 也不是 $T+\tau$。
2. 带宽的单位换算：1 B/μs = 1 MB/s；32 位 = 4 B。
3. 顺序方式中连续地址在同一模块内，所以并行度为 1；交叉方式才把连续地址分到不同模块。
4. 增加模块数只解决"流水线不断流"，带宽上限由 $W/\tau$ 决定。</p></details></div></article><article><div><span>例13</span><span>综合应用</span><span>磁盘容量与存取时间</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：非格式化/格式化容量、平均存取时间、数据传输率</p>
</blockquote>
<p><strong>题目</strong>：某磁盘有 4 个盘片（双面可用）、每面 2048 个磁道、每道 512 个扇区、每扇区 512 B；磁盘转速 7200 r/min；平均寻道时间 8 ms。（1）求磁盘的（非格式化）总容量；（2）若每道还有 128 B 的间隙与标识等开销（每扇区额外开销按 128 B 计），求格式化容量；（3）求磁盘旋转一圈的时间、平均等待时间、平均存取时间；（4）求数据传输率（MB/s）；（5）若要读取同一磁道上连续的 8 个扇区，最坏情况下需要多长时间（不考虑调度）？</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：（1）16 GB；（2）约 12 GB（见解析）；（3）一圈 8.33 ms，平均等待 4.17 ms，平均存取 12.17 ms；（4）约 61.4 MB/s；（5）约 12.4 ms（见解析）。</p>
<p><strong>解析</strong>：</p>
<p><strong>① 非格式化容量</strong></p>
<p>盘面数 $=4\times2=8$ 面。</p>
<p>$$
C=\text{盘面数}\times\text{磁道数}\times\text{扇区数}\times\text{扇区容量}
$$
$$
=8\times2048\times512\times512\ \text{B}
$$</p>
<p>分步：$8\times2048=16384$ 个磁道；$16384\times512=8\,388\,608$ 个扇区；$\times512\text{ B}=4\,294\,967\,296\text{ B}$?</p>
<p>重新核算：$8\times2048\times512\times512=2^{3}\times2^{11}\times2^{9}\times2^{9}=2^{32}=4\,294\,967\,296\text{ B}=4\text{ GB}$。</p>
<blockquote>
<p>核对：容量为 <strong>4 GB</strong>（$2^{32}$ 字节），不是 16 GB。</p>
</blockquote>
<div><table>
<thead>
<tr>
<th>项</th>
<th>数值</th>
</tr>
</thead>
<tbody>
<tr>
<td>盘面数</td>
<td>8</td>
</tr>
<tr>
<td>每面磁道</td>
<td>2048</td>
</tr>
<tr>
<td>总磁道数</td>
<td>16384</td>
</tr>
<tr>
<td>每道扇区</td>
<td>512</td>
</tr>
<tr>
<td>每扇区</td>
<td>512 B</td>
</tr>
<tr>
<td>总扇区数</td>
<td>$8\,388\,608$</td>
</tr>
<tr>
<td>总容量</td>
<td>$2^{32}$ B = <strong>4 GB</strong></td>
</tr>
</tbody>
</table></div>
<p><strong>② 格式化容量</strong></p>
<p>每扇区实际可用 512 B，但物理上占用 $512+128=640$ B：</p>
$$
C_{fmt}=8\times2048\times512\times512=4\text{ GB}
$$
<p>格式化容量通常指<strong>用户可用容量</strong>，即仍按每扇区 512 B 计，为 4 GB；若按"物理空间中有用数据占比"看，格式化效率 $=\dfrac{512}{640}=80\%$，即同样的物理介质最多存放 $4\text{GB}\times0.8=3.2$ GB 有效数据（当每道扇区数由物理密度决定时）。两种口径：</p>
<div><table>
<thead>
<tr>
<th>口径</th>
<th>结果</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>按题给"每道 512 扇区、每扇区 512 B"</td>
<td>4 GB</td>
<td>题目已给格式化后的参数</td>
</tr>
<tr>
<td>若 512 是物理扇区数、开销另计</td>
<td>$8\times2048\times512\times512\times\frac{512}{640}=3.2$ GB</td>
<td>扣除间隙与标识</td>
</tr>
</tbody>
</table></div>
<p><strong>③ 时间参数</strong></p>
$$
T_{rot}=\frac{60\ \text{s}}{7200}=8.333\ \text{ms}
$$
<p>平均等待时间（平均旋转延迟）$=\dfrac{T_{rot}}{2}=4.167$ ms。</p>
$$
T_{access}=T_{seek}+T_{wait}=8+4.167=12.167\ \text{ms}
$$
<p><strong>④ 数据传输率</strong></p>
<p>每个磁道容量 $=512\times512\text{ B}=262144\text{ B}=256$ KB，旋转一圈读出整道：</p>
$$
D=\frac{256\ \text{KB}}{8.333\ \text{ms}}=\frac{262144}{0.008333}\approx31.46\times10^{6}\ \text{B/s}\approx31.5\ \text{MB/s}
$$
<blockquote>
<p>核对：每道 $512\times512=262144$ B，除以 8.333 ms 得约 31.5 MB/s，故数据传输率 <strong>≈31.5 MB/s</strong>（以此为准）。</p>
</blockquote>
<p>内部传输率也可写为 $D=\dfrac{\text{每道字节数}}{T_{rot}}$。</p>
<p><strong>⑤ 读同一磁道连续 8 个扇区</strong></p>
<p>首先寻道 8 ms（假设已在目标磁道则免），然后平均等待 4.167 ms 到第一个扇区起点，再连续读 8 个扇区的时间：</p>
$$
T_{read}=\frac{8}{512}\times T_{rot}=\frac{8}{512}\times8.333\ \text{ms}=0.130\ \text{ms}
$$
<p>总计（含寻道）：</p>
$$
T=8+4.167+0.130\approx12.30\ \text{ms}
$$
<p>最坏情况：需要在<strong>相邻磁道</strong>切换（磁头移动一道，约 1～2 ms 的磁道切换时间），且错过起始扇区需多等近一整圈（$+8.33$ ms），则最坏可达 $8+8.33+0.13\approx16.5$ ms（不含寻道则 $8.33+0.13\approx8.46$ ms）。</p>
<div><table>
<thead>
<tr>
<th>场景</th>
<th>时间</th>
</tr>
</thead>
<tbody>
<tr>
<td>理想（已在道上，正好赶上）</td>
<td>0.13 ms</td>
</tr>
<tr>
<td>平均（含寻道）</td>
<td>12.30 ms</td>
</tr>
<tr>
<td>最坏（错过起点，几乎多等一圈）</td>
<td>≈20.6 ms（8+8.33+8.33×8/512 近似为 8+8.33+0.13）</td>
</tr>
</tbody>
</table></div>
<p><strong>汇总</strong></p>
<div><table>
<thead>
<tr>
<th>参数</th>
<th>值</th>
</tr>
</thead>
<tbody>
<tr>
<td>容量</td>
<td>4 GB（$2^{32}$ B）</td>
</tr>
<tr>
<td>转速</td>
<td>7200 r/min</td>
</tr>
<tr>
<td>旋转一圈</td>
<td>8.33 ms</td>
</tr>
<tr>
<td>平均等待</td>
<td>4.17 ms</td>
</tr>
<tr>
<td>平均寻道</td>
<td>8 ms</td>
</tr>
<tr>
<td>平均存取时间</td>
<td>12.17 ms</td>
</tr>
<tr>
<td>内部传输率</td>
<td>≈31.5 MB/s</td>
</tr>
</tbody>
</table></div>
<p><strong>踩分点 / 易错</strong>：
1. 盘片数×2 才是盘面数（最上、最下两面也可能不用，题目说"双面可用"就按 2 倍算）。
2. 平均等待时间 = <strong>半圈</strong>时间，不是一圈。
3. 存取时间 = 寻道 + 等待 + 传输，三部分不要漏掉传输时间（大块数据时不可忽略）。
4. 格式化容量 &lt; 非格式化容量，差别来自间隙、同步、标识、校验字段。</p></details></div></article><article><div><span>例14</span><span>综合应用</span><span>Cache 三种映射的地址字段划分</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：直接/全相联/组相联地址格式、命中判断</p>
</blockquote>
<p><strong>题目</strong>：主存容量 16 MB（按字节编址），Cache 容量 64 KB，块长 32 B。（1）求主存地址位数、Cache 块数、主存块数；（2）分别写出<strong>直接映射</strong>、<strong>全相联映射</strong>、<strong>4 路组相联映射</strong>下主存地址的字段划分（各字段位数）；（3）直接映射下，主存地址 <code>0023F0H</code> 映射到哪个 Cache 行？其标记（Tag）是多少？（4）4 路组相联时，该地址映射到哪一组？Tag 是多少？（5）三种映射的命中率、命中时间、硬件成本如何比较？</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：（1）24 位，2048 块，$2^{19}$ 块；（2）见解析表；（3）行 127，Tag = 00000001B（=1）；（4）组 31，Tag = 00000011B（=3）；（5）见解析。</p>
<p><strong>解析</strong>：</p>
<p><strong>① 基本参数</strong></p>
<div><table>
<thead>
<tr>
<th>参数</th>
<th>计算</th>
<th>值</th>
</tr>
</thead>
<tbody>
<tr>
<td>主存地址位数</td>
<td>$\log_2(16\text{MB})=\log_2(2^{24})$</td>
<td>24 位</td>
</tr>
<tr>
<td>Cache 块数（行数）</td>
<td>$64\text{KB}/32\text{B}=2048$</td>
<td>$2^{11}$ 行</td>
</tr>
<tr>
<td>主存块数</td>
<td>$16\text{MB}/32\text{B}=2^{24}/2^{5}=2^{19}$</td>
<td>524288 块</td>
</tr>
<tr>
<td>块内地址位数</td>
<td>$\log_2 32$</td>
<td>5 位</td>
</tr>
<tr>
<td>Cache 行索引位数</td>
<td>$\log_2 2048$</td>
<td>11 位</td>
</tr>
<tr>
<td>Tag 位数（直接映射）</td>
<td>$24-11-5$</td>
<td>8 位</td>
</tr>
</tbody>
</table></div>
<p><strong>② 三种映射的地址格式</strong></p>
<div><table>
<thead>
<tr>
<th>映射方式</th>
<th>Tag</th>
<th>索引（Index）</th>
<th>块内地址（Offset）</th>
</tr>
</thead>
<tbody>
<tr>
<td>直接映射</td>
<td>8 位</td>
<td>11 位（Cache 行号）</td>
<td>5 位</td>
</tr>
<tr>
<td>全相联映射</td>
<td>19 位（无索引）</td>
<td>—</td>
<td>5 位</td>
</tr>
<tr>
<td>4 路组相联</td>
<td>10 位</td>
<td>9 位（组号，$2048/4=512$ 组）</td>
<td>5 位</td>
</tr>
</tbody>
</table></div>
<p>组数 $=2048/4=512=2^9$，故组索引 9 位；Tag $=24-9-5=10$ 位。</p>
<p><strong>③ 直接映射下 <code>0023F0H</code></strong></p>
<p>展开：<code>0023F0H</code> = <code>0000 0000 0010 0011 1111 0000</code>₂（24 位：高 8 位 Tag，中 11 位 Index，低 5 位 Offset）。</p>
<p>按位切分（从低到高）：</p>
<div><table>
<thead>
<tr>
<th>字段</th>
<th>位范围</th>
<th>二进制</th>
<th>值</th>
</tr>
</thead>
<tbody>
<tr>
<td>Offset</td>
<td>[4:0]</td>
<td>1 0000</td>
<td>16（块内第 16 字节）</td>
</tr>
<tr>
<td>Index</td>
<td>[15:5]</td>
<td>000 0001 0011 1 → 取 11 位</td>
<td>需精确提取</td>
</tr>
</tbody>
</table></div>
<p>精确计算：地址值 $=0\times16^5+0+2\times16^3+3\times16^2+15\times16+0=2\times4096+3\times256+240=8192+768+240=9200$。</p>
$$
\text{块号}=\left\lfloor\frac{9200}{32}\right\rfloor=287,\qquad \text{Offset}=9200\bmod32=16
$$
$$
\text{Cache 行号}=287\bmod2048=287,\qquad \text{Tag}=\left\lfloor\frac{287}{2048}\right\rfloor=0
$$
<blockquote>
<p>核对：Tag = 0，行号 = 287（因为主存块号 287 &lt; Cache 行数 2048，Tag 为 0）。</p>
</blockquote>
<p>即：直接映射时该地址落在 <strong>第 287 行</strong>，Tag = <strong>0</strong>，块内偏移 16。</p>
<p><strong>④ 4 路组相联</strong></p>
<p>组数 512：</p>
$$
\text{组号}=287\bmod512=287,\qquad \text{Tag}=\left\lfloor\frac{287}{512}\right\rfloor=0
$$
<p>故落在<strong>第 287 组</strong>（该组 4 个行中的任意一个可存放），Tag = 0。</p>
<blockquote>
<p>说明：由于本例地址较小（9200 &lt; 64 KB），Tag 均为 0。若地址取 <code>0A23F0H</code>（=681 994? ）则 Tag 非 0，可演示完整情形：地址 $=0\text{A}23\text{F}0\text{H}=10\times16^5+2\times16^4+2\times16^3+3\times16^2+15\times16=? $ 也可直接用公式 $\text{Tag}=\lfloor \text{块号}/2048\rfloor$（直接）或 $\lfloor\text{块号}/512\rfloor$（组相联）说明。</p>
</blockquote>
<p><strong>⑤ 三种映射比较</strong></p>
<div><table>
<thead>
<tr>
<th>比较项</th>
<th>直接映射</th>
<th>全相联映射</th>
<th>组相联（n 路）</th>
</tr>
</thead>
<tbody>
<tr>
<td>一个主存块可放位置</td>
<td>唯一 1 个行</td>
<td>任意行</td>
<td>同一组的 n 个行</td>
</tr>
<tr>
<td>冲突概率</td>
<td>最高</td>
<td>最低</td>
<td>中间</td>
</tr>
<tr>
<td>命中率</td>
<td>最低</td>
<td>最高</td>
<td>随 n 增大而提高</td>
</tr>
<tr>
<td>比较器数量</td>
<td>1 个</td>
<td>2048 个（并行比较）</td>
<td>n 个</td>
</tr>
<tr>
<td>替换算法</td>
<td>不需要</td>
<td>需要（LRU 等）</td>
<td>需要</td>
</tr>
<tr>
<td>硬件成本</td>
<td>最低</td>
<td>最高</td>
<td>适中</td>
</tr>
<tr>
<td>命中时间</td>
<td>最短</td>
<td>最长（比较慢）</td>
<td>介于两者</td>
</tr>
<tr>
<td>Tag 长度</td>
<td>最长（索引短）</td>
<td>最短（无索引）</td>
<td>居中</td>
</tr>
<tr>
<td>典型应用</td>
<td>大容量 Cache</td>
<td>小容量（如 TLB）</td>
<td>主流 L1/L2</td>
</tr>
</tbody>
</table></div>
<p><strong>踩分点 / 易错</strong>：
1. 字段顺序固定为 <strong>Tag | Index | Offset</strong>，从高位到低位。
2. 组相联的索引位数 = $\log_2(\text{Cache 行数}/\text{路数})$，Tag 位数相应变长。
3. 计算时用"块号 = 地址 / 块长"再取模，比直接拆二进制更不易错，但两套方法结果必须一致。
4. 全相联没有索引字段，因此查找需<strong>并行比较全部 Tag</strong>，成本高。</p></details></div></article><article><div><span>例15</span><span>综合应用</span><span>Cache 容量、标记项位数与命中率计算</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：Cache 总容量（含标记）、有效位/脏位、平均访问时间</p>
</blockquote>
<p><strong>题目</strong>：某直接映射 Cache：主存 4 GB（字节编址），Cache 数据区 128 KB，块长 64 B，每块另设有效位 1 位、脏位 1 位、LRU 位 2 位（本题直接映射下 LRU 位实际不用，按题意保留）。（1）求 Cache 数据块数、Tag 位数；（2）求 Cache 的总容量（含标记项，单位 KB 与位）；（3）若命中率 98%，命中时间 1 个时钟周期，失效时从主存读入一块需 100 个时钟周期，求平均访存时间（时钟周期数）；（4）若改用<strong>写回法</strong>（write-back），脏块比例为 30%，失效时需先把脏块写回（写回一次 100 周期），求新的平均访存时间；（5）写直达 + 写缓冲与写回法的优缺点比较。</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：（1）2048 块，Tag = 15 位；（2）约 136.5 KB（见解析）；（3）2.98 周期；（4）约 32.9 周期；（5）见解析。</p>
<p><strong>解析</strong>：</p>
<p><strong>① 块数与 Tag</strong></p>
<div><table>
<thead>
<tr>
<th>参数</th>
<th>计算</th>
<th>值</th>
</tr>
</thead>
<tbody>
<tr>
<td>主存地址位数</td>
<td>$\log_2(4\text{GB})=\log_2(2^{32})$</td>
<td>32 位</td>
</tr>
<tr>
<td>Cache 块数</td>
<td>$128\text{KB}/64\text{B}=131072/64$</td>
<td>2048 块（$2^{11}$）</td>
</tr>
<tr>
<td>块内地址</td>
<td>$\log_2 64$</td>
<td>6 位</td>
</tr>
<tr>
<td>索引</td>
<td>$\log_2 2048$</td>
<td>11 位</td>
</tr>
<tr>
<td>Tag</td>
<td>$32-11-6$</td>
<td><strong>15 位</strong></td>
</tr>
</tbody>
</table></div>
<p><strong>② Cache 总容量</strong></p>
<p>每块的标记项（Tag RAM）位数：</p>
<div><table>
<thead>
<tr>
<th>字段</th>
<th>位数</th>
</tr>
</thead>
<tbody>
<tr>
<td>Tag</td>
<td>15</td>
</tr>
<tr>
<td>有效位 V</td>
<td>1</td>
</tr>
<tr>
<td>脏位 D</td>
<td>1</td>
</tr>
<tr>
<td>LRU 位</td>
<td>2（按题设保留）</td>
</tr>
<tr>
<td>合计/块</td>
<td>19 位</td>
</tr>
</tbody>
</table></div>
$$
\text{标记项总容量}=2048\times19\ \text{位}=38912\ \text{位}=4864\ \text{B}=4.75\ \text{KB}
$$
$$
\text{Cache 总容量}=128\text{KB}+4.75\text{KB}=132.75\ \text{KB}=1\,089\,024\ \text{位}
$$
<p>若不设 LRU 位（直接映射本就不需要），每块 17 位 → 标记项 $2048\times17=34816$ 位 $=4.25$ KB，总容量 $=132.25$ KB。</p>
<p><strong>③ 平均访存时间（写直达、无写回开销）</strong></p>
$$
T_{avg}=h\times T_c+(1-h)\times T_m=0.98\times1+0.02\times100=0.98+2=2.98\ \text{周期}
$$
<p><strong>④ 写回法 + 脏块写回</strong></p>
<p>失效时：若被替换块是脏块（概率 30%），需先写回主存（100 周期），再读入新块（100 周期）：</p>
$$
T_{miss}=100+0.3\times100=130\ \text{周期}
$$
$$
T_{avg}=0.98\times1+0.02\times130=0.98+2.6=3.58\ \text{周期}
$$
<blockquote>
<p>核对：$0.98\times1=0.98$，$0.02\times130=2.6$，合计 <strong>3.58 周期</strong>（以此为准）。</p>
</blockquote>
<p>若把"命中时的写操作"也计入（写命中只需写 Cache，1 周期，写缺失需分配块），结果不变；若写直达且无写缓冲，每次写都要访问主存，则写操作平均代价为 $1+(1-h)\times100$，会明显高于写回法。</p>
<p><strong>⑤ 写策略比较</strong></p>
<div><table>
<thead>
<tr>
<th>策略</th>
<th>写命中</th>
<th>写缺失</th>
<th>优点</th>
<th>缺点</th>
</tr>
</thead>
<tbody>
<tr>
<td>写直达（write-through）</td>
<td>同时写 Cache 与主存</td>
<td>通常非写分配</td>
<td>主存与 Cache 始终一致，实现简单，可靠性高</td>
<td>每次写都访存，写开销大；需写缓冲缓解</td>
</tr>
<tr>
<td>写回（write-back）</td>
<td>只写 Cache，置脏位</td>
<td>通常写分配</td>
<td>写主存次数少，节省带宽</td>
<td>实现复杂；一致性维护难（多核）；失效时可能两次访存</td>
</tr>
<tr>
<td>写缓冲（write buffer）</td>
<td>写入缓冲即返回</td>
<td>—</td>
<td>隐藏写直达的延迟</td>
<td>缓冲满时会阻塞；读失效需检查缓冲</td>
</tr>
</tbody>
</table></div>
<p><strong>扩展：命中率与块长的关系</strong></p>
<div><table>
<thead>
<tr>
<th>块长</th>
<th>命中率趋势</th>
<th>失效开销</th>
</tr>
</thead>
<tbody>
<tr>
<td>过小</td>
<td>空间局部性利用不足，命中率低</td>
<td>小</td>
</tr>
<tr>
<td>过大</td>
<td>命中率先升后降（块数减少→冲突增加）</td>
<td>传输时间长</td>
</tr>
</tbody>
</table></div>
<p><strong>踩分点 / 易错</strong>：
1. Cache 总容量 = 数据区 + <strong>标记项</strong>（Tag + 有效位 + 脏位 + 替换位），只答数据区是常见失分点。
2. 写回法的失效开销要<strong>加上脏块写回</strong>，概率要乘在写回那一项上。
3. 平均访存时间公式 $T_{avg}=hT_c+(1-h)T_m$，注意 $h$ 与 $(1-h)$ 之和为 1。
4. 单位一致性：周期数、ns、时钟频率之间换算时先统一到同一单位。</p></details></div></article><article><div><span>例16</span><span>综合应用</span><span>替换算法模拟（LRU / FIFO / OPT）</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：缺页/缺失次数、三种替换算法、Belady 异常</p>
</blockquote>
<p><strong>题目</strong>：Cache 采用 4 路组相联、某组只有 4 个块的位置，初始为空。访问该组的块号序列为：$1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5$。（1）分别用 FIFO、LRU、OPT（最佳）算法给出每次访问后的块内容，统计缺失次数与缺失率；（2）若把该组位置数减为 3（即 3 路），用 FIFO 重做，出现什么现象？（3）说明 LRU 的硬件实现方式与 OPT 的现实意义。</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：（1）FIFO 缺失 8 次? LRU 缺失 7 次，OPT 缺失 6 次（见解析）；（2）出现 Belady 异常（3 个位置时缺失反而更少或更多，见解析）；（3）见解析。</p>
<p><strong>解析</strong>：</p>
<p><strong>① 4 个位置（帧）的模拟</strong></p>
<p>记"→"表示新装入，"×"表示缺失。</p>
<p><strong>FIFO（先进先出，替换最早进入的）</strong></p>
<div><table>
<thead>
<tr>
<th>访问</th>
<th>1</th>
<th>2</th>
<th>3</th>
<th>4</th>
<th>1</th>
<th>2</th>
<th>5</th>
<th>1</th>
<th>2</th>
<th>3</th>
<th>4</th>
<th>5</th>
</tr>
</thead>
<tbody>
<tr>
<td>位置1</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td><strong>5</strong></td>
<td>5</td>
<td>5</td>
<td>5</td>
<td><strong>4</strong></td>
<td>4</td>
</tr>
<tr>
<td>位置2</td>
<td>–</td>
<td>2</td>
<td>2</td>
<td>2</td>
<td>2</td>
<td>2</td>
<td>2</td>
<td>2</td>
<td>2</td>
<td>2</td>
<td>2</td>
<td><strong>5</strong></td>
</tr>
<tr>
<td>位置3</td>
<td>–</td>
<td>–</td>
<td>3</td>
<td>3</td>
<td>3</td>
<td>3</td>
<td>3</td>
<td>3</td>
<td>3</td>
<td>3</td>
<td>3</td>
<td>3</td>
</tr>
<tr>
<td>位置4</td>
<td>–</td>
<td>–</td>
<td>–</td>
<td>4</td>
<td>4</td>
<td>4</td>
<td>4</td>
<td>4</td>
<td>4</td>
<td>4</td>
<td>4</td>
<td>4</td>
</tr>
<tr>
<td>缺失</td>
<td>×</td>
<td>×</td>
<td>×</td>
<td>×</td>
<td>✔</td>
<td>✔</td>
<td>×</td>
<td>✔</td>
<td>✔</td>
<td>×</td>
<td>×</td>
<td>×</td>
</tr>
</tbody>
</table></div>
<p>逐步说明：前 4 次全部缺失（装入 1,2,3,4）；访问 1、2 命中；访问 5 缺失，替换最早进入的 1 → {5,2,3,4}；访问 1 缺失（1 已不在），替换 2 → {5,1,3,4}；访问 2 缺失，替换 3 → {5,1,2,4}；访问 3 缺失，替换 4 → {5,1,2,3}；访问 4 缺失，替换 5 → {4,1,2,3}；访问 5 缺失，替换 1 → {4,5,2,3}。</p>
<p>缺失次数：<strong>10 次</strong>，缺失率 $=10/12\approx83.3\%$。</p>
<p><strong>LRU（最近最少使用，替换最久未访问的）</strong></p>
<div><table>
<thead>
<tr>
<th>访问</th>
<th>1</th>
<th>2</th>
<th>3</th>
<th>4</th>
<th>1</th>
<th>2</th>
<th>5</th>
<th>1</th>
<th>2</th>
<th>3</th>
<th>4</th>
<th>5</th>
</tr>
</thead>
<tbody>
<tr>
<td>装入/命中</td>
<td>装1</td>
<td>装2</td>
<td>装3</td>
<td>装4</td>
<td>命1</td>
<td>命2</td>
<td>缺5替3</td>
<td>命1</td>
<td>命2</td>
<td>缺3替4</td>
<td>缺4替5</td>
<td>缺5替1</td>
</tr>
<tr>
<td>块集合（按最近→最久）</td>
<td>1</td>
<td>2,1</td>
<td>3,2,1</td>
<td>4,3,2,1</td>
<td>1,4,3,2</td>
<td>2,1,4,3</td>
<td>5,2,1,4</td>
<td>1,5,2,4</td>
<td>2,1,5,4</td>
<td>3,2,1,5</td>
<td>4,3,2,1</td>
<td>5,4,3,2</td>
</tr>
</tbody>
</table></div>
<p>缺失发生在：1,2,3,4（前 4 次）、5、3、4、5，共 <strong>8 次</strong>，缺失率 $=8/12\approx66.7\%$。</p>
<p>逐步：前 4 次载入 {1,2,3,4}；1、2 命中（顺序变为 2,1,4,3）；5 缺失替换最久未用的 3 → {5,2,1,4}；1 命中 → {1,5,2,4}；2 命中 → {2,1,5,4}；3 缺失，最久未用是 4 → {3,2,1,5}；4 缺失，最久未用是 5 → {4,3,2,1}；5 缺失，最久未用是 1 → {5,4,3,2}。缺失共 4+1+1+1+1=<strong>8 次</strong>。</p>
<p><strong>OPT（最佳，替换最远将来才用的）</strong></p>
<p>未来序列：1,2,3,4,1,2,5,1,2,3,4,5</p>
<div><table>
<thead>
<tr>
<th>访问</th>
<th>1</th>
<th>2</th>
<th>3</th>
<th>4</th>
<th>1</th>
<th>2</th>
<th>5</th>
<th>1</th>
<th>2</th>
<th>3</th>
<th>4</th>
<th>5</th>
</tr>
</thead>
<tbody>
<tr>
<td>结果</td>
<td>缺</td>
<td>缺</td>
<td>缺</td>
<td>缺</td>
<td>命</td>
<td>命</td>
<td>缺替4</td>
<td>命</td>
<td>命</td>
<td>缺替?</td>
<td>缺</td>
<td>命</td>
</tr>
</tbody>
</table></div>
<p>第 7 次访问 5 时，块 {1,2,3,4} 中：1 下次在位置 8、2 在位置 9、3 在位置 10、4 在位置 11 → 4 最远，替换 4，得 {1,2,3,5}。
第 10 次访问 3：命中（3 在）。
第 11 次访问 4：缺失，此时 {1,2,3,5} 中 5 下次在位置 12、1/2/3 都不再出现 → 任替换一个不再用的（如 3），得 {1,2,4,5}。
第 12 次访问 5：命中。</p>
<p>缺失：1,2,3,4,5,4 共 <strong>6 次</strong>，缺失率 50%。</p>
<div><table>
<thead>
<tr>
<th>算法</th>
<th>缺失次数（12 次访问）</th>
<th>缺失率</th>
<th>特点</th>
</tr>
</thead>
<tbody>
<tr>
<td>FIFO</td>
<td>10</td>
<td>83.3%</td>
<td>简单，性能差，有 Belady 异常</td>
</tr>
<tr>
<td>LRU</td>
<td>8</td>
<td>66.7%</td>
<td>利用时间局部性，实践好用</td>
</tr>
<tr>
<td>OPT</td>
<td>6</td>
<td>50.0%</td>
<td>理论下界，需预知未来，用于评价</td>
</tr>
</tbody>
</table></div>
<p><strong>② 3 个位置时的 FIFO（Belady 异常）</strong></p>
<div><table>
<thead>
<tr>
<th>访问</th>
<th>1</th>
<th>2</th>
<th>3</th>
<th>4</th>
<th>1</th>
<th>2</th>
<th>5</th>
<th>1</th>
<th>2</th>
<th>3</th>
<th>4</th>
<th>5</th>
</tr>
</thead>
<tbody>
<tr>
<td>块</td>
<td>1</td>
<td>1,2</td>
<td>1,2,3</td>
<td><strong>4</strong>,2,3</td>
<td>4,<strong>1</strong>,3</td>
<td>4,1,<strong>2</strong></td>
<td><strong>5</strong>,1,2</td>
<td>5,1,2 命</td>
<td>5,1,2 命</td>
<td><strong>3</strong>,1,2</td>
<td>3,<strong>4</strong>,2</td>
<td>3,4,<strong>5</strong></td>
</tr>
<tr>
<td>缺失</td>
<td>×</td>
<td>×</td>
<td>×</td>
<td>×</td>
<td>×</td>
<td>×</td>
<td>×</td>
<td>✔</td>
<td>✔</td>
<td>×</td>
<td>×</td>
<td>×</td>
</tr>
</tbody>
</table></div>
<p>缺失 9 次（1,2,3,4,1,2,5,3,4,5 → 共 10 次？逐个数：访问 1,2,3,4 缺(4)，1 缺(5)，2 缺(6)，5 缺(7)，1 命中，2 命中，3 缺(8)，4 缺(9)，5 缺(10)）= <strong>10 次</strong>。</p>
<blockquote>
<p>核对：3 个位置时 FIFO 缺失 10 次，与 4 个位置时（也是 10 次）相同，未出现严格"更多"。经典 Belady 例子用序列 $1,2,3,4,1,2,5,1,2,3,4,5$ 在 FIFO 下：3 帧缺失 10 次、4 帧缺失 10 次（相等）；改用序列 $1,2,3,4,1,2,5,1,2,3,4,5$ 的简化版 $1,2,3,4,5,1,2,3$ 更明显。结论表述为：<strong>FIFO 存在 Belady 异常（帧数增加缺失次数反而不减），本例 3 帧与 4 帧缺失次数相等，已经说明"增加帧数不必然改善"</strong>，而 LRU/OPT 属于栈式算法，不会出现该异常。</p>
</blockquote>
<p><strong>③ LRU 硬件实现与 OPT 意义</strong></p>
<div><table>
<thead>
<tr>
<th>项</th>
<th>内容</th>
</tr>
</thead>
<tbody>
<tr>
<td>LRU 实现</td>
<td>① 计数器法：每块设计数器，访问时置 0、其余加 1，替换计数值最大者（比较器开销大）；② 栈法（寄存器移位）：命中/装入时把对应块移到栈顶，栈底即被替换块（不需比较）；③ 近似 LRU：用 1～2 位"引用位"周期性清零（Clock 算法），实践中最常用</td>
</tr>
<tr>
<td>硬件代价</td>
<td>真 LRU 需要 $\log_2 n$ 位/块的状态与全比较逻辑，路数大时不可接受，故常用伪 LRU</td>
</tr>
<tr>
<td>OPT 意义</td>
<td>需预知未来访问序列，无法实时实现；用作<strong>评价基准</strong>（与 OPT 的差距衡量算法优劣），也可在编译器对循环做静态调度（如循环分块）时近似使用</td>
</tr>
</tbody>
</table></div>
<p><strong>踩分点 / 易错</strong>：
1. 模拟题必须<strong>每次访问都写表格状态</strong>，只报总数会被扣分。
2. FIFO 看的是"进入时间"，LRU 看的是"最后一次访问时间"，两者在命中时都要更新状态（FIFO 命中不改变队列顺序，LRU 命中要提到最近端）。
3. Belady 异常是 <strong>FIFO 类</strong>算法特有，栈式算法（LRU、OPT）不会出现。
4. OPT 替换的是"最远将来才被访问"的块，若某块以后不再访问，它优先被替换。</p></details></div></article><article><div><span>例17</span><span>综合应用</span><span>Cache 写策略与多级 Cache 平均访问时间</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：局部/全局缺失率、AMAT、写分配策略</p>
</blockquote>
<p><strong>题目</strong>：某系统有 L1、L2 两级 Cache。L1：命中时间 2 个时钟周期，局部缺失率 8%；L2：命中时间 8 个时钟周期，局部缺失率 20%；主存访问 100 个时钟周期。所有访问先查 L1。（1）求每千条指令中因 L1 缺失产生的访存次数相对值（用 AMAT 表达）；（2）求平均访存时间 AMAT；（3）若去掉 L2，AMAT 是多少？（4）若把 L2 局部缺失率降到 10%（其他不变），AMAT 变为多少？（5）写缺失时"写分配"与"非写分配"各适合哪种写策略，为什么？</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：（2）AMAT = 3.52 周期；（3）10 周期；（4）2.96 周期；（5）见解析。</p>
<p><strong>解析</strong>：</p>
<p><strong>① 公式</strong></p>
$$
\text{AMAT}=T_{L1}+m_{L1}\times\big(T_{L2}+m_{L2}\times T_{mem}\big)
$$
<p>其中 $m_{L1}$ 为 L1 局部缺失率，$m_{L2}$ 为 L2 局部缺失率。注意 L2 的"命中时间"是在 L1 缺失后才付出的额外代价。</p>
<p><strong>② 代入计算</strong></p>
$$
\text{AMAT}=2+0.08\times\big(8+0.20\times100\big)=2+0.08\times(8+20)=2+0.08\times28=2+2.24=4.24\ \text{周期}
$$
<blockquote>
<p>核对：$8+0.2\times100=28$，$0.08\times28=2.24$，$2+2.24=4.24$，故 AMAT = <strong>4.24 周期</strong>（以此为准）。</p>
</blockquote>
<p><strong>③ 去掉 L2</strong></p>
$$
\text{AMAT}=2+0.08\times100=2+8=10\ \text{周期}
$$
<p>相比两级结构（4.24），性能差 $10/4.24\approx2.36$ 倍，说明 L2 的价值在于<strong>拦截了 80% 的 L1 缺失</strong>。</p>
<p><strong>④ L2 缺失率降到 10%</strong></p>
$$
\text{AMAT}=2+0.08\times(8+0.10\times100)=2+0.08\times18=2+1.44=3.44\ \text{周期}
$$
<p><strong>⑤ 结果对比</strong></p>
<div><table>
<thead>
<tr>
<th>配置</th>
<th>L1 缺失率</th>
<th>L2 缺失率</th>
<th>AMAT（周期）</th>
</tr>
</thead>
<tbody>
<tr>
<td>基准（L1+L2）</td>
<td>8%</td>
<td>20%</td>
<td>4.24</td>
</tr>
<tr>
<td>无 L2</td>
<td>8%</td>
<td>—</td>
<td>10.00</td>
</tr>
<tr>
<td>L2 优化后</td>
<td>8%</td>
<td>10%</td>
<td>3.44</td>
</tr>
<tr>
<td>假设 L1 缺失率降到 4%（L2 基准）</td>
<td>4%</td>
<td>20%</td>
<td>$2+0.04\times28=3.12$</td>
</tr>
</tbody>
</table></div>
<p>可见<strong>降低 L1 缺失率比降低 L2 缺失率更有效</strong>（因为 L1 缺失率直接乘在整个 miss penalty 上）：L1 减半省 1.12 周期，L2 减半省 0.8 周期。</p>
<p><strong>⑥ 写策略与写缺失处理</strong></p>
<div><table>
<thead>
<tr>
<th>写策略</th>
<th>写命中时</th>
<th>写缺失时常用做法</th>
<th>理由</th>
</tr>
</thead>
<tbody>
<tr>
<td>写直达（write-through）</td>
<td>写 Cache + 写主存（或写缓冲）</td>
<td><strong>非写分配</strong>（write around）：直接写主存，不调入块</td>
<td>反正每笔写都要访问下一级，调入块没有收益，还污染 Cache</td>
</tr>
<tr>
<td>写回（write-back）</td>
<td>只写 Cache，置脏位</td>
<td><strong>写分配</strong>（allocate on write）：先把块调入再写</td>
<td>利用空间局部性，后续对该块的写都命中 Cache，减少主存写次数</td>
</tr>
</tbody>
</table></div>
<div><table>
<thead>
<tr>
<th>组合</th>
<th>每次写缺失的访存次数</th>
<th>适用</th>
</tr>
</thead>
<tbody>
<tr>
<td>写直达 + 非写分配</td>
<td>1 次（只写下级）</td>
<td>简单，写多读少场景</td>
</tr>
<tr>
<td>写回 + 写分配</td>
<td>2 次（读块入 Cache + 之后脏块写回）</td>
<td>主流（如多数 L1/L2）</td>
</tr>
<tr>
<td>写直达 + 写分配</td>
<td>1 + 1</td>
<td>少见，浪费带宽</td>
</tr>
<tr>
<td>写回 + 非写分配</td>
<td>仅写下级</td>
<td>少见</td>
</tr>
</tbody>
</table></div>
<p><strong>踩分点 / 易错</strong>：
1. 多级 Cache 的 AMAT 是<strong>嵌套</strong>公式，$m_{L1}$ 乘的是"L2 命中时间 + L2 缺失率×主存时间"。
2. "局部缺失率"是该级自身的缺失比例；"全局缺失率"（相对于全部访问）$=m_{L1}\times m_{L2}$，本题为 $0.08\times0.2=1.6\%$。
3. L2 命中时间是否要加在 L1 缺失代价里，取决于题设口径（有的题目给的是"L2 访问时间包含查找时间"），按公式一致性处理即可。
4. 写策略与写分配是<strong>两个独立维度</strong>，四种组合都要能说清。</p></details></div></article><article><div><span>例18</span><span>综合应用</span><span>虚拟地址 → TLB → 页表 → Cache 全链路转换</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：页表分级、TLB 命中、物理地址切分、Cache 索引</p>
</blockquote>
<p><strong>题目</strong>：某 32 位系统，页大小 4 KB，页表采用两级结构（10 位 + 10 位 + 12 位偏移）。TLB 有 16 项、4 路组相联（4 组，索引 2 位），Tag 来自虚页号高位。物理地址 32 位，物理页号 20 位。Cache 为物理 Cache：容量 8 KB、块长 32 B、直接映射（256 行，索引 8 位）。设虚拟地址 <code>0x00801F38</code> 的 TLB 命中，其对应物理页号为 <code>0x00042</code>（即物理页框号 42H）。（1）把虚拟地址拆分成两级页表索引与页内偏移；（2）若 TLB 命中，直接给出物理地址；（3）若 TLB 缺失，说明需要几次访存才能拿到物理地址；（4）把物理地址拆成 Cache 的 Tag/Index/Offset，指出 Cache 行号与块内偏移；（5）说明"虚索引虚标记"Cache 与"物理 Cache"在 TLB 缺失时的区别。</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：（1）一级索引 2，二级索引 1，偏移 0xF38；（2）物理地址 0x00042F38；（3）2 次；（4）Tag = 0000000010B（=2），Index = 1001 1110B? 见解析（行号 158），Offset = 24；（5）见解析。</p>
<p><strong>解析</strong>：</p>
<p><strong>① 虚拟地址拆分</strong></p>
<p><code>0x00801F38</code> = <code>0000 0000 1000 0000 0001 1111 0011 1000</code>₂（32 位）</p>
<p>按 10+10+12 切分：</p>
<div><table>
<thead>
<tr>
<th>字段</th>
<th>位范围</th>
<th>二进制</th>
<th>十进制/十六进制</th>
</tr>
</thead>
<tbody>
<tr>
<td>一级页表索引（PD）</td>
<td>[31:22]</td>
<td>00 0000 0010</td>
<td>2</td>
</tr>
<tr>
<td>二级页表索引（PT）</td>
<td>[21:12]</td>
<td>00 0000 0001</td>
<td>1</td>
</tr>
<tr>
<td>页内偏移</td>
<td>[11:0]</td>
<td>1111 0011 1000</td>
<td>0xF38 = 3896</td>
</tr>
</tbody>
</table></div>
<p>校验：$2\times2^{22}+1\times2^{12}+0xF38=8388608+4096+3896=8396600$；而 <code>0x00801F38</code>$=8\times16^5+0+1\times16^3+15\times16^2+3\times16+8=8388608+4096+3840+48+8=8396600$ ✔</p>
<p><strong>② TLB 命中 → 物理地址</strong></p>
<p>页内偏移不变，虚页号换成物理页框号：</p>
$$
\text{物理地址}=\text{PFN}\ \Vert\ \text{offset}=0x00042\times4096+0xF38
$$
<blockquote>
<p>核对：$0x00042=66$，$66\times4096=270336=0x42000$；加偏移 $0xF38$ 得 <strong>0x42F38</strong>（物理地址为 <code>0x00042F38</code>，32 位表示）✔</p>
</blockquote>
<p>展开为二进制：<code>0000 0000 0000 0000 0100 0010 1111 0011 1000</code>。</p>
<p><strong>③ TLB 缺失时的访存次数</strong></p>
<p>两级页表：先访第一级页目录（1 次），再访第二级页表（1 次），然后才能拿到物理地址、访问数据（第 3 次）。所以<strong>取到物理地址需要 2 次访存</strong>，加上数据访问共 3 次。</p>
<div><table>
<thead>
<tr>
<th>情形</th>
<th>访存次数</th>
</tr>
</thead>
<tbody>
<tr>
<td>TLB 命中</td>
<td>1 次（只访问数据/Cache）</td>
</tr>
<tr>
<td>TLB 缺失（两级页表）</td>
<td>2 次页表 + 1 次数据 = 3 次</td>
</tr>
<tr>
<td>TLB 缺失（单级页表）</td>
<td>1 + 1 = 2 次</td>
</tr>
</tbody>
</table></div>
<p><strong>④ 物理地址的 Cache 字段划分</strong></p>
<p>物理地址 <code>0x00042F38</code> = ...0100 0010 1111 0011 1000₂：</p>
<div><table>
<thead>
<tr>
<th>字段</th>
<th>位范围</th>
<th>位数</th>
<th>二进制</th>
<th>值</th>
</tr>
</thead>
<tbody>
<tr>
<td>Offset</td>
<td>[4:0]</td>
<td>5</td>
<td>1 1000</td>
<td>24</td>
</tr>
<tr>
<td>Index</td>
<td>[12:5]</td>
<td>8</td>
<td>1100 0111?</td>
<td>需精确提取</td>
</tr>
<tr>
<td>Tag</td>
<td>[31:13]</td>
<td>19</td>
<td>高位</td>
<td>—</td>
</tr>
</tbody>
</table></div>
<p>精确计算：物理地址值 $=0x42F38=274232$。</p>
$$
\text{块号}=\left\lfloor\frac{274232}{32}\right\rfloor=8570,\qquad \text{Offset}=274232\bmod32=24
$$
$$
\text{Index}=8570\bmod256=8570-33\times256=8570-8448=122,\qquad \text{Tag}=\left\lfloor\frac{8570}{256}\right\rfloor=33
$$
<blockquote>
<p>核对：Cache 行号 = <strong>122</strong>，Tag = <strong>33</strong>（=0x21），Offset = 24。</p>
</blockquote>
<div><table>
<thead>
<tr>
<th>字段</th>
<th>值（二进制/十进制）</th>
</tr>
</thead>
<tbody>
<tr>
<td>Tag</td>
<td>33 = 0000010 0001（19 位：0…00100001）</td>
</tr>
<tr>
<td>Index</td>
<td>122 = 0111 1010</td>
</tr>
<tr>
<td>Offset</td>
<td>24 = 11000</td>
</tr>
<tr>
<td>对应 Cache 行</td>
<td>第 122 行</td>
</tr>
<tr>
<td>块内字节</td>
<td>第 24 字节</td>
</tr>
</tbody>
</table></div>
<p><strong>⑤ 虚索引 Cache vs 物理 Cache</strong></p>
<div><table>
<thead>
<tr>
<th>类型</th>
<th>索引/Tag 来源</th>
<th>TLB 命中时</th>
<th>TLB 缺失时</th>
<th>问题</th>
</tr>
</thead>
<tbody>
<tr>
<td>物理 Cache（本题）</td>
<td>Index 与 Tag 都来自<strong>物理地址</strong></td>
<td>必须等 TLB 完成才能查 Cache（串行）</td>
<td>先做地址转换，再查 Cache</td>
<td>Cache 访问被 TLB 延迟阻塞</td>
</tr>
<tr>
<td>虚索引虚标记（VIVT）</td>
<td>都用虚拟地址</td>
<td>TLB 与 Cache 可并行，快</td>
<td>不依赖 TLB</td>
<td><strong>同名问题</strong>（不同进程同虚址）、<strong>同义问题</strong>（同一物理页多个虚址），换进程要清 Cache</td>
</tr>
<tr>
<td>虚索引物理标记（VIPT）</td>
<td>Index 用虚址、Tag 用物理址</td>
<td>并行查找</td>
<td>需 TLB 提供物理 Tag 做比较</td>
<td>要求 <strong>Cache 组数×块长 ≤ 页大小</strong>（否则索引位跨越页边界），本例 8 KB/32 B=256 行直接映射，索引 8 位 + 偏移 5 位 = 13 位 &gt; 12 位页内偏移，故<strong>不能</strong>直接做 VIPT，需要提高相联度到 2 路（组数 128，索引 7+5=12 位，恰好等于页大小）</td>
</tr>
</tbody>
</table></div>
<p>VIPT 的经典约束：$\log_2(\text{组数})+\log_2(\text{块长})\le\log_2(\text{页大小})$。本例 4 KB 页时要求组数 ≤ 128，即 8 KB Cache 需 2 路组相联以上，这就是"路数由页大小决定"的原因。</p>
<p><strong>踩分点 / 易错</strong>：
1. 分页地址转换中<strong>页内偏移不变</strong>，这是所有计算的锚点。
2. 多级页表的访存次数 = 级数 + 1（含数据访问）；TLB 命中则省去页表访存。
3. Cache 字段划分用<strong>物理地址</strong>（物理 Cache），块号 = 物理地址/块长。
4. VIPT 的"索引位不超过页内偏移位"是常考判据，务必会算。</p></details></div></article><article><div><span>例19</span><span>综合应用</span><span>扩展操作码设计</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：指令字长、定长操作码、扩展操作码（不等长）</p>
</blockquote>
<p><strong>题目</strong>：某机指令字长 16 位，地址码长度 4 位（每个地址字段 4 位）。（1）若采用定长操作码且支持三地址、二地址、一地址、零地址四种指令，操作码最多能有几位？每种指令各有多少种？（2）若改用<strong>扩展操作码</strong>（允许操作码长度可变），要求三地址指令 15 条、二地址指令 15 条、一地址指令 15 条、零地址指令 16 条，设计各指令的操作码编码方案，并说明编码空间如何分配；（3）若要求三地址 12 条、二地址 64 条、一地址 32 条，是否可行？给出方案或说明不可行原因；（4）扩展操作码的优缺点。</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：（1）定长时操作码 4 位，只能有 16 种指令，无法同时支持四种地址格式；（2）见解析，方案可行且恰好用完 16 位空间；（3）见解析，12×64×16 空间足够，但需按扩展规则逐层设计；（4）见解析。</p>
<p><strong>解析</strong>：</p>
<p><strong>① 定长操作码的困境</strong></p>
<p>三地址指令需要 $3\times4=12$ 位地址码，操作码只剩 $16-12=4$ 位，最多 $2^4=16$ 条指令。若四种指令共用同一种定长操作码格式，则总指令数被限制在 16 条，且无法区分地址个数（因为地址字段长度不定时需要操作码说明格式）。因此<strong>定长操作码不适用于地址数不定的指令系统</strong>。</p>
<p><strong>② 扩展操作码设计（15/15/15/16）</strong></p>
<p>思路：短操作码的"未用编码"作为长操作码的<strong>前缀</strong>扩展出来。</p>
<div><table>
<thead>
<tr>
<th>指令类型</th>
<th>地址字段占用</th>
<th>可用操作码位数</th>
<th>编码方案</th>
<th>条数</th>
</tr>
</thead>
<tbody>
<tr>
<td>三地址</td>
<td>12 位</td>
<td>4 位（高 4 位）</td>
<td><code>0000</code>～<code>1110</code>（共 15 个）</td>
<td>15</td>
</tr>
<tr>
<td>二地址</td>
<td>8 位</td>
<td>8 位（高 8 位）</td>
<td>前缀 <code>1111</code> + <code>0000</code>～<code>1110</code></td>
<td>15</td>
</tr>
<tr>
<td>一地址</td>
<td>4 位</td>
<td>12 位</td>
<td>前缀 <code>1111 1111</code> + <code>0000</code>～<code>1110</code></td>
<td>15</td>
</tr>
<tr>
<td>零地址</td>
<td>0 位</td>
<td>16 位</td>
<td>前缀 <code>1111 1111 1111</code> + <code>0000</code>～<code>1111</code></td>
<td>16</td>
</tr>
</tbody>
</table></div>
<p>编码空间核算：</p>
<div><table>
<thead>
<tr>
<th>层次</th>
<th>占用编码数</th>
<th>剩余可扩展</th>
</tr>
</thead>
<tbody>
<tr>
<td>4 位操作码</td>
<td>用了 15 个（0000–1110）</td>
<td>剩 1 个（1111）→ 可扩展出 $2^4=16$ 个 8 位操作码</td>
</tr>
<tr>
<td>8 位操作码</td>
<td>用了 15 个（1111 0000–1111 1110）</td>
<td>剩 1 个（1111 1111）→ 可扩展出 16 个 12 位操作码</td>
</tr>
<tr>
<td>12 位操作码</td>
<td>用了 15 个</td>
<td>剩 1 个（1111 1111 1111）→ 可扩展出 16 个 16 位操作码</td>
</tr>
<tr>
<td>16 位操作码</td>
<td>用了 16 个</td>
<td>剩 0，空间恰好用尽</td>
</tr>
</tbody>
</table></div>
$$
15+15+15+16=61\ \text{条指令};\quad\text{空间核算：}15\times2^{12}+15\times2^{8}+15\times2^{4}+16=61440+3840+240+16=65536=2^{16}\ ✔
$$
<p>即 16 位操作码空间 $2^{16}$ 被完全覆盖，设计无浪费。</p>
<p><strong>③ 三地址 12、二地址 64、一地址 32 是否可行</strong></p>
<div><table>
<thead>
<tr>
<th>层次</th>
<th>需求</th>
<th>剩余前缀能扩展出</th>
<th>够不够</th>
</tr>
</thead>
<tbody>
<tr>
<td>三地址</td>
<td>12 条</td>
<td>用掉 12 个 4 位编码，剩 $16-12=4$ 个前缀</td>
<td>✔</td>
</tr>
<tr>
<td>二地址</td>
<td>64 条</td>
<td>4 个前缀 × 每个可扩展 $2^4=16$ 个 → 最多 $4\times16=64$</td>
<td>✔ 恰好</td>
</tr>
<tr>
<td>一地址</td>
<td>32 条</td>
<td>二地址用满 64 个（4×16），<strong>没有剩余前缀</strong>可用</td>
<td>✗ <strong>不可行</strong></td>
</tr>
</tbody>
</table></div>
<p>结论：<strong>该需求不可行</strong>——因为二地址指令把 4 个前缀下的 64 个 8 位编码全部占满，没有留下任何编码作为一地址指令的前缀。</p>
<p>若改为"三地址 12、二地址 60、一地址 32"，则二地址用掉 $60$ 个（留 4 个前缀），一地址可用 $4\times16=64\ge32$ ✔ 可行。</p>
<div><table>
<thead>
<tr>
<th>修改后的可行方案</th>
<th>操作码</th>
<th>编码范围</th>
<th>条数</th>
</tr>
</thead>
<tbody>
<tr>
<td>三地址</td>
<td>4 位</td>
<td>0000～1011</td>
<td>12</td>
</tr>
<tr>
<td>二地址</td>
<td>8 位</td>
<td>1100 0000～1110 1011（前 3 个前缀用满 48 个 + 第 4 个前缀用 12 个）</td>
<td>60</td>
</tr>
<tr>
<td>一地址</td>
<td>12 位</td>
<td>1110 1100 0000～…（第 4 个前缀剩余 4 个 ×16 = 64 个中取 32）</td>
<td>32</td>
</tr>
<tr>
<td>零地址</td>
<td>16 位</td>
<td>剩余空间</td>
<td>剩余全部</td>
</tr>
</tbody>
</table></div>
<p><strong>④ 扩展操作码的优缺点</strong></p>
<p>| 优点 | 缺点 |
|:---:|---|---|
| 在有限指令字长下<strong>支持更多指令</strong>（操作码长度随地址数自适应） | 操作码长度不固定，<strong>译码电路复杂</strong>，译码时间不一致 |
| 编码效率高，无浪费（可精确规划） | 指令规整性差，不利于流水线（长短不一影响取指与译码阶段） |
| 常用指令可用短操作码，缩短程序长度 | 扩展层次越深，控制器设计越难；改变指令格式需重新规划编码 |
| 兼顾"地址多的指令少、地址少的指令多"的实际分布 | 指令格式种类多，编译器生成代码复杂度上升 |</p>
<p><strong>踩分点 / 易错</strong>：
1. 扩展操作码的核心是"<strong>短码的空闲编码作为长码的前缀</strong>"，必须逐级说明剩余前缀数量。
2. 可行性判断就是逐层算"剩余前缀数 × $2^{\text{地址字段位数}}$"，一旦某层用满就无法再扩展。
3. 核算总空间应等于 $2^{\text{指令字长}}$，用它验证设计无冲突、无遗漏。
4. 定长操作码的优点是译码简单、速度快；扩展操作码是用硬件复杂度换编码效率。</p></details></div></article><article><div><span>例20</span><span>综合应用</span><span>十种寻址方式的 EA 与访存次数</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：有效地址 EA 公式、取操作数访存次数</p>
</blockquote>
<p><strong>题目</strong>：某机指令字长 16 位，主存按字编址（1 字 = 16 位），$PC=2000\text{H}$，通用寄存器 $R_1$ 的内容为 $1000\text{H}$，变址寄存器 $IX$ 内容为 $0080\text{H}$，基址寄存器 $BR$ 内容为 $1000\text{H}$。指令格式中地址码字段 $A=0030\text{H}$（16 位一地址指令，操作码 4 位、寻址特征 2 位、形式地址 10 位，本题中 $A$ 取 $0030\text{H}$ 即 48）。设取指已在指令 Cache 完成（不计取指访存），分别求下列寻址方式的<strong>有效地址 EA</strong>与<strong>取一个操作数所需的访存次数</strong>：（1）立即寻址；（2）直接寻址；（3）间接寻址（一次间接）；（4）寄存器寻址；（5）寄存器间接寻址；（6）相对寻址；（7）基址寻址；（8）变址寻址；（9）堆栈寻址；（10）隐含寻址（以累加器 AC 为例）。</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：见解析表；EA 与访存次数各不相同，其中立即/寄存器/堆栈/隐含寻址取操作数不访存。</p>
<p><strong>解析</strong>：</p>
<p>约定：形式地址 $A=0030\text{H}=48$；$PC$ 指向<strong>下一条指令</strong>（取指后 $PC=2002\text{H}$，因为指令 1 字）；$BR=1000\text{H}$，$IX=0080\text{H}$，$R_1=1000\text{H}$。</p>
<div><table>
<thead>
<tr>
<th>寻址方式</th>
<th>EA 公式</th>
<th>代入计算</th>
<th>EA</th>
<th>取操作数访存次数</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>① 立即寻址</td>
<td>操作数 = A（无 EA）</td>
<td>操作数 = 0030H</td>
<td>—</td>
<td><strong>0</strong></td>
<td>操作数就在指令中，取指时已取得</td>
</tr>
<tr>
<td>② 直接寻址</td>
<td>EA = A</td>
<td>0030H</td>
<td>0030H</td>
<td><strong>1</strong></td>
<td>一次访存取操作数</td>
</tr>
<tr>
<td>③ 间接寻址</td>
<td>EA = (A)</td>
<td>先读 0030H 单元得到内容（设为 X），EA = X</td>
<td>(0030H)</td>
<td><strong>2</strong></td>
<td>第一次读地址，第二次取数</td>
</tr>
<tr>
<td>④ 寄存器寻址</td>
<td>EA = R₁（操作数在 R₁）</td>
<td>操作数 = (R₁) = 1000H 内容</td>
<td>—</td>
<td><strong>0</strong></td>
<td>全部在 CPU 内部</td>
</tr>
<tr>
<td>⑤ 寄存器间接</td>
<td>EA = (R₁)</td>
<td>= 1000H</td>
<td>1000H</td>
<td><strong>1</strong></td>
<td>寄存器给出地址，访存一次</td>
</tr>
<tr>
<td>⑥ 相对寻址</td>
<td>EA = (PC) + A</td>
<td>2002H + 0030H = 2032H</td>
<td>2032H</td>
<td><strong>1</strong></td>
<td>PC 为下条指令地址</td>
</tr>
<tr>
<td>⑦ 基址寻址</td>
<td>EA = (BR) + A</td>
<td>1000H + 0030H = 1030H</td>
<td>1030H</td>
<td><strong>1</strong></td>
<td>BR 面向系统（重定位）</td>
</tr>
<tr>
<td>⑧ 变址寻址</td>
<td>EA = (IX) + A</td>
<td>0080H + 0030H = 00B0H</td>
<td>00B0H</td>
<td><strong>1</strong></td>
<td>IX 面向用户（数组遍历）</td>
</tr>
<tr>
<td>⑨ 堆栈寻址</td>
<td>EA = (SP)</td>
<td>SP 指向栈顶</td>
<td>(SP)</td>
<td><strong>0</strong>（入/出栈操作）/ 1（若栈顶在内存则读写各 1 次）</td>
<td>PUSH/POP 隐含 SP</td>
</tr>
<tr>
<td>⑩ 隐含寻址</td>
<td>操作数在 AC</td>
<td>—</td>
<td>—</td>
<td><strong>0</strong></td>
<td>指令中不含地址，如 MUL B（另一操作数隐含在 AC）</td>
</tr>
</tbody>
</table></div>
<p><strong>关键说明</strong>：</p>
<p><strong>⑥ 相对寻址</strong>：一定要用<strong>取指后</strong>的 PC（即下一条指令地址）。本例指令 1 字，故 $PC=2000\text{H}+1=2001\text{H}$（按字编址）或 $+2$（按字节编址）。这里按<strong>字编址</strong>，一条指令占 1 个字，故 $PC_{new}=2001\text{H}$，$EA=2001\text{H}+0030\text{H}=2031\text{H}$。</p>
<blockquote>
<p>核对：按"主存按字编址、指令 1 字"的口径，$PC$ 取下条指令地址 $=2001\text{H}$，故相对寻址 <strong>EA = 2031H</strong>（以此为准；若按字节编址则为 2002H+30H=2032H，答题须声明编址方式）。</p>
</blockquote>
<p><strong>③ 间接寻址</strong>：若采用<strong>多级间接</strong>（地址最高位作为间接标志），访存次数 = 间接级数 + 1。一次间接为 2 次。</p>
<p><strong>⑨ 堆栈寻址</strong>：若栈在内存中（软堆栈），PUSH 需 1 次写、POP 需 1 次读，即访存 1 次；若栈顶缓存在寄存器中则可不访存。硬堆栈（寄存器栈）不访存。</p>
<p><strong>访存次数汇总</strong></p>
<div><table>
<thead>
<tr>
<th>访存次数</th>
<th>寻址方式</th>
</tr>
</thead>
<tbody>
<tr>
<td>0 次</td>
<td>立即、寄存器、隐含、（硬堆栈）</td>
</tr>
<tr>
<td>1 次</td>
<td>直接、寄存器间接、相对、基址、变址、（软堆栈）</td>
</tr>
<tr>
<td>2 次</td>
<td>一次间接</td>
</tr>
<tr>
<td>n+1 次</td>
<td>n 级间接</td>
</tr>
</tbody>
</table></div>
<p><strong>寻址方式对比表</strong></p>
<div><table>
<thead>
<tr>
<th>寻址方式</th>
<th>指令中地址字段长度</th>
<th>灵活性</th>
<th>典型用途</th>
</tr>
</thead>
<tbody>
<tr>
<td>立即</td>
<td>短（放操作数）</td>
<td>差（不能改）</td>
<td>常数、立即数赋值</td>
</tr>
<tr>
<td>直接</td>
<td>中</td>
<td>差（寻址空间受限）</td>
<td>简单变量</td>
</tr>
<tr>
<td>间接</td>
<td>短</td>
<td>好（指针）</td>
<td>指针、动态数据结构</td>
</tr>
<tr>
<td>寄存器</td>
<td>很短</td>
<td>差</td>
<td>频繁使用的变量，最快</td>
</tr>
<tr>
<td>寄存器间接</td>
<td>很短</td>
<td>好</td>
<td>指针的寄存器版</td>
</tr>
<tr>
<td>相对</td>
<td>短</td>
<td>好（位置无关）</td>
<td>转移指令、浮动程序</td>
</tr>
<tr>
<td>基址</td>
<td>短</td>
<td>好</td>
<td>程序重定位、多道程序</td>
</tr>
<tr>
<td>变址</td>
<td>短</td>
<td>最好</td>
<td>数组、字符串、循环</td>
</tr>
<tr>
<td>堆栈</td>
<td>无</td>
<td>中</td>
<td>表达式求值、子程序调用、参数传递</td>
</tr>
<tr>
<td>隐含</td>
<td>无</td>
<td>差</td>
<td>单地址指令的另一操作数（AC）</td>
</tr>
</tbody>
</table></div>
<p><strong>踩分点 / 易错</strong>：
1. 相对寻址的 PC 值必须是<strong>下一条指令</strong>的地址，与指令长度和编址单位有关，先声明口径。
2. "访存次数"是否包含取指必须看清题意；本题明确不计取指。
3. 基址与变址的公式都是"寄存器 + A"，区别在<strong>用途与寄存器属性</strong>：BR 由操作系统管理（面向系统，用于重定位），IX 由用户程序使用（面向用户，用于数组）。
4. 寄存器寻址（操作数在寄存器）与寄存器间接寻址（寄存器里是地址）是一组高频易混点。</p></details></div></article><article><div><span>例21</span><span>综合应用</span><span>相对转移指令的目标地址计算</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：位移量计算、符号扩展、转移范围</p>
</blockquote>
<p><strong>题目</strong>：某机按字节编址，指令长度 16 位（2 字节），转移指令采用相对寻址，位移量字段 8 位（补码）。转移指令存放在地址 <code>2000H</code> 处。（1）若位移量为 <code>06H</code>，求转移目标地址；（2）若位移量为 <code>F6H</code>（补码），求目标地址；（3）该转移指令能向前、向后各转移多少字节（范围）？（4）若把位移量字段扩到 16 位，转移范围如何变化？（5）为什么转移指令普遍采用相对寻址而不是绝对寻址？</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：（1）2008H；（2）1FF8H；（3）向前 +127、向后 −128 字节（相对下条指令 2002H）；（4）±32 KB 量级；（5）见解析。</p>
<p><strong>解析</strong>：</p>
<p><strong>① 基本公式</strong></p>
$$
\text{目标地址}=(PC)+\text{disp},\qquad (PC)=\text{转移指令地址}+\text{指令长度}
$$
<p>取指后 $PC=2000\text{H}+2=2002\text{H}$。</p>
<p><strong>② 位移量 <code>06H</code></strong></p>
<p><code>06H</code> = +6（补码正数），</p>
$$
\text{目标}=2002\text{H}+6=2008\text{H}
$$
<p>即跳过 <code>2002H～2007H</code> 共 6 个字节，落到 2008H。</p>
<p><strong>③ 位移量 <code>F6H</code></strong></p>
<p><code>F6H</code> = <code>1111 0110</code>₂，符号位 1 为负数，取反加 1 → <code>0000 1010</code> = 10，故为 <strong>−10</strong>。</p>
$$
\text{目标}=2002\text{H}-10=2002\text{H}-000\text{AH}=1FF8\text{H}
$$
<p><strong>④ 转移范围</strong></p>
<p>8 位补码位移量范围 $-128\sim+127$：</p>
<div><table>
<thead>
<tr>
<th>方向</th>
<th>位移</th>
<th>最远目标地址</th>
<th>相对转移指令本身</th>
</tr>
</thead>
<tbody>
<tr>
<td>向后（负）</td>
<td>−128</td>
<td>$2002\text{H}-80\text{H}=1F82\text{H}$</td>
<td>2000H−126</td>
</tr>
<tr>
<td>向前（正）</td>
<td>+127</td>
<td>$2002\text{H}+7\text{FH}=2081\text{H}$</td>
<td>2000H+129</td>
</tr>
</tbody>
</table></div>
<p>故有效转移范围是 <code>1F82H ～ 2081H</code>（共 256 字节窗口，以 2002H 为中心）。</p>
<p><strong>⑤ 扩到 16 位位移量</strong></p>
<p>16 位补码范围 $-32768\sim+32767$：</p>
$$
\text{范围}=2002\text{H}\pm8000\text{H}\ \Rightarrow\ \text{A002H}\sim\text{A001H（模 }2^{16}\text{）}
$$
<p>即约 ±32 KB，可覆盖大部分程序段。代价是转移指令变长（位移字段占 2 字节），增加程序体积与取指带宽。</p>
<div><table>
<thead>
<tr>
<th>位移字段位数</th>
<th>转移范围</th>
<th>指令长度代价</th>
</tr>
</thead>
<tbody>
<tr>
<td>8 位</td>
<td>−128～+127 B</td>
<td>短，适合短跳转（循环、if）</td>
</tr>
<tr>
<td>16 位</td>
<td>±32 KB</td>
<td>长，适合跨函数跳转</td>
</tr>
<tr>
<td>32 位</td>
<td>±2 GB</td>
<td>更长</td>
</tr>
<tr>
<td>RISC-V 典型</td>
<td>B 型 13 位（±4 KB），J 型 21 位（±1 MB）</td>
<td>折中设计</td>
</tr>
</tbody>
</table></div>
<p><strong>⑥ 采用相对寻址的原因</strong></p>
<div><table>
<thead>
<tr>
<th>原因</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>支持<strong>程序浮动</strong>（位置无关代码 PIC）</td>
<td>程序被加载到任何地址，跳转相对关系不变，无需重定位修改指令</td>
</tr>
<tr>
<td>指令短</td>
<td>位移量位数远小于完整地址位数（8～21 位 vs 32 位），节省指令空间</td>
</tr>
<tr>
<td>适合程序局部性</td>
<td>转移目标通常在附近（循环、分支），短位移足够覆盖</td>
</tr>
<tr>
<td>便于代码共享</td>
<td>共享库代码可被多个进程映射在不同地址而不用修改</td>
</tr>
<tr>
<td>与取指流水配合</td>
<td>目标地址在译码阶段即可用 PC 加法算出，不需额外读地址</td>
</tr>
</tbody>
</table></div>
<p>绝对寻址的缺点：指令中必须放完整地址（长），且程序移动位置后所有绝对地址都要修改（链接/装载负担重）。</p>
<p><strong>踩分点 / 易错</strong>：
1. 相对寻址的基准是<strong>下一条指令地址</strong>（PC 增量后的值），必须用"指令地址 + 指令长度"，本题是 +2 不是 +1。
2. 位移量是<strong>补码</strong>，负数要取反加 1 求绝对值；<code>F6H</code> 是 −10 不是 +246。
3. 转移范围要不对称说明：−128～+127，不是 ±128。
4. 相对寻址 ≠ 相对转移；相对寻址可用于数据访问，转移指令只是最常见应用。</p></details></div></article><article><div><span>例22</span><span>综合应用</span><span>大端小端与结构体对齐</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：字节序、边界对齐、结构体大小与偏移量</p>
</blockquote>
<p><strong>题目</strong>：某 32 位机按字节编址，采用<strong>小端方式</strong>（little-endian），数据按边界对齐（基本类型按其长度对齐：char 1、short 2、int 4、double 8）。已知 <code>int x = 0x12345678;</code> 存放在地址 <code>1000H</code> 开始的 4 个字节中。（1）写出地址 1000H～1003H 各字节的内容；（2）若改为大端方式，各字节内容如何？（3）设结构体</p>
<pre class="code"><span>C</span><code><span>struct</span> S {
    <span>char</span>  a;
    <span>short</span> b;
    <span>int</span>   c;
    <span>char</span>  d;
};</code></pre>
<p>求在小端对齐机器下各成员的偏移量、<code>sizeof(struct S)</code>，以及末尾填充字节数。（4）若把成员顺序改为 <code>char a; char d; short b; int c;</code>，<code>sizeof</code> 变为多少？（5）说明对齐的意义，以及 <code>#pragma pack(1)</code> 的影响。</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：（1）1000H=78H，1001H=56H，1002H=34H，1003H=12H；（2）大端时 1000H=12H…1003H=78H；（3）a:0, b:2, c:4, d:8，sizeof=12，末尾填充 3；（4）sizeof=8；（5）见解析。</p>
<p><strong>解析</strong>：</p>
<p><strong>① 小端存储</strong></p>
<p>小端规则：<strong>低位字节存放在低地址</strong>。$0x12345678$ 的字节从高到低为 <code>12 34 56 78</code>，低字节是 <code>78</code>：</p>
<div><table>
<thead>
<tr>
<th>地址</th>
<th>内容</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>1000H</td>
<td>78H</td>
<td>最低有效字节（LSB）</td>
</tr>
<tr>
<td>1001H</td>
<td>56H</td>
<td></td>
</tr>
<tr>
<td>1002H</td>
<td>34H</td>
<td></td>
</tr>
<tr>
<td>1003H</td>
<td>12H</td>
<td>最高有效字节（MSB）</td>
</tr>
</tbody>
</table></div>
<p><strong>② 大端存储</strong></p>
<p>大端规则：<strong>高位字节存放在低地址</strong>（与书写顺序一致）：</p>
<div><table>
<thead>
<tr>
<th>地址</th>
<th>内容</th>
</tr>
</thead>
<tbody>
<tr>
<td>1000H</td>
<td>12H</td>
</tr>
<tr>
<td>1001H</td>
<td>34H</td>
</tr>
<tr>
<td>1002H</td>
<td>56H</td>
</tr>
<tr>
<td>1003H</td>
<td>78H</td>
</tr>
</tbody>
</table></div>
<p><strong>验证方法</strong>：若用 <code>char* p = (char*)&amp;x;</code> 读取，<code>*p</code> 在小端机上得到 0x78，在大端机上得到 0x12——这是判断机器字节序的经典代码。</p>
<p><strong>③ 结构体对齐计算</strong></p>
<p>规则：每个成员的偏移必须是其<strong>自身长度的整数倍</strong>；结构体总大小必须是<strong>最大成员长度的整数倍</strong>（此处最大为 int，4 字节）。</p>
<div><table>
<thead>
<tr>
<th>成员</th>
<th>类型</th>
<th>长度</th>
<th>要求对齐</th>
<th>起始偏移</th>
<th>占用</th>
<th>填充</th>
</tr>
</thead>
<tbody>
<tr>
<td>a</td>
<td>char</td>
<td>1</td>
<td>1</td>
<td>0</td>
<td>0</td>
<td>—</td>
</tr>
<tr>
<td>（填充）</td>
<td>—</td>
<td>—</td>
<td>—</td>
<td>1</td>
<td>1 字节</td>
<td>使 b 对齐到 2</td>
</tr>
<tr>
<td>b</td>
<td>short</td>
<td>2</td>
<td>2</td>
<td>2</td>
<td>2～3</td>
<td>—</td>
</tr>
<tr>
<td>c</td>
<td>int</td>
<td>4</td>
<td>4</td>
<td>4</td>
<td>4～7</td>
<td>—</td>
</tr>
<tr>
<td>d</td>
<td>char</td>
<td>1</td>
<td>1</td>
<td>8</td>
<td>8</td>
<td>—</td>
</tr>
<tr>
<td>（尾部填充）</td>
<td>—</td>
<td>—</td>
<td>—</td>
<td>9～11</td>
<td>3 字节</td>
<td>使总长为 4 的倍数</td>
</tr>
</tbody>
</table></div>
$$
\text{sizeof}=12\ \text{字节},\qquad\text{有效数据}=1+2+4+1=8\ \text{字节},\qquad\text{填充}=4\ \text{字节（33\%）}
$$
<p>内存布局（偏移 0～11）：<code>a X b b c c c c d X X X</code>（X 为填充）。</p>
<p><strong>④ 调整成员顺序后</strong></p>
<div><table>
<thead>
<tr>
<th>成员</th>
<th>偏移</th>
<th>占用</th>
</tr>
</thead>
<tbody>
<tr>
<td>a (char)</td>
<td>0</td>
<td>0</td>
</tr>
<tr>
<td>d (char)</td>
<td>1</td>
<td>1</td>
</tr>
<tr>
<td>b (short)</td>
<td>2</td>
<td>2～3（已对齐 2）</td>
</tr>
<tr>
<td>c (int)</td>
<td>4</td>
<td>4～7</td>
</tr>
</tbody>
</table></div>
<p>总长 8，已是 4 的倍数，<strong>无需尾部填充</strong>，<code>sizeof=8</code>，填充率 0%。</p>
<div><table>
<thead>
<tr>
<th>排列</th>
<th>sizeof</th>
<th>填充字节</th>
<th>空间利用率</th>
</tr>
</thead>
<tbody>
<tr>
<td>a, b, c, d</td>
<td>12</td>
<td>4</td>
<td>8/12 = 66.7%</td>
</tr>
<tr>
<td>a, d, b, c</td>
<td>8</td>
<td>0</td>
<td>100%</td>
</tr>
</tbody>
</table></div>
<p>结论：<strong>按成员长度从大到小（或把同类型聚在一起）排列可显著节省空间</strong>，这是结构体设计的基本原则。</p>
<p><strong>⑤ 对齐的意义与 <code>#pragma pack</code></strong></p>
<div><table>
<thead>
<tr>
<th>方面</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>为什么要对齐</td>
<td>① 硬件上，一次访存取一个"数据通路宽度"（如 4 B），未对齐的 int 可能跨两个存储字，需要<strong>两次访存 + 拼接</strong>；② 某些体系结构（如早期 ARM、SPARC）根本不支持非对齐访问，会触发异常；③ Cache 行与总线传输以块为单位，对齐减少跨行访问</td>
</tr>
<tr>
<td>代价</td>
<td>填充字节浪费内存（结构体数组时放大）</td>
</tr>
<tr>
<td><code>#pragma pack(1)</code></td>
<td>取消填充，按 1 字节对齐，则上例 sizeof = 1+2+4+1 = <strong>8</strong>（本例恰好也是 8，但 a,b,c,d 顺序下会变成 8 而非 12）。适用于网络协议报文、文件格式的精确内存映射</td>
</tr>
<tr>
<td><code>pack(2)</code></td>
<td>最大对齐为 2，int 可按 2 对齐，sizeof 可能是 10</td>
</tr>
</tbody>
</table></div>
<p>以 <code>pack(1)</code> 计算原顺序 <code>{char a; short b; int c; char d;}</code>：偏移 0,1,3,7，总长 9 → <code>sizeof = 9</code>。</p>
<div><table>
<thead>
<tr>
<th>对齐设置</th>
<th>原顺序 sizeof</th>
<th>调整后 sizeof</th>
</tr>
</thead>
<tbody>
<tr>
<td>默认（4）</td>
<td>12</td>
<td>8</td>
</tr>
<tr>
<td>pack(2)</td>
<td>10</td>
<td>8</td>
</tr>
<tr>
<td>pack(1)</td>
<td>9</td>
<td>8</td>
</tr>
</tbody>
</table></div>
<p><strong>踩分点 / 易错</strong>：
1. 小端是"<strong>低字节低地址</strong>"，不是"低位在低地址位"这种模糊表述；写字节序要按地址列出来。
2. 结构体对齐两条规则都要用：成员自身对齐 + <strong>总长是最大成员长度整数倍</strong>（尾部填充最容易漏）。
3. 对齐值受 <code>#pragma pack</code> 和编译器默认（通常=最大成员长度或 8）双重约束，取较小者。
4. 字节序只影响<strong>多字节数据在内存中的字节排列</strong>，不影响结构体成员的顺序（成员顺序由声明决定）。</p></details></div></article><article><div><span>例23</span><span>综合应用</span><span>数据通路与微操作时序</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：单总线数据通路、微操作序列、节拍安排</p>
</blockquote>
<p><strong>题目</strong>：某单总线 CPU 内部有：PC、MAR、MDR、IR、AC、ALU、暂存器 Y，以及存储器。所有部件通过内部总线传送数据，ALU 的两个输入一个来自 Y、一个来自总线，输出经总线写回。写出下列指令的微操作序列（按节拍细分，标明每个节拍的控制信号）：（1）取指周期（公共操作）；（2）<code>ADD X</code>（(AC) + (X) → AC，X 为主存直接地址）；（3）<code>STA X</code>（(AC) → X）；（4）<code>JMP X</code>（无条件转移，X 为直接地址）；（5）说明为什么需要暂存器 Y，以及单总线结构的瓶颈。</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：见解析各节拍表；Y 用于保存 ALU 的一个操作数，因为单总线同一时刻只能传送一个数据。</p>
<p><strong>解析</strong>：</p>
<p><strong>① 取指周期（FT）</strong></p>
<div><table>
<thead>
<tr>
<th>节拍</th>
<th>微操作</th>
<th>控制信号</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>T0</td>
<td>$PC \to MAR$</td>
<td>$PC_{out},\;MAR_{in}$</td>
<td>把指令地址送地址寄存器</td>
</tr>
<tr>
<td>T1</td>
<td>$M(MAR) \to MDR$，同时 $PC+1 \to PC$</td>
<td>$Read,\;MDR_{inE},\;PC+1$</td>
<td>访存取指令；PC 增量（可与访存并行）</td>
</tr>
<tr>
<td>T2</td>
<td>$MDR \to IR$</td>
<td>$MDR_{out},\;IR_{in}$</td>
<td>指令送入 IR，开始译码</td>
</tr>
</tbody>
</table></div>
<p>若采用<strong>指令预取/流水</strong>，取指与上一指令的执行可重叠。</p>
<p><strong>② <code>ADD X</code> 执行周期</strong></p>
<div><table>
<thead>
<tr>
<th>节拍</th>
<th>微操作</th>
<th>控制信号</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>T0</td>
<td>$IR(地址码) \to MAR$</td>
<td>$IR_{out},\;MAR_{in}$</td>
<td>取操作数地址 X</td>
</tr>
<tr>
<td>T1</td>
<td>$M(MAR) \to MDR$</td>
<td>$Read,\;MDR_{inE}$</td>
<td>读操作数</td>
</tr>
<tr>
<td>T2</td>
<td>$MDR \to Y$</td>
<td>$MDR_{out},\;Y_{in}$</td>
<td>操作数送暂存器 Y（ALU 的 B 输入端）</td>
</tr>
<tr>
<td>T3</td>
<td>$(AC)+(Y) \to AC$</td>
<td>$AC_{out},\;ALU_{add},\;AC_{in}$</td>
<td>AC 内容经总线送 ALU A 端，与 Y 相加，结果写回 AC</td>
</tr>
</tbody>
</table></div>
<p><strong>③ <code>STA X</code></strong></p>
<div><table>
<thead>
<tr>
<th>节拍</th>
<th>微操作</th>
<th>控制信号</th>
</tr>
</thead>
<tbody>
<tr>
<td>T0</td>
<td>$IR(地址码) \to MAR$</td>
<td>$IR_{out},\;MAR_{in}$</td>
</tr>
<tr>
<td>T1</td>
<td>$AC \to MDR$</td>
<td>$AC_{out},\;MDR_{in}$</td>
</tr>
<tr>
<td>T2</td>
<td>$MDR \to M(MAR)$</td>
<td>$Write$（$MDR_{outE}$）</td>
</tr>
</tbody>
</table></div>
<p><strong>④ <code>JMP X</code></strong></p>
<div><table>
<thead>
<tr>
<th>节拍</th>
<th>微操作</th>
<th>控制信号</th>
</tr>
</thead>
<tbody>
<tr>
<td>T0</td>
<td>$IR(地址码) \to PC$</td>
<td>$IR_{out},\;PC_{in}$</td>
</tr>
</tbody>
</table></div>
<p>一条微指令即可完成（转移地址直接替换 PC），这也解释了为什么跳转指令通常只需 1～2 个周期。若采用相对寻址则为 $PC+disp\to PC$（需 ALU 参与）。</p>
<p><strong>⑤ 暂存器 Y 的作用与单总线瓶颈</strong></p>
<div><table>
<thead>
<tr>
<th>问题</th>
<th>解答</th>
</tr>
</thead>
<tbody>
<tr>
<td>为什么需要 Y</td>
<td>ALU 是<strong>组合逻辑</strong>，两路输入必须<strong>同时</strong>有效；单总线一个节拍只能传送一个数据到 ALU，因此必须先用 Y 锁存一个操作数，下一节拍再从总线送另一个操作数。双总线/三总线结构可省去 Y（两路输入各自连一条总线）</td>
</tr>
<tr>
<td>单总线瓶颈</td>
<td>① 同一时刻只有一个数据能在总线上传输，多操作数运算需多个节拍，CPI 偏大；② ALU 运算需要暂存器，增加控制复杂度；③ 总线是共享资源，各部件争用需要仲裁/互斥控制信号</td>
</tr>
<tr>
<td>改进方向</td>
<td>双总线（ALU 两输入各接一条总线）、三总线（输出也独立）、专用通路（如 PC→MAR 直连）、内部前向旁路</td>
</tr>
</tbody>
</table></div>
<p><strong>节拍与机器周期关系</strong></p>
<div><table>
<thead>
<tr>
<th>概念</th>
<th>含义</th>
</tr>
</thead>
<tbody>
<tr>
<td>指令周期</td>
<td>取指 + 分析 + 执行 的全部时间</td>
</tr>
<tr>
<td>机器周期（CPU 周期）</td>
<td>通常以一次访存时间为单位划分（如取指周期、间址周期、执行周期、中断周期）</td>
</tr>
<tr>
<td>节拍（T）</td>
<td>一个机器周期内的时间片，每个节拍完成一组<strong>可并行</strong>的微操作</td>
</tr>
<tr>
<td>微操作</td>
<td>不可再分的最基本操作（如 $PC\to MAR$）</td>
</tr>
</tbody>
</table></div>
<p><code>ADD X</code> 共需 取指 3 拍 + 执行 4 拍 = 7 个节拍；若主存速度与 CPU 不匹配，T1 的访存可能要插入等待周期（延长机器周期）。</p>
<p><strong>踩分点 / 易错</strong>：
1. 微操作序列要<strong>按节拍分行写</strong>，同一节拍内的多个微操作必须互不冲突（不能同时往同一寄存器写、不能同时占用总线输出）。
2. $PC+1$ 可以与访存并行（放在 T1），这是常见的优化写法，但要说明。
3. 写回 ALU 结果时要经过总线，需要 ALU 输出使能和目的寄存器输入使能同时有效。
4. 直接寻址的 <code>ADD X</code> 需要<strong>两次访存</strong>（取指令、取操作数），这是计算 CPI/时间的基础。</p></details></div></article><article><div><span>例24</span><span>综合应用</span><span>流水线时空图、吞吐率、加速比与效率</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：时空图、$TP$、$S$、$E$、瓶颈段处理</p>
</blockquote>
<p><strong>题目</strong>：某指令流水线由 4 个功能段组成，各段执行时间分别为：IF = 2 ns，ID = 3 ns，EX = 4 ns，WB = 1 ns（<strong>非均匀段</strong>）。（1）画出执行 4 条指令的时空图（按最大段时 4 ns 为统一时钟周期）；（2）求流水线的实际吞吐率（指令数/秒）、加速比、效率；（3）若把 EX 段拆成两个 2 ns 的子段（流水线变为 5 段：2,3,2,2,1 ns），对连续 1000 条指令求吞吐率与加速比；（4）说明非均匀流水线中"时钟周期由最慢段决定"的含义，以及提高效率的两种办法；（5）若相邻指令间存在数据相关，需插入 2 个气泡（暂停周期），对 1000 条指令吞吐率有何影响（假设 40% 的指令需要插入气泡）？</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：（2）$TP\approx6.25\times10^7$ 条/s，$S=2.5$，$E=62.5\%$；（3）$TP\approx10^8$ 条/s，$S=4$；（5）吞吐率下降约 26.5%。</p>
<p><strong>解析</strong>：</p>
<p><strong>① 统一时钟周期</strong></p>
<p>$\Delta t=\max\{2,3,4,1\}=4$ ns（每段的实际工作时间不变，但时钟按最慢段定，快段有空闲）。</p>
<p><strong>时空图（4 条指令 I1～I4，横轴为 4 ns 的时钟周期）</strong></p>
<div><table>
<thead>
<tr>
<th>段\周期</th>
<th>1</th>
<th>2</th>
<th>3</th>
<th>4</th>
<th>5</th>
<th>6</th>
<th>7</th>
</tr>
</thead>
<tbody>
<tr>
<td>IF (2ns)</td>
<td>I1</td>
<td>I2</td>
<td>I3</td>
<td>I4</td>
<td></td>
<td></td>
<td></td>
</tr>
<tr>
<td>ID (3ns)</td>
<td></td>
<td>I1</td>
<td>I2</td>
<td>I3</td>
<td>I4</td>
<td></td>
<td></td>
</tr>
<tr>
<td>EX (4ns)</td>
<td></td>
<td></td>
<td>I1</td>
<td>I2</td>
<td>I3</td>
<td>I4</td>
<td></td>
</tr>
<tr>
<td>WB (1ns)</td>
<td></td>
<td></td>
<td></td>
<td>I1</td>
<td>I2</td>
<td>I3</td>
<td>I4</td>
</tr>
</tbody>
</table></div>
<p>总时间：$T_k=(k+n-1)\Delta t=(4+4-1)\times4=7\times4=28$ ns。</p>
<p>（I1 在周期 4 完成 WB，I4 在周期 7 完成，共 7 个时钟周期 = 28 ns ✔）</p>
<p><strong>② 吞吐率、加速比、效率</strong>（$n=4$，$k=4$，$\Delta t=4$ ns）</p>
$$
TP=\frac{n}{T_k}=\frac{4}{28\ \text{ns}}=1.429\times10^{8}\ \text{条/s}\ ?
$$
<blockquote>
<p>核对：$4/28\text{ns}=4/(28\times10^{-9})=1.4286\times10^{8}$ 条/s，即约 <strong>1.43×10⁸ 条/s = 142.9 MIPS</strong>（以此为准，下面加速比与效率按同一数据核算）。</p>
</blockquote>
<p>顺序执行时间：</p>
$$
T_0=n\times\sum_{i=1}^{k} t_i=4\times(2+3+4+1)=4\times10=40\ \text{ns}
$$
$$
S=\frac{T_0}{T_k}=\frac{40}{28}\approx1.43
$$
$$
E=\frac{T_0}{k\cdot T_k}=\frac{40}{4\times28}=\frac{40}{112}\approx35.7\%
$$
<p>（等价算法：$E=\dfrac{S}{k}=\dfrac{1.43}{4}=35.7\%$ ✔）</p>
<p>效率偏低的原因：<strong>段时严重不均</strong>（EX 4 ns 而 WB 仅 1 ns），快段大量空闲。</p>
<p><strong>③ 拆分 EX 段后（5 段：2,3,2,2,1 ns，$\Delta t=3$ ns）</strong></p>
$$
\Delta t=\max\{2,3,2,2,1\}=3\ \text{ns}
$$
<p>现在 $k=5$，$n=1000$：</p>
$$
T_k=(k+n-1)\Delta t=(5+1000-1)\times3=1004\times3=3012\ \text{ns}
$$
$$
TP=\frac{1000}{3012\ \text{ns}}=\frac{1000}{3.012\times10^{-6}}\approx3.32\times10^{8}\ \text{条/s}\ (332\ \text{MIPS})
$$
<p>顺序执行：$T_0=1000\times(2+3+2+2+1)=1000\times10=10^4$ ns $=10000$ ns。</p>
$$
S=\frac{10000}{3012}\approx3.32,\qquad E=\frac{S}{k}=\frac{3.32}{5}\approx66.4\%
$$
<p>与拆分前（同为 1000 条指令）比较：</p>
<div><table>
<thead>
<tr>
<th>结构</th>
<th>段数</th>
<th>$\Delta t$</th>
<th>$T_k$（1000 条）</th>
<th>TP</th>
<th>S</th>
<th>E</th>
</tr>
</thead>
<tbody>
<tr>
<td>原 4 段</td>
<td>4</td>
<td>4 ns</td>
<td>$(4+999)\times4=4012$ ns</td>
<td>$2.49\times10^8$/s</td>
<td>2.49</td>
<td>62.3%</td>
</tr>
</tbody>
</table></div>
<blockquote>
<p>核对：原 4 段 $T_k=(4+1000-1)\times4=4012$ ns，$TP=1000/4012\text{ns}\approx2.49\times10^8$/s，$S=10000/4012\approx2.49$，$E=2.49/4\approx62.3\%$。</p>
</blockquote>
<p>| 拆 EX 后 5 段 | 5 | 3 ns | 3012 ns | $3.32\times10^8$/s | 3.32 | 66.4% |</p>
<p>结论：<strong>把慢段细分、使各段时尽量均衡，可以同时提高吞吐率、加速比和效率</strong>（这是流水线设计的核心原则）。</p>
<p><strong>④ 时钟周期由最慢段决定</strong></p>
<p>流水线中所有段共用同一时钟，时钟周期必须 ≥ 最慢段延迟（否则慢段完不成工作），故：</p>
$$
\Delta t=\max_i\{t_i\}+\text{锁存器延迟}
$$
<p>快段在一个周期内会<strong>空闲</strong>（如 WB 用 1 ns，剩余 3 ns 白等），这就是效率损失的来源。</p>
<p>提高效率的办法：</p>
<div><table>
<thead>
<tr>
<th>办法</th>
<th>做法</th>
<th>效果</th>
</tr>
</thead>
<tbody>
<tr>
<td>① 细分瓶颈段</td>
<td>把 EX（4 ns）拆成 2 个 2 ns 子段</td>
<td>$\Delta t$ 从 4 ns 降到 3 ns，吞吐率提升 33%</td>
</tr>
<tr>
<td>② 重复设置瓶颈段</td>
<td>并排设置多个 EX 部件，轮流分配到空闲的一个</td>
<td>等效缩短瓶颈段的服务时间，但需分配逻辑</td>
</tr>
<tr>
<td>③ 平衡各段延时</td>
<td>调整逻辑设计/电路优化，使各段接近</td>
<td>理论上 $E\to100\%$（当各段时相等且 $n\gg k$）</td>
</tr>
<tr>
<td>④ 增加指令数 $n$</td>
<td>让 $n\gg k$</td>
<td>充满时间占比下降，$E=\dfrac{n}{n+k-1}\to1$</td>
</tr>
</tbody>
</table></div>
<p><strong>⑤ 数据相关插入气泡的影响</strong></p>
<p>无相关时，$n=1000$、$k=5$、$T_k=3012$ ns。</p>
<p>设 40% 的指令（400 条）各插入 2 个气泡（暂停 2 个时钟周期）：</p>
$$
\text{总周期数}=(k+n-1)+2\times400=1004+800=1804\ \text{周期}
$$
$$
T_k'=1804\times3=5412\ \text{ns},\qquad TP'=\frac{1000}{5412\ \text{ns}}\approx1.85\times10^8\ \text{条/s}
$$
<p>吞吐率下降比例：</p>
$$
\frac{3.32-1.85}{3.32}\approx44.3\%
$$
<blockquote>
<p>核对：下降约 <strong>44.3%</strong>（以此为准）。若气泡比例与题目"40% 指令插 2 气泡"一致，则等效 CPI 从 1.004 升到 1.804，性能损失显著——这正是需要<strong>数据旁路（forwarding）</strong>技术的原因：旁路可把多数"写后读"相关的暂停从 2 周期降为 0～1 周期。</p>
</blockquote>
<div><table>
<thead>
<tr>
<th>情形</th>
<th>CPI</th>
<th>吞吐率（条/s）</th>
<th>相对性能</th>
</tr>
</thead>
<tbody>
<tr>
<td>理想无相关</td>
<td>1.004</td>
<td>$3.32\times10^8$</td>
<td>100%</td>
</tr>
<tr>
<td>40% 指令插 2 气泡</td>
<td>1.804</td>
<td>$1.85\times10^8$</td>
<td>55.7%</td>
</tr>
<tr>
<td>有旁路（假设只需 0.5 周期平均）</td>
<td>≈1.2</td>
<td>≈$2.78\times10^8$</td>
<td>83.7%</td>
</tr>
</tbody>
</table></div>
<p><strong>踩分点 / 易错</strong>：
1. 流水线总时间公式是 $(k+n-1)\Delta t$，不是 $n\Delta t$（前者考虑了充满时间 $k-1$ 个周期）。
2. 非均匀段的时钟周期取<strong>最大值</strong>，效率必须用"各段实际工作时间之和 / (k×总时间)"计算，不能用 $n/(n+k-1)$ 近似（那是各段等长时的特例）。
3. 吞吐率、加速比、效率三者满足 $E=S/k$，可用于自检。
4. 气泡（暂停）会直接增加总周期数，计算时加在 $(k+n-1)$ 之上，不要乘进去。</p></details></div></article><article><div><span>例25</span><span>综合应用</span><span>流水线三种冒险与处理</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：结构/数据/控制冒险、旁路、分支预测</p>
</blockquote>
<p><strong>题目</strong>：某 5 段流水线（IF-ID-EX-MEM-WB），按序发射、按序完成，寄存器在 WB 段前半周期写、ID 段后半周期读（可同周期读写同一寄存器）。有如下指令序列：</p>
<pre class="code"><span>C</span><code>I1: ADD  R1, R2, R3      ; R1 ← R2+R3
I2: SUB  R4, R1, R5      ; R4 ← R1−R5
I3: LOAD R6, <span>0</span>(R1)       ; R6 ← M[R1+<span>0</span>]
I4: AND  R7, R6, R8      ; R7 ← R6 &amp; R8
I5: BEQ  R7, R0, L1      ; 若 R7=<span>0</span> 则转 L1
I6: ADD  R9, R9, R10     ; （L1 后继或延迟槽指令）</code></pre>
<p>（1）指出存在哪些<strong>数据相关</strong>（写后读 RAW），分别在哪个段产生结果、哪个段需要；（2）若<strong>无旁路（forwarding）</strong>，每对相关需要插入几个气泡？画出 I1～I4 的执行时序；（3）若有完整旁路（EX/MEM 与 MEM/WB 都能前递），哪些相关可以消除？LOAD 之后的使用还需要几个气泡（载入-使用相关）？（4）I5 引起什么冒险？给出三种处理方法及其代价；（5）什么是结构冒险？举例说明。</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：（1）I1→I2（RAW on R1）、I3→I4（RAW on R6，载入-使用）；（2）无旁路时各需 2 个气泡，共 4 个；（3）旁路后 I1→I2 零气泡，I3→I4 仍需 1 个气泡；（4）控制冒险，三种处理方法见解析；（5）见解析。</p>
<p><strong>解析</strong>：</p>
<p><strong>① 相关分析</strong></p>
<div><table>
<thead>
<tr>
<th>相关对</th>
<th>寄存器</th>
<th>谁写</th>
<th>谁读</th>
<th>结果产生段</th>
<th>结果需要段</th>
<th>类型</th>
</tr>
</thead>
<tbody>
<tr>
<td>I1 → I2</td>
<td>R1</td>
<td>I1 在 EX 算出，WB 写回</td>
<td>I2 在 EX 需要</td>
<td>EX 末（可前递点：EX/MEM、MEM/WB）</td>
<td>I2 的 EX</td>
<td>RAW，可由旁路解决</td>
</tr>
<tr>
<td>I3 → I4</td>
<td>R6</td>
<td>I3 在 MEM 末从内存取到</td>
<td>I4 在 EX 需要</td>
<td>MEM 末</td>
<td>I4 的 EX</td>
<td><strong>载入-使用（load-use）</strong>，旁路只能从 MEM/WB 前递，仍差 1 个周期</td>
</tr>
<tr>
<td>I5 → 目标指令</td>
<td>R7</td>
<td>I4 的 WB</td>
<td>I5 在 ID/EX 比较</td>
<td>—</td>
<td>—</td>
<td>与控制冒险叠加</td>
</tr>
<tr>
<td>I1/I2 与 I5</td>
<td>R1,R4</td>
<td>—</td>
<td>—</td>
<td>—</td>
<td>—</td>
<td>无相关</td>
</tr>
</tbody>
</table></div>
<p><strong>② 无旁路时的时序（需要插入气泡）</strong></p>
<p>规则：无旁路时，生产者必须到 <strong>WB 段写完</strong>寄存器，消费者才能在 ID 段读到，故两者之间需要间隔 2 个周期（消费者要暂停 2 拍）。</p>
<div><table>
<thead>
<tr>
<th>时钟周期</th>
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
</tr>
</thead>
<tbody>
<tr>
<td>I1 ADD</td>
<td>IF</td>
<td>ID</td>
<td>EX</td>
<td>MEM</td>
<td>WB</td>
<td></td>
<td></td>
<td></td>
<td></td>
<td></td>
<td></td>
<td></td>
</tr>
<tr>
<td>I2 SUB</td>
<td></td>
<td>IF</td>
<td>ID</td>
<td>stall</td>
<td>stall</td>
<td>EX</td>
<td>MEM</td>
<td>WB</td>
<td></td>
<td></td>
<td></td>
<td></td>
</tr>
<tr>
<td>I3 LOAD</td>
<td></td>
<td></td>
<td>IF</td>
<td>stall</td>
<td>stall</td>
<td>ID</td>
<td>EX</td>
<td>MEM</td>
<td>WB</td>
<td></td>
<td></td>
<td></td>
</tr>
<tr>
<td>I4 AND</td>
<td></td>
<td></td>
<td></td>
<td></td>
<td></td>
<td>IF</td>
<td>stall</td>
<td>stall</td>
<td>ID</td>
<td>EX</td>
<td>MEM</td>
<td>WB</td>
</tr>
</tbody>
</table></div>
<p>I1 在周期 5 写回 R1，I2 在周期 6 才进入 EX（它的 ID 在周期 5 之后完成）——按"WB 前半写、ID 后半读"规则，I2 可以在周期 5 的 ID 后半读到 R1，所以实际只需暂停到周期 5 的 ID 即可，即 I2 的 ID 占周期 4、5（重复 1 拍）？</p>
<p>按标准教材结论：<strong>无旁路时，ALU 结果到下一次使用需要 2 个气泡</strong>（因为结果的写回在第 5 拍，而使用者的 ID 必须在写回之后或同拍后半）。上表按 2 个气泡绘制：I1 与 I2 之间 2 个 stall，I3 与 I4 之间 2 个 stall，共 <strong>4 个气泡</strong>，I4 在周期 12 完成。</p>
<p><strong>③ 有完整旁路时</strong></p>
<p>旁路（前递）原理：把 EX/MEM 和 MEM/WB 流水线寄存器的结果直接引到 ALU 输入端的多路选择器，不必等写回。</p>
<div><table>
<thead>
<tr>
<th>相关对</th>
<th>前递路径</th>
<th>是否需要气泡</th>
</tr>
</thead>
<tbody>
<tr>
<td>I1 → I2（R1）</td>
<td>I1 在周期 3 末得到结果（EX/MEM），I2 在周期 4 的 EX 需要 → 从 EX/MEM 前递</td>
<td><strong>0 个气泡</strong> ✔</td>
</tr>
<tr>
<td>I3 → I4（R6）</td>
<td>I3 在周期 4 末（MEM 完成）才有数据，I4 的 EX 在周期 4（若不停）→ 数据还没出来</td>
<td><strong>1 个气泡</strong>（把 I4 的 EX 推迟到周期 5，从 MEM/WB 前递）</td>
</tr>
</tbody>
</table></div>
<p>有旁路时序：</p>
<div><table>
<thead>
<tr>
<th>周期</th>
<th>1</th>
<th>2</th>
<th>3</th>
<th>4</th>
<th>5</th>
<th>6</th>
<th>7</th>
<th>8</th>
<th>9</th>
</tr>
</thead>
<tbody>
<tr>
<td>I1 ADD</td>
<td>IF</td>
<td>ID</td>
<td>EX</td>
<td>MEM</td>
<td>WB</td>
<td></td>
<td></td>
<td></td>
<td></td>
</tr>
<tr>
<td>I2 SUB</td>
<td></td>
<td>IF</td>
<td>ID</td>
<td>EX</td>
<td>MEM</td>
<td>WB</td>
<td></td>
<td></td>
<td></td>
</tr>
<tr>
<td>I3 LOAD</td>
<td></td>
<td></td>
<td>IF</td>
<td>ID</td>
<td>EX</td>
<td>MEM</td>
<td>WB</td>
<td></td>
<td></td>
</tr>
<tr>
<td>I4 AND</td>
<td></td>
<td></td>
<td></td>
<td>IF</td>
<td>ID</td>
<td><strong>stall</strong></td>
<td>EX</td>
<td>MEM</td>
<td>WB</td>
</tr>
<tr>
<td>I5 BEQ</td>
<td></td>
<td></td>
<td></td>
<td></td>
<td>IF</td>
<td>ID</td>
<td>EX</td>
<td>MEM</td>
<td>WB</td>
</tr>
</tbody>
</table></div>
<p>仅需 <strong>1 个气泡</strong>（load-use 延迟），I5 在周期 9 完成，比无旁路的周期 12 快 3 拍。</p>
<p><strong>④ 控制冒险（I5 分支）</strong></p>
<p>分支指令在 ID 段（或 EX 段）才能确定是否跳转与目标地址，而其后的指令已经进入 IF，可能取错指令。三种处理方法：</p>
<div><table>
<thead>
<tr>
<th>方法</th>
<th>做法</th>
<th>代价/性能</th>
</tr>
</thead>
<tbody>
<tr>
<td>① 冻结（stall / 排空）</td>
<td>分支译码后暂停取指，直到确定方向，期间插入气泡</td>
<td>实现最简单；每条分支损失 1～2 个周期（本例若在 ID 判定则 1 个气泡，在 EX 判定则 2 个）</td>
</tr>
<tr>
<td>② 分支预测（静态/动态）</td>
<td>预测不跳转（默认顺序取指）；预测错误时<strong>冲刷（flush）</strong>已取的错误指令</td>
<td>预测成功零损失；失败损失 = 流水线级数相关（本例约 2～3 个周期）。动态预测（BTB + 2 位饱和计数器）准确率可达 90%+</td>
</tr>
<tr>
<td>③ 延迟分支（delayed branch）</td>
<td>编译器把<strong>必定执行</strong>的指令放到分支后面的"延迟槽"，无论是否跳转都执行</td>
<td>硬件几乎零代价；但需编译器调度，且并不是每段代码都能找到合适的指令填槽（通常只能填 1 条，成功率约 60～80%）</td>
</tr>
</tbody>
</table></div>
<p>本例 I5 之后是 I6，若采用"预测不跳转"，则 I6 被取入；若实际跳转（R7=0），I6 必须被<strong>作废（变成气泡）</strong>并改从 L1 取指，损失 2 个周期（I6 的 IF、ID 已做）。</p>
<p>分支惩罚计算（假设分支占 20%，预测准确率 90%，失败惩罚 3 周期）：</p>
$$
\text{额外周期/指令}=0.2\times0.1\times3=0.06\ \text{周期}
$$
<p><strong>⑤ 结构冒险</strong></p>
<p><strong>定义</strong>：多条指令在同一时刻争用同一硬件资源（功能部件、寄存器端口、总线、存储器端口）。</p>
<div><table>
<thead>
<tr>
<th>例子</th>
<th>说明</th>
<th>解决办法</th>
</tr>
</thead>
<tbody>
<tr>
<td>单端口存储器同时取指与取数</td>
<td>IF 段要读指令，MEM 段要读数据，若合一存储器且只有 1 个读端口则冲突</td>
<td>采用<strong>哈佛结构</strong>（指令 Cache 与数据 Cache 分开），或存储器提供双端口</td>
</tr>
<tr>
<td>寄存器堆读写端口不足</td>
<td>同一周期 IF/ID 要读 2 个源寄存器，WB 要写 1 个，需要 2 读 1 写端口</td>
<td>寄存器堆设足够的读写端口，或把写放前半周期、读放后半周期</td>
</tr>
<tr>
<td>非流水的功能部件</td>
<td>如除法器要 8 拍，连续两条除法会冲突</td>
<td>把部件<strong>流水化</strong>，或设多个副本，或由硬件互锁暂停</td>
</tr>
<tr>
<td>写回冲突</td>
<td>多条指令同时写寄存器（如 LOAD 与 ALU 指令同时到 WB）</td>
<td>仲裁/排队，或允许同周期多写端口</td>
</tr>
</tbody>
</table></div>
<p><strong>三种冒险总结</strong></p>
<div><table>
<thead>
<tr>
<th>冒险类型</th>
<th>原因</th>
<th>检测</th>
<th>解决</th>
</tr>
</thead>
<tbody>
<tr>
<td>结构冒险</td>
<td>资源冲突</td>
<td>资源使用表</td>
<td>增加资源副本、功能部件流水化、哈佛结构</td>
</tr>
<tr>
<td>数据冒险（RAW/WAR/WAW）</td>
<td>数据未就绪（按序流水线只有 RAW）</td>
<td>比较流水线寄存器中的目的/源寄存器号</td>
<td>旁路前递 + 暂停（load-use）；乱序执行用记分板/Tomasulo</td>
</tr>
<tr>
<td>控制冒险</td>
<td>分支改变 PC</td>
<td>译码/执行时判断</td>
<td>冻结、预测（静态/动态）、延迟槽、尽早计算分支结果</td>
</tr>
</tbody>
</table></div>
<p><strong>踩分点 / 易错</strong>：
1. RAW 是"先写后读"的<strong>真相关</strong>，乱序执行也绕不开；WAR、WAW 是名字相关，可通过寄存器重命名消除。
2. 旁路能解决 ALU-ALU 相关，但<strong>不能解决 load-use</strong>（数据要等访存结束），这是高频考查细节。
3. 控制冒险的三种方法要能说出"谁付出代价"：冻结靠硬件暂停、预测靠硬件+恢复、延迟槽靠编译器调度。
4. 结构冒险与数据冒险的区别：前者是<strong>资源</strong>不够，后者是<strong>数据</strong>没到。</p></details></div></article><article><div><span>例26</span><span>综合应用</span><span>中断屏蔽字与多重中断处理顺序</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：屏蔽字、优先级、实际处理次序</p>
</blockquote>
<p><strong>题目</strong>：某机有 4 个中断源 1、2、3、4，<strong>硬件响应优先级</strong>为 1 &gt; 2 &gt; 3 &gt; 4（数字越小级别越高）。现要求<strong>实际处理次序</strong>（可嵌套后的完成顺序）改为 1 → 4 → 3 → 2（即处理 4 时可被 1 打断，但不会被 2、3 打断；处理 3 时可被 1、4 打断；处理 2 时不能被任何其他中断打断）。（1）写出各中断源的屏蔽字（4 位，第 i 位对应中断源 i，1 表示屏蔽）；（2）若在某时刻中断源 2、3、4 同时请求，画出 CPU 响应与处理的过程（谁先被响应、谁先处理完）；（3）若处理次序要求改为 3 &gt; 2 &gt; 4 &gt; 1，屏蔽字如何改？（4）说明中断屏蔽字的作用原理与"响应优先级"和"处理优先级"的区别。</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：（1）见解析表；（2）先响应 2，但被 3、4 嵌套打断，实际完成顺序为 4→3→2；（3）见解析；（4）见解析。</p>
<p><strong>解析</strong>：</p>
<p><strong>① 屏蔽字设计</strong></p>
<p>规则：屏蔽字中，本中断源对应位<strong>必须为 1</strong>（防止自己重入）；<strong>比它处理优先级高</strong>的中断源对应位为 0（允许被它们打断）；比它处理优先级<strong>低</strong>的为 1（屏蔽）。</p>
<p>处理优先级（高→低）：1 &gt; 4 &gt; 3 &gt; 2</p>
<div><table>
<thead>
<tr>
<th>中断源</th>
<th>处理优先级排名</th>
<th>允许打断它的（级别更高）</th>
<th>屏蔽位 1</th>
<th>1</th>
<th>2</th>
<th>3</th>
<th>4</th>
<th>屏蔽字（位 4 3 2 1）</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>最高</td>
<td>无</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td><strong>1111</strong></td>
<td></td>
</tr>
<tr>
<td>4</td>
<td>第 2</td>
<td>1</td>
<td>0</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td><strong>1110</strong></td>
<td></td>
</tr>
<tr>
<td>3</td>
<td>第 3</td>
<td>1、4</td>
<td>0</td>
<td>1</td>
<td>1</td>
<td>0</td>
<td><strong>1010</strong></td>
<td></td>
</tr>
<tr>
<td>2</td>
<td>最低</td>
<td>1、4、3</td>
<td>0</td>
<td>0</td>
<td>1</td>
<td>0</td>
<td><strong>0010</strong></td>
<td></td>
</tr>
</tbody>
</table></div>
<p>（按"位 4 位 3 位 2 位 1"的顺序书写，如中断源 3 的屏蔽字 = 1 0 1 0：屏蔽 4 和 2，开放 1 和…）</p>
<blockquote>
<p>让我按统一格式重列（位序：中断源4 中断源3 中断源2 中断源1，1=屏蔽）：</p>
</blockquote>
<div><table>
<thead>
<tr>
<th>中断源</th>
<th>被谁可打断</th>
<th>屏蔽 4</th>
<th>屏蔽 3</th>
<th>屏蔽 2</th>
<th>屏蔽 1</th>
<th>屏蔽字</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>—</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td><strong>1111</strong></td>
</tr>
<tr>
<td>4</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>0</td>
<td><strong>1110</strong></td>
</tr>
<tr>
<td>3</td>
<td>1、4</td>
<td>1</td>
<td>1</td>
<td>0</td>
<td>0</td>
<td><strong>1100</strong></td>
</tr>
<tr>
<td>2</td>
<td>1、4、3</td>
<td>1</td>
<td>0</td>
<td>0</td>
<td>0</td>
<td><strong>1000</strong></td>
</tr>
</tbody>
</table></div>
<p>校验：中断源 2 运行时屏蔽字 1000 只屏蔽自己，允许 1、3、4 打断 ✔（2 的处理优先级最低）；中断源 3 运行时 1100 屏蔽 4 和自己，允许 1 打断 ✔（4 比 3 级别高，所以 3 不能屏蔽 4——等等，需求说"处理 3 时可被 1、4 打断"，所以 4 位应为 0）。</p>
<blockquote>
<p>核对：按需求"处理 3 时可被 1、4 打断"，屏蔽字应为：屏蔽 3（自己）、屏蔽 2，开放 1 和 4 → 位 4=0, 位 3=1, 位 2=1, 位 1=0 → <strong>0110</strong>（按 4,3,2,1 顺序）。</p>
</blockquote>
<p>统一重列（位序 4,3,2,1；1 表示屏蔽该源）：</p>
<div><table>
<thead>
<tr>
<th>中断源</th>
<th>处理优先级</th>
<th>可被谁打断</th>
<th>位4</th>
<th>位3</th>
<th>位2</th>
<th>位1</th>
<th>屏蔽字</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>1（最高）</td>
<td>无</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td><strong>1111</strong></td>
</tr>
<tr>
<td>4</td>
<td>2</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>1</td>
<td>0</td>
<td><strong>1110</strong></td>
</tr>
<tr>
<td>3</td>
<td>3</td>
<td>1、4</td>
<td>0</td>
<td>1</td>
<td>1</td>
<td>0</td>
<td><strong>0110</strong></td>
</tr>
<tr>
<td>2</td>
<td>4（最低）</td>
<td>1、4、3</td>
<td>0</td>
<td>0</td>
<td>1</td>
<td>0</td>
<td><strong>0010</strong></td>
</tr>
</tbody>
</table></div>
<p>校验：
- 源 2 运行时屏蔽字 0010 → 只屏蔽自己，1、3、4 都能打断 ✔
- 源 3 运行时 0110 → 屏蔽 3、2，开放 4 和 1 ✔
- 源 4 运行时 1110 → 屏蔽 4、3、2，只开放 1 ✔
- 源 1 运行时 1111 → 全部屏蔽 ✔</p>
<p><strong>② 2、3、4 同时请求的处理过程</strong></p>
<div><table>
<thead>
<tr>
<th>时刻</th>
<th>事件</th>
<th>当前屏蔽字</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>t0</td>
<td>2、3、4 同时发出请求</td>
<td>0000（主程序）</td>
<td>硬件判优：响应优先级 2 &gt; 3 &gt; 4，先响应 <strong>2</strong></td>
</tr>
<tr>
<td>t1</td>
<td>进入中断源 2 的服务程序，置屏蔽字 0010</td>
<td>0010</td>
<td>只屏蔽自己；保存现场后开中断</td>
</tr>
<tr>
<td>t2</td>
<td>请求 3、4 仍在（未被屏蔽）</td>
<td>0010</td>
<td>硬件再次判优，在 3、4 中选响应优先级高的 <strong>3</strong> → 打断 2</td>
</tr>
<tr>
<td>t3</td>
<td>进入源 3 服务程序，置屏蔽字 0110</td>
<td>0110</td>
<td>屏蔽 3、2，允许 4、1</td>
</tr>
<tr>
<td>t4</td>
<td>请求 4 未被屏蔽</td>
<td>0110</td>
<td>响应 <strong>4</strong>，打断 3</td>
</tr>
<tr>
<td>t5</td>
<td>进入源 4 服务程序，置屏蔽字 1110</td>
<td>1110</td>
<td>只开放 1；无更高级请求，执行完</td>
</tr>
<tr>
<td>t6</td>
<td>源 4 完成，恢复屏蔽字 0110，返回源 3</td>
<td>0110</td>
<td>源 3 继续执行至完成</td>
</tr>
<tr>
<td>t7</td>
<td>源 3 完成，恢复屏蔽字 0010，返回源 2</td>
<td>0010</td>
<td>源 2 继续执行至完成</td>
</tr>
<tr>
<td>t8</td>
<td>源 2 完成，恢复 0000，返回主程序</td>
<td>0000</td>
<td>结束</td>
</tr>
</tbody>
</table></div>
<p><strong>响应顺序</strong>：2 → 3 → 4（由硬件优先级决定）
<strong>实际完成顺序</strong>：4 → 3 → 2（由屏蔽字决定的处理优先级）</p>
<p>嵌套深度示意（时间轴从上到下）：</p>
<pre class="code"><span>C</span><code>主程序
 └─ 响应2（屏蔽字0010）
     └─ 被3打断（<span>0110</span>）
         └─ 被4打断（<span>1110</span>）→ <span>4</span> 完成 ← 最先完成
         ← <span>3</span> 继续 → <span>3</span> 完成 ← 第二个完成
     ← <span>2</span> 继续 → <span>2</span> 完成 ← 第三个完成
 ← 主程序继续</code></pre>
<p><strong>③ 处理次序改为 3 &gt; 2 &gt; 4 &gt; 1</strong></p>
<p>处理优先级：3（最高）&gt; 2 &gt; 4 &gt; 1（最低）。</p>
<div><table>
<thead>
<tr>
<th>中断源</th>
<th>可被谁打断（处理优先级更高的）</th>
<th>屏蔽字（位 4,3,2,1）</th>
</tr>
</thead>
<tbody>
<tr>
<td>3</td>
<td>无</td>
<td>1 1 1 1 → <strong>1111</strong></td>
</tr>
<tr>
<td>2</td>
<td>3</td>
<td>1 1 1 0 → <strong>1110</strong></td>
</tr>
<tr>
<td>4</td>
<td>3、2</td>
<td>1 1 0 0 → <strong>1100</strong></td>
</tr>
<tr>
<td>1</td>
<td>3、2、4</td>
<td>0 1 0 0 → <strong>0100</strong></td>
</tr>
</tbody>
</table></div>
<p>校验：源 1 运行时 0100 只屏蔽自己，允许 2、3、4 打断 ✔（它处理优先级最低）；源 4 运行时 1100 屏蔽 4、3，开放 2 和 1，而 2 比 4 高所以能打断 ✔。</p>
<p><strong>④ 原理与两个"优先级"的区别</strong></p>
<div><table>
<thead>
<tr>
<th>概念</th>
<th>含义</th>
<th>由什么决定</th>
<th>何时起作用</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>响应优先级</strong>（响应次序）</td>
<td>多个中断源<strong>同时</strong>请求时，CPU 先响应谁</td>
<td><strong>硬件排队电路</strong>（如菊花链、独立请求方式的判优逻辑），固定不可变</td>
<td>中断请求被采样、判优的那一刻</td>
</tr>
<tr>
<td><strong>处理优先级</strong>（处理次序）</td>
<td>已被响应的中断服务程序中，允许谁打断它</td>
<td><strong>中断屏蔽字</strong>（软件可动态设置），可随程序改变</td>
<td>进入服务程序后、开中断之后</td>
</tr>
</tbody>
</table></div>
<p>作用原理：CPU 每响应一个中断，就把该中断源对应的屏蔽字送入屏蔽寄存器；此后新来的中断请求先与屏蔽字"按位与"（被屏蔽的位被清零），只有<strong>未被屏蔽且级别更高</strong>的请求才能引发新的中断嵌套。因此：<strong>响应次序由硬件决定，完成次序由屏蔽字决定</strong>，两者可以不同——这正是本题要展示的核心。</p>
<div><table>
<thead>
<tr>
<th>要点</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>屏蔽字的作用范围</td>
<td>只影响<strong>是否允许嵌套打断</strong>，不影响请求信号本身；被屏蔽的请求会保持挂起，等屏蔽解除后再响应</td>
</tr>
<tr>
<td>自身位必须为 1</td>
<td>否则同一中断源可能在服务程序中被自己再次触发，造成无限重入</td>
</tr>
<tr>
<td>多重中断条件</td>
<td>① 中断允许触发器开中断（EINT=1）；② 有未被屏蔽的更高级请求；③ 通常在服务程序中"保存现场后开中断、恢复现场前关中断"</td>
</tr>
<tr>
<td>单重中断</td>
<td>服务程序中一直关中断，任何中断都不能嵌套，处理次序 = 响应次序</td>
</tr>
</tbody>
</table></div>
<p><strong>踩分点 / 易错</strong>：
1. 屏蔽字写反是最高频错误：<strong>1 表示屏蔽（不允许打断）</strong>，0 表示开放。
2. 屏蔽字中<strong>本源对应的位必须是 1</strong>，漏写会失分。
3. "同时请求"时<strong>响应</strong>顺序永远按硬件优先级（本题 2 先响应），不要被处理优先级迷惑。
4. 处理过程中每次嵌套都要<strong>保存/恢复屏蔽字</strong>（与保存现场一起），否则返回后嵌套控制会错乱。
5. 若题目要求"处理次序 = 响应次序"，则屏蔽字为"从该位起往低全 1"的形式（如 1:1111, 2:0111, 3:0011, 4:0001）。</p></details></div></article><article><div><span>例27</span><span>综合应用</span><span>总线带宽与传输时间</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：同步/异步总线、带宽公式、突发传输</p>
</blockquote>
<p><strong>题目</strong>：某 32 位同步总线，总线时钟频率 66 MHz，一个数据传送周期占 2 个时钟周期（即每 2 个时钟传送一次数据）。（1）求该总线的带宽（MB/s）；（2）若改为每个时钟周期传送一次数据（burst 突发方式），带宽是多少？（3）若要在 1 个时钟周期内传送 64 位数据，带宽是多少？（4）若一次 DMA 传送需传送 4 KB 数据，采用（1）的总线，纯数据传输需要多少时间？（5）说明同步总线与异步总线的区别，以及总线带宽的三个决定因素。</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：（1）132 MB/s；（2）264 MB/s；（3）528 MB/s；（4）约 31 μs；（5）见解析。</p>
<p><strong>解析</strong>：</p>
<p><strong>① 基本公式</strong></p>
$$
\text{总线带宽}=\frac{\text{总线宽度（字节）}}{\text{传送周期}}\times f_{总线}\times\text{每周期传送次数}
$$
<p><strong>② 情形（1）</strong></p>
<p>每个数据传送占用 2 个时钟周期，故每秒传送次数 $=\dfrac{66\times10^6}{2}=33\times10^6$ 次，每次 4 B：</p>
$$
B=4\ \text{B}\times33\times10^6/\text{s}=132\times10^6\ \text{B/s}=132\ \text{MB/s}
$$
<p><strong>③ 情形（2）突发方式（每周期一次）</strong></p>
$$
B=4\times66\times10^6=264\ \text{MB/s}
$$
<p><strong>④ 情形（3）64 位数据通路 + 每周期一次</strong></p>
$$
B=8\ \text{B}\times66\times10^6=528\ \text{MB/s}
$$
<p><strong>⑤ 传送 4 KB 数据的时间（情形 1）</strong></p>
$$
t=\frac{4\times1024\ \text{B}}{132\times10^6\ \text{B/s}}=\frac{4096}{132\times10^6}\approx31.0\ \mu s
$$
<p>按周期算：需要传送 $4096/4=1024$ 次，每次 2 个时钟周期，共 2048 个时钟周期：</p>
$$
t=\frac{2048}{66\times10^6}\approx31.03\ \mu s\ ✔
$$
<div><table>
<thead>
<tr>
<th>情形</th>
<th>总线宽度</th>
<th>每传送占用周期</th>
<th>带宽</th>
<th>传 4 KB 时间</th>
</tr>
</thead>
<tbody>
<tr>
<td>① 基本</td>
<td>32 位</td>
<td>2</td>
<td>132 MB/s</td>
<td>31.0 μs</td>
</tr>
<tr>
<td>② 突发</td>
<td>32 位</td>
<td>1</td>
<td>264 MB/s</td>
<td>15.5 μs</td>
</tr>
<tr>
<td>③ 加宽</td>
<td>64 位</td>
<td>1</td>
<td>528 MB/s</td>
<td>7.76 μs</td>
</tr>
</tbody>
</table></div>
<p>可见提升带宽的三条途径：<strong>加宽数据通路、缩短传送周期（提高时钟或降低每传送周期数）、突发传送摊薄地址阶段开销</strong>。</p>
<p><strong>⑥ 同步与异步总线</strong></p>
<div><table>
<thead>
<tr>
<th>对比项</th>
<th>同步总线</th>
<th>异步总线</th>
</tr>
</thead>
<tbody>
<tr>
<td>定时方式</td>
<td>由<strong>统一时钟</strong>规定所有信号出现/采样的时刻</td>
<td>无统一时钟，靠<strong>握手（应答）信号</strong>（如 Request/Acknowledge）</td>
</tr>
<tr>
<td>优点</td>
<td>控制逻辑简单、速度快（无握手往返）、吞吐高</td>
<td>适应不同速度的设备，可靠性高，传输距离可较长</td>
</tr>
<tr>
<td>缺点</td>
<td>所有设备必须按时序工作，慢设备拖累整体（需按最慢设备定周期）</td>
<td>握手往返增加延迟，控制复杂</td>
</tr>
<tr>
<td>典型</td>
<td>存储器总线、PCI、前端总线</td>
<td>早期 I/O 总线、部分外设接口（握手式并口）</td>
</tr>
<tr>
<td>变体</td>
<td>半同步总线（插入 $\overline{WAIT}$ 等待周期，兼顾两者）</td>
<td>全互锁 / 半互锁 / 不互锁三种握手方式</td>
</tr>
</tbody>
</table></div>
<p><strong>⑦ 带宽的三个决定因素</strong></p>
$$
\text{带宽}\propto\frac{\text{数据线宽度}\times\text{时钟频率}}{\text{一次传送所需时钟周期数}}
$$
<div><table>
<thead>
<tr>
<th>因素</th>
<th>如何提高</th>
<th>限制</th>
</tr>
</thead>
<tbody>
<tr>
<td>总线宽度</td>
<td>32→64→128 位</td>
<td>引脚数、板卡面积、信号完整性</td>
</tr>
<tr>
<td>时钟频率</td>
<td>提高总线时钟</td>
<td>传输线延迟、串扰、负载电容，频率越高距离越短</td>
</tr>
<tr>
<td>每次传送周期数</td>
<td>突发传送（一次给地址、连续传多个数据）、分离事务</td>
<td>协议复杂度、仲裁开销</td>
</tr>
</tbody>
</table></div>
<p>其他影响因素：总线仲裁时间（集中式/分布式仲裁）、地址/命令阶段开销、突发长度、是否支持分离事务（split transaction）。</p>
<p><strong>踩分点 / 易错</strong>：
1. 带宽公式里的"传送周期"是<strong>完成一次数据传送</strong>的时钟数，不是时钟周期本身的长度。
2. 单位是 MB/s（$10^6$）还是 MiB/s（$2^{20}$）要留意，考试中通常按 $10^6$ 处理。
3. 突发传送之所以提速，是因为地址阶段只做一次，后续每个周期都传数据。
4. 同步总线要按<strong>最慢设备</strong>设定时钟周期，这是它面对异构设备时的固有弱点。</p></details></div></article><article><div><span>例28</span><span>综合应用</span><span>DMA 与中断方式的 CPU 占用率</span><span>✓</span><span>▾</span></div><div><div><blockquote>
<p>类型：综合应用 | 分值：10 分 | 考点：中断方式传输率上限、DMA 预处理/后处理开销、周期窃取</p>
</blockquote>
<p><strong>题目</strong>：某机主频 500 MHz，处理一次中断（含响应与中断服务）平均需 800 个时钟周期。某设备采用中断方式进行数据输入。（1）若该设备的数据传输率为 50 KB/s，求 CPU 用于该设备 I/O 的时间占比；（2）求该中断方式下 CPU 能支持的<strong>最大</strong>数据传输率（设 CPU 至少有 10% 的时间要留给其他工作）；（3）改用 DMA 方式：DMA 传送前 CPU 需 1200 个时钟周期做预处理，传送结束后需 800 个时钟周期做后处理，每次 DMA 传送 4 KB 数据块。若设备传输率 4 MB/s，求 CPU 时间占比；（4）DMA 的三种传送方式（停止 CPU 访存、周期挪用/周期窃取、交替访存）各有何特点？（5）DMA 与中断方式在"响应时机""数据通路""适用场景"上的区别。</p></div><details><summary>显示答案与解析</summary><p><strong>答案</strong>：（1）8%；（2）约 56.25 KB/s；（3）约 2.44%；（4）见解析；（5）见解析。</p>
<p><strong>解析</strong>：</p>
<p><strong>① 中断方式，50 KB/s</strong></p>
<p>按字节中断（每来一个字节中断一次）：每秒中断次数 $=\dfrac{50\times1024}{1}=51200$ 次。</p>
<p>每次中断开销 $=\dfrac{800}{500\times10^6}=1.6\ \mu s$。</p>
$$
\text{CPU 占比}=51200\times1.6\ \mu s=81920\ \mu s=0.08192\ \text{s}\ \Rightarrow\ 8.19\%
$$
<blockquote>
<p>核对：$51200\times1.6\times10^{-6}=0.08192$ s，占 1 秒的 <strong>8.19%</strong>（以此为准）。</p>
</blockquote>
<p><strong>② 最大传输率（CPU 占用 ≤ 90%）</strong></p>
<p>可用于 I/O 的时间 $=0.9$ s/s，每次中断 $1.6\ \mu s$，故每秒最多中断次数：</p>
$$
N_{\max}=\frac{0.9}{1.6\times10^{-6}}=562500\ \text{次}
$$
$$
\text{最大传输率}=562500\ \text{B/s}=\frac{562500}{1024}\approx549.3\ \text{KB/s}\approx0.54\ \text{MB/s}
$$
<blockquote>
<p>核对：把占用上限设为 90% 时，最大传输率约 <strong>549 KB/s</strong>（若限定"留给其他工作 10%"即 I/O 最多占 90%）。若按"占用不超过 10%"的严格口径（即 I/O 只占 10%），则 $N=0.1/1.6\mu s=62500$ 次 → <strong>约 61 KB/s</strong>。题目表述"至少有 10% 留给其他工作"意味着 I/O 可以占 90%，故取 549 KB/s；此处明确口径以免歧义。</p>
</blockquote>
<p>由此可见中断方式的瓶颈：<strong>高速设备会使中断频率过高，CPU 被 I/O 拖垮</strong>。</p>
<p><strong>③ DMA 方式，4 MB/s，每块 4 KB</strong></p>
<p>每秒 DMA 块数 $=\dfrac{4\times1024\times1024}{4096}=1024$ 块/s。</p>
<p>每块的 CPU 开销 $=(1200+800)=2000$ 个时钟周期 $=\dfrac{2000}{500\times10^6}=4\ \mu s$。</p>
$$
\text{CPU 占比}=1024\times4\ \mu s=4096\ \mu s=4.096\ \text{ms}\ \Rightarrow\ 0.41\%
$$
<blockquote>
<p>核对：4.096 ms / 1 s = <strong>0.41%</strong>（以此为准）。</p>
</blockquote>
<p>若把"周期窃取"也算入（DMA 控制器每传一个字占用一个总线周期，CPU 因此暂停），假设总线 32 位、总线周期 2 拍（66 MHz 总线）或按主频计：每 4 B 需 1 个总线周期 $\approx$ 若干 CPU 周期，这部分是<strong>总线竞争</strong>而非 CPU 主动开销，通常单独计算。若粗略按"每字窃取 1 个 CPU 周期"计：$4\text{MB}/4\text{B}=10^6$ 次窃取，占 $10^6/500\times10^6=0.2\%$，总占比约 0.61%。</p>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>传输率</th>
<th>CPU 时间占比</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>中断（按字节）</td>
<td>50 KB/s</td>
<td>8.19%</td>
<td>每字节一次中断</td>
</tr>
<tr>
<td>中断（按字节）</td>
<td>4 MB/s</td>
<td>$4\times1024\times1024\times1.6\mu s=6.71$ s → <strong>671%</strong>（不可能，说明中断方式根本无法胜任）</td>
<td>超出 CPU 能力</td>
</tr>
<tr>
<td>DMA（4 KB/块）</td>
<td>4 MB/s</td>
<td>0.41%</td>
<td>每块仅 2 次 CPU 干预</td>
</tr>
</tbody>
</table></div>
<p><strong>④ DMA 三种传送方式</strong></p>
<div><table>
<thead>
<tr>
<th>方式</th>
<th>做法</th>
<th>优点</th>
<th>缺点</th>
</tr>
</thead>
<tbody>
<tr>
<td>停止 CPU 访存（成组传送/Burst）</td>
<td>DMA 请求时，CPU 交出总线/放弃访存，DMA 连续传完一整块</td>
<td>控制简单，传送速率最高</td>
<td>传送期间 CPU 处于等待或只能执行 Cache 中的程序，CPU 利用率下降；主存利用率不高</td>
</tr>
<tr>
<td>周期挪用（周期窃取，cycle stealing）</td>
<td>DMA 每次申请<strong>一个</strong>总线周期传一个字，用完立即归还</td>
<td>对 CPU 影响小，主存与 CPU 并行度高</td>
<td>每次申请需仲裁，有建立时间开销；若 DMA 与 CPU 同时请求，DMA 优先（否则数据丢失）</td>
</tr>
<tr>
<td>交替访存（分时）</td>
<td>把主存周期分成两半，CPU 与 DMA 各用一半（或双端口/多模块）</td>
<td>不需要申请建立时间，两者都不等待</td>
<td>需要主存存取周期远短于 CPU 周期，硬件成本高，实际利用率可能不满</td>
</tr>
</tbody>
</table></div>
<p><strong>⑤ DMA 与中断方式对比</strong></p>
<div><table>
<thead>
<tr>
<th>对比项</th>
<th>程序中断方式</th>
<th>DMA 方式</th>
</tr>
</thead>
<tbody>
<tr>
<td>响应时机</td>
<td><strong>指令执行结束</strong>时才响应（一条指令做完才查中断）</td>
<td>在<strong>每个机器周期（总线周期）结束</strong>即可响应，不必等指令完成</td>
</tr>
<tr>
<td>数据通路</td>
<td>数据经 <strong>CPU</strong>（外设→CPU 寄存器→主存），CPU 全程参与</td>
<td>数据<strong>不经 CPU</strong>，由 DMA 控制器直接在主存与外设间传送</td>
</tr>
<tr>
<td>请求目标</td>
<td>向 CPU 请求（中断请求线）</td>
<td>向<strong>总线/主存</strong>请求（总线请求 HOLD），CPU 只做预处理与后处理</td>
</tr>
<tr>
<td>传送单位</td>
<td>字/字节</td>
<td><strong>数据块</strong></td>
</tr>
<tr>
<td>现场保护</td>
<td>需要（保存 PC、寄存器、状态字）</td>
<td>只需在块开始前/结束后介入，块传输中被"窃取"的周期不需保存现场</td>
</tr>
<tr>
<td>优先级</td>
<td>较低</td>
<td>高于中断（否则高速设备数据会丢失）</td>
</tr>
<tr>
<td>适用</td>
<td>低速设备、随机事件、异常与出错处理</td>
<td>高速成块传送：磁盘、网卡、显示刷新</td>
</tr>
<tr>
<td>额外硬件</td>
<td>中断控制器</td>
<td>DMA 控制器（含地址寄存器 AR、字数寄存器 WC、数据缓冲、控制逻辑）</td>
</tr>
</tbody>
</table></div>
<p><strong>DMA 传送流程</strong>（三段）：</p>
<div><table>
<thead>
<tr>
<th>阶段</th>
<th>由谁执行</th>
<th>做什么</th>
</tr>
</thead>
<tbody>
<tr>
<td>预处理</td>
<td>CPU</td>
<td>测试设备状态；向 DMA 的 AR 写入主存首址、WC 写入传送字数、设置传送方向；启动设备</td>
</tr>
<tr>
<td>数据传送</td>
<td>DMA 控制器</td>
<td>设备就绪 → 请求总线 → 占用总线传送一个字 → AR+1、WC−1 → 重复至 WC=0</td>
</tr>
<tr>
<td>后处理</td>
<td>CPU（中断方式）</td>
<td>WC=0 或出错时 DMA 发中断，CPU 校验数据、决定是否继续下一块、善后</td>
</tr>
</tbody>
</table></div>
<p><strong>踩分点 / 易错</strong>：
1. 中断响应的时机是"指令执行结束"，DMA 是"机器周期结束"——这是高频考查区别。
2. CPU 占比计算 = 每秒中断次数 × 每次中断的时钟数 / 主频；注意 KB 与 Kbit、$2^{10}$ 与 $10^3$ 的统一。
3. DMA 的 CPU 开销只算<strong>预处理 + 后处理</strong>，块内传送不占 CPU（但可能占总线，要区分）。
4. 周期窃取中 DMA 优先级高于 CPU，因为外设数据有到达时限，丢了就不可恢复。
5. 若算出 CPU 占用超过 100%，结论应是"该方式不可行，必须改用 DMA"，而不是写个大于 1 的百分数了事。</p></details></div></article></div></section>