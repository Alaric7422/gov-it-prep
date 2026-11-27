/**
 * Modular Agency Pack: ตำรวจสายอำนวยการ (สำนักงานตำรวจแห่งชาติ)
 * วิชาที่ 1: เทคโนโลยีสารสนเทศและคอมพิวเตอร์ (POL-IT-01, POL-IT-02)
 */
(function (global) {
  'use strict';

  if (!global.GOV_PREP || typeof global.GOV_PREP.registerAgency !== 'function') {
    console.error('[POLICE-IT] GOV_PREP.registerAgency not found');
    return;
  }

  global.GOV_PREP.registerAgency({
    id: 'police-admin',
    name: 'ตำรวจสายอำนวยการ (สำนักงานตำรวจแห่งชาติ)',
    shortName: 'ตำรวจสายอำนวยการ',
    badge: 'สายอำนวยการ (อก.)',
    description: 'เทคโนโลยีสารสนเทศเพื่องานสำนักงาน ระเบียบงานสารบรรณ พ.ศ. 2526–2564 ลักษณะที่ 54 กฎหมายที่ประชาชนควรรู้ และความรู้ทั่วไป ตร.',
    lessons: [
      // =======================================================================
      // POL-IT-01: pol-1-office-it
      // =======================================================================
      {
        id: 'pol-1-office-it',
        code: 'POL-IT-01',
        category: 'agency',
        agencyId: 'police-admin',
        order: 9,
        title: 'คอมพิวเตอร์พื้นฐาน ระบบปฏิบัติการ Windows และโปรแกรมสำนักงาน (MS Office)',
        shortTitle: 'คอมฯ & MS Office (ตร.)',
        subtitle: 'องค์ประกอบฮาร์ดแวร์ หน่วยวัดข้อมูล นามสกุลไฟล์ คีย์ลัด Microsoft Word สูตรและฟังก์ชัน Microsoft Excel ที่ออกสอบบ่อย และการใช้ PowerPoint',
        estimatedMinutes: 20,
        icon: 'fa-solid fa-file-excel',
        heroVisual: {
          image: 'assets/images/pol-it-office.png',
          alt: 'ภาพประกอบระบบคอมพิวเตอร์เพื่องานสำนักงาน โปรแกรมตารางคำนวณ เอกสาร คลาวด์ และความมั่นคงปลอดภัยไซเบอร์',
          caption: 'เทคโนโลยีสารสนเทศเพื่องานสำนักงานสำหรับข้าราชการตำรวจสายอำนวยการ: การจัดการเอกสาร ตารางคำนวณ และระบบเครือข่าย',
          aspectRatio: '16 / 9',
          width: 1200,
          height: 675,
          prompt: 'Clean flat isometric vector illustration in Cadastral GIS & Tech Studio palette (#0F5E4D emerald, #1E3A5F police navy, #D97706 amber, #F4F7F6 light neutral). Government administrative office desk with monitor showing spreadsheet chart and document editor connected to cloud sync, email, and cybersecurity shield icons.'
        },
        summaryTakeaways: [
          'องค์ประกอบหลักของระบบคอมพิวเตอร์แบ่งเป็น 4 ส่วน: หน่วยรับเข้า (Input), หน่วยประมวลผลกลาง (CPU), หน่วยความจำ (RAM/ROM & Storage) และหน่วยแสดงผล (Output)',
          'การอ้างอิงเซลล์ใน Excel แบ่งเป็น Relative (A1 — เลื่อนตามเมื่อคัดลอก), Absolute ($A$1 — ล็อกทั้งคอลัมน์และแถวด้วยปุ่ม F4) และ Mixed ($A1 หรือ A$1)',
          'ฟังก์ชัน Excel สำคัญที่ออกสอบประจำ: SUM, AVERAGE, COUNT (นับเฉพาะตัวเลข), COUNTA (นับทุกค่าที่ไม่ว่าง), COUNTIF, SUMIF, IF และ VLOOKUP',
          'คีย์ลัด Word/Windows ที่ต้องจำแม่น: Ctrl+S (บันทึก), Ctrl+P (พิมพ์), Ctrl+F (ค้นหา), Ctrl+H (แทนที่), Ctrl+Z (เลิกทำ), Ctrl+Y (ทำซ้ำ), Ctrl+Enter (ขึ้นหน้าใหม่)',
          'ใน PowerPoint: ปุ่ม F5 เริ่มนำเสนอตั้งแต่สไลด์แรก, Shift+F5 เริ่มนำเสนอจากสไลด์ปัจจุบัน และ Slide Master ใช้คุมรูปแบบพื้นหลัง/ฟอนต์ให้เหมือนกันทุกสไลด์'
        ],
        sections: [
          {
            id: 'pol-it1-basics',
            title: '1. องค์ประกอบคอมพิวเตอร์ หน่วยวัดข้อมูล และระบบปฏิบัติการ Windows',
            analogyBox: {
              title: 'หลักการจำโครงสร้างการทำงานของเครื่องคอมพิวเตอร์',
              body: 'การทำงานของคอมพิวเตอร์ยึดหลักวงจร <strong>IPOS (Input → Process → Output → Storage)</strong>:<br>• <strong>Input:</strong> รับคำสั่งจากผู้ใช้ เช่น Keyboard, Mouse, Scanner, Barcode Reader<br>• <strong>Process (CPU):</strong> ประมวลผลคำสั่ง ประกอบด้วย ALU (คำนวณ/ตรรกะ), CU (ควบคุม) และ Registers<br>• <strong>Memory &amp; Storage:</strong> <code>RAM</code> เก็บข้อมูลชั่วคราวขณะเปิดโปรแกรม (ไฟดับข้อมูลหาย) ส่วน <code>ROM</code> เก็บคำสั่งบูตเครื่องถาวร (BIOS/UEFI) และ <code>SSD/HDD</code> เก็บไฟล์ถาวร<br>• <strong>Output:</strong> แสดงผลลัพธ์ เช่น Monitor, Printer, Speaker (หมายเหตุ: หน้าจอสัมผัส <em>Touchscreen</em> ทำหน้าที่เป็นทั้ง Input และ Output)'
            },
            bodyHtml: `
<p>ข้อสอบสายอำนวยการและสนับสนุนมักวัดความเข้าใจพื้นฐานเกี่ยวกับอุปกรณ์คอมพิวเตอร์ การแปลงหน่วยความจุ การใช้งานระบบปฏิบัติการ Windows และการจำแนกนามสกุลไฟล์ที่พบบ่อยในงานราชการ</p>

<h3>หน่วยวัดข้อมูลและขนาดความจุ (Data Units)</h3>
<div class="table-wrap">
  <table>
    <caption>ตารางลำดับหน่วยวัดข้อมูลจากเล็กที่สุดไปใหญ่ที่สุด</caption>
    <thead>
      <tr>
        <th scope="col">หน่วย</th>
        <th scope="col">ความหมาย / ค่าเทียบเท่า</th>
        <th scope="col">ตัวอย่างการใช้งานจริง</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Bit (b)</th>
        <td>หน่วยเล็กที่สุด เก็บค่าเลขฐานสองได้เพียง <code>0</code> หรือ <code>1</code></td>
        <td>ใช้ระบุความเร็วอินเทอร์เน็ต เช่น 100 Mbps (Megabits per second)</td>
      </tr>
      <tr>
        <th scope="row">Byte (B)</th>
        <td><strong>1 Byte = 8 Bits</strong> (แทนตัวอักษรภาษาอังกฤษ 1 ตัว)</td>
        <td>หน่วยฐานของขนาดไฟล์ในระบบปฏิบัติการ</td>
      </tr>
      <tr>
        <th scope="row">Kilobyte (KB)</th>
        <td>1 KB = 1,024 Bytes (2<sup>10</sup> Bytes)</td>
        <td>ไฟล์ข้อความธรรมดา (.txt) หรือเอกสารขนาดเล็ก</td>
      </tr>
      <tr>
        <th scope="row">Megabyte (MB)</th>
        <td>1 MB = 1,024 KB</td>
        <td>ภาพถ่าย ไฟล์ PDF หนังสือราชการ ไฟล์เพลง MP3</td>
      </tr>
      <tr>
        <th scope="row">Gigabyte (GB)</th>
        <td>1 GB = 1,024 MB</td>
        <td>ขนาด RAM มาตรฐาน (8–16 GB), ไฟล์วิดีโอความละเอียดสูง</td>
      </tr>
      <tr>
        <th scope="row">Terabyte (TB)</th>
        <td>1 TB = 1,024 GB</td>
        <td>ความจุฮาร์ดดิสก์/SSD ของเครื่องคอมพิวเตอร์และเซิร์ฟเวอร์</td>
      </tr>
    </tbody>
  </table>
</div>

<h3>นามสกุลไฟล์ (File Extensions) ที่ออกสอบบ่อย</h3>
<div class="table-wrap">
  <table>
    <caption>สรุปนามสกุลไฟล์มาตรฐานในระบบปฏิบัติการ Windows</caption>
    <thead>
      <tr>
        <th scope="col">นามสกุลไฟล์</th>
        <th scope="col">ประเภทไฟล์ / โปรแกรมต้นทาง</th>
        <th scope="col">ข้อสังเกตสำหรับการสอบ</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row"><code>.docx</code> / <code>.doc</code></th>
        <td>เอกสาร Microsoft Word</td>
        <td><code>.docx</code> เป็นมาตรฐาน XML ตั้งแต่รุ่น 2007 ขึ้นไป (ไฟล์เล็กกว่าและปลอดภัยกว่า <code>.doc</code>)</td>
      </tr>
      <tr>
        <th scope="row"><code>.xlsx</code> / <code>.csv</code></th>
        <td>ตารางคำนวณ Excel / ไฟล์ข้อความคั่นด้วยจุลภาค</td>
        <td><code>.csv</code> (Comma-Separated Values) เก็บเฉพาะข้อมูลตาราง ไม่มีสูตรและไม่มีการจัดรูปแบบสี</td>
      </tr>
      <tr>
        <th scope="row"><code>.pptx</code></th>
        <td>งานนำเสนอ Microsoft PowerPoint</td>
        <td>ใช้สำหรับสไลด์บรรยายสรุป (<code>.ppsx</code> คือไฟล์เปิดเข้าโหมดฉายสไลด์ทันที)</td>
      </tr>
      <tr>
        <th scope="row"><code>.pdf</code></th>
        <td>Portable Document Format</td>
        <td>คงรูปแบบการจัดหน้าและฟอนต์ไม่ให้เพี้ยนข้ามเครื่อง เป็นมาตรฐานส่งหนังสือสารบรรณอิเล็กทรอนิกส์</td>
      </tr>
      <tr>
        <th scope="row"><code>.jpg</code> / <code>.png</code></th>
        <td>ไฟล์รูปภาพดิจิทัล</td>
        <td><code>.jpg</code> บีบอัดสูงเหมาะกับภาพถ่าย; <code>.png</code> รองรับพื้นหลังโปร่งใส (Transparent)</td>
      </tr>
      <tr>
        <th scope="row"><code>.zip</code> / <code>.rar</code></th>
        <td>ไฟล์บีบอัดข้อมูล (Archive)</td>
        <td>รวมหลายไฟล์เป็นก้อนเดียวเพื่อลดขนาดและส่งทางอีเมล</td>
      </tr>
      <tr>
        <th scope="row"><code>.exe</code> / <code>.bat</code></th>
        <td>ไฟล์โปรแกรมประมวลผล (Executable)</td>
        <td>สามารถสั่งรันโปรแกรมได้ทันที จึงมักถูกระบบอีเมลบล็อกเพื่อป้องกันมัลแวร์</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="callout callout-info">
  <strong><i class="fa-solid fa-desktop" aria-hidden="true"></i> คีย์ลัดระบบ Windows ที่ใช้งานจริง:</strong>
  <code>Win + D</code> (ย่อทุกหน้าต่างแสดง Desktop), <code>Win + E</code> (เปิด File Explorer), <code>Win + L</code> (ล็อกหน้าจอทันทีเมื่อลุกจากโต๊ะ), <code>Alt + Tab</code> (สลับหน้าต่างโปรแกรม), <code>Ctrl + Shift + Esc</code> (เปิด Task Manager), <code>Shift + Delete</code> (ลบไฟล์ถาวรโดยไม่ส่งลง Recycle Bin)
</div>
`
          },
          {
            id: 'pol-it1-word',
            title: '2. Microsoft Word และการจัดการเอกสารราชการ',
            bodyHtml: `
<p>งานอำนวยการต้องใช้ Microsoft Word จัดทำบันทึกข้อความ คำสั่ง และรายงานเป็นประจำ ข้อสอบจึงมักถามทั้งเครื่องมือสำคัญ (เช่น การตั้งค่าหน้ากระดาษ และ Mail Merge) และคีย์ลัดพื้นฐาน</p>

<div class="table-wrap">
  <table>
    <caption>คีย์ลัด Microsoft Word ที่ออกสอบบ่อย</caption>
    <thead>
      <tr>
        <th scope="col">คีย์ลัด</th>
        <th scope="col">หน้าที่การทำงาน</th>
        <th scope="col">คีย์ลัด</th>
        <th scope="col">หน้าที่การทำงาน</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row"><code>Ctrl + N</code></th>
        <td>สร้างเอกสารใหม่ (New)</td>
        <th scope="row"><code>Ctrl + S</code></th>
        <td>บันทึกเอกสาร (Save)</td>
      </tr>
      <tr>
        <th scope="row"><code>Ctrl + O</code></th>
        <td>เปิดเอกสารเดิม (Open)</td>
        <th scope="row"><code>Ctrl + P</code></th>
        <td>สั่งพิมพ์เอกสาร (Print)</td>
      </tr>
      <tr>
        <th scope="row"><code>Ctrl + A</code></th>
        <td>เลือกข้อความทั้งหมด (Select All)</td>
        <th scope="row"><code>Ctrl + F</code></th>
        <td>ค้นหาข้อความ (Find)</td>
      </tr>
      <tr>
        <th scope="row"><code>Ctrl + C / X / V</code></th>
        <td>คัดลอก / ตัด / วาง</td>
        <th scope="row"><code>Ctrl + H</code></th>
        <td>ค้นหาและแทนที่ (Replace)</td>
      </tr>
      <tr>
        <th scope="row"><code>Ctrl + Z / Y</code></th>
        <td>ย้อนกลับ (Undo) / ทำซ้ำ (Redo)</td>
        <th scope="row"><code>Ctrl + Enter</code></th>
        <td>ขึ้นหน้าใหม่ทันที (Page Break)</td>
      </tr>
      <tr>
        <th scope="row"><code>Ctrl + B / I / U</code></th>
        <td>ตัวหนา / ตัวเอียง / ขีดเส้นใต้</td>
        <th scope="row"><code>Ctrl + L / E / R / J</code></th>
        <td>จัดชิดซ้าย / กึ่งกลาง / ชิดขวา / กระจายเต็มบรรทัด</td>
      </tr>
    </tbody>
  </table>
</div>

<h3>ฟีเจอร์เฉพาะของ Microsoft Word ที่ต้องแยกให้ออก</h3>
<ul>
  <li><strong>Header &amp; Footer (หัวกระดาษและท้ายกระดาษ):</strong> ใช้ใส่เลขหน้า ชื่อเรื่อง หรือชั้นความลับให้ปรากฏอัตโนมัติทุกหน้า</li>
  <li><strong>Mail Merge (จดหมายเวียน):</strong> เครื่องมือเชื่อมเทมเพลตเอกสาร Word เข้ากับรายชื่อผู้รับในตาราง Excel เพื่อสร้างหนังสือเวียนหรือซองจดหมายจำนวนมากในครั้งเดียว</li>
  <li><strong>Page Break vs Section Break:</strong> <code>Page Break</code> เพียงขึ้นหน้าใหม่โดยใช้ตั้งค่าหน้าเดิม ส่วน <code>Section Break</code> ใช้แบ่งส่วนเอกสารเพื่อเปลี่ยนแนวกระดาษ (เช่น หน้าแรกแนวตั้ง หน้าถัดไปแนวนอน) หรือแยกเลขหน้า</li>
  <li><strong>Format Painter (รูปแปรงทาสี):</strong> คัดลอกเฉพาะรูปแบบตัวอักษรและย่อหน้า (คีย์ลัด <code>Ctrl + Shift + C</code> แล้ววางด้วย <code>Ctrl + Shift + V</code>)</li>
</ul>
`
          },
          {
            id: 'pol-it1-excel',
            title: '3. Microsoft Excel: การอ้างอิงเซลล์ สูตรฟังก์ชัน และรหัสข้อผิดพลาด',
            bodyHtml: `
<p>Microsoft Excel เป็นหัวข้อที่มีสัดส่วนข้อสอบสูงในสายอำนวยการ ผู้เข้าสอบต้องอ่านสูตรเป็น คำนวณผลลัพธ์จากตารางได้ และรู้จักความหมายของรหัส Error ทั้งหมด</p>

<h3>การอ้างอิงเซลล์ (Cell Reference) — จุดออกสอบสำคัญ</h3>
<div class="table-wrap">
  <table>
    <caption>เปรียบเทียบการอ้างอิงเซลล์ 3 รูปแบบเมื่อคัดลอกสูตร</caption>
    <thead>
      <tr>
        <th scope="col">รูปแบบ</th>
        <th scope="col">ตัวอย่าง</th>
        <th scope="col">พฤติกรรมเมื่อคัดลอกสูตรไปยังเซลล์อื่น</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Relative Reference</th>
        <td><code>=A1+B1</code></td>
        <td>ทั้งคอลัมน์และแถวเปลี่ยนตามตำแหน่งใหม่ (เช่น คัดลอกลง 1 แถว จะกลายเป็น <code>=A2+B2</code>)</td>
      </tr>
      <tr>
        <th scope="row">Absolute Reference</th>
        <td><code>=$A$1*B1</code></td>
        <td>ใส่เครื่องหมาย <code>$</code> ล็อกทั้งคอลัมน์ <code>A</code> และแถว <code>1</code> ไม่ว่าจะลากสูตรไปทางใด <code>$A$1</code> จะคงเดิมเสมอ (กดปุ่มลัด <code>F4</code> เพื่อสลับใส่ <code>$</code>)</td>
      </tr>
      <tr>
        <th scope="row">Mixed Reference</th>
        <td><code>=$A1</code> หรือ <code>=A$1</code></td>
        <td>ล็อกเฉพาะคอลัมน์ (<code>$A1</code>) หรือล็อกเฉพาะแถว (<code>A$1</code>) ด้านที่ไม่มี <code>$</code> จะเลื่อนตาม</td>
      </tr>
    </tbody>
  </table>
</div>

<h3>ฟังก์ชัน Excel ที่ออกสอบบ่อยพร้อมตัวอย่าง</h3>
<div class="table-wrap">
  <table>
    <caption>สรุปฟังก์ชันคำนวณ ค้นหา และเงื่อนไขใน Microsoft Excel</caption>
    <thead>
      <tr>
        <th scope="col">ฟังก์ชัน</th>
        <th scope="col">หน้าที่และการทำงาน</th>
        <th scope="col">ตัวอย่างการใช้งาน</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row"><code>SUM</code> / <code>AVERAGE</code></th>
        <td>หาผลรวม / หาค่าเฉลี่ยเลขคณิต</td>
        <td><code>=SUM(B2:B10)</code>, <code>=AVERAGE(B2:B10)</code></td>
      </tr>
      <tr>
        <th scope="row"><code>MAX</code> / <code>MIN</code></th>
        <td>หาค่าสูงสุด / ค่าต่ำสุดในช่วงข้อมูล</td>
        <td><code>=MAX(C2:C20)</code>, <code>=MIN(C2:C20)</code></td>
      </tr>
      <tr>
        <th scope="row"><code>COUNT</code> vs <code>COUNTA</code></th>
        <td><code>COUNT</code> นับเฉพาะเซลล์ที่เป็น<strong>ตัวเลข</strong>; <code>COUNTA</code> นับทุกเซลล์ที่<strong>ไม่ว่าง</strong> (รวมข้อความ)</td>
        <td>ช่วงที่มี 10, "A", ว่าง → <code>COUNT</code> ได้ 1, <code>COUNTA</code> ได้ 2</td>
      </tr>
      <tr>
        <th scope="row"><code>COUNTBLANK</code></th>
        <td>นับเฉพาะเซลล์ที่ว่างเปล่า</td>
        <td><code>=COUNTBLANK(A1:A10)</code></td>
      </tr>
      <tr>
        <th scope="row"><code>COUNTIF</code> / <code>SUMIF</code></th>
        <td>นับจำนวนหรือหาผลรวม<strong>แบบมีเงื่อนไข</strong></td>
        <td><code>=COUNTIF(B2:B10, "ผ่าน")</code>, <code>=SUMIF(A2:A10, "บก.น.1", C2:C10)</code></td>
      </tr>
      <tr>
        <th scope="row"><code>IF</code></th>
        <td>ตรวจสอบเงื่อนไขทางตรรกะ (จริงทำค่าแรก / เท็จทำค่าหลัง)</td>
        <td><code>=IF(A1&gt;=60, "ผ่าน", "ไม่ผ่าน")</code></td>
      </tr>
      <tr>
        <th scope="row"><code>VLOOKUP</code> / <code>HLOOKUP</code></th>
        <td><code>VLOOKUP</code> ค้นหาข้อมูลในตาราง<strong>แนวตั้ง</strong> (Vertical); <code>HLOOKUP</code> ค้นหาใน<strong>แนวนอน</strong> (Horizontal)</td>
        <td><code>=VLOOKUP(รหัส, A2:D50, 3, FALSE)</code> (<code>FALSE</code> หรือ <code>0</code> คือค้นหาแบบตรงตัวเป๊ะ)</td>
      </tr>
      <tr>
        <th scope="row"><code>BAHTTEXT</code></th>
        <td>แปลงตัวเลขจำนวนเงินเป็นคำอ่านภาษาไทย</td>
        <td><code>=BAHTTEXT(1500)</code> → "หนึ่งพันห้าร้อยบาทถ้วน"</td>
      </tr>
    </tbody>
  </table>
</div>

<h3>ความหมายของ Error ใน Excel</h3>
<div class="table-wrap">
  <table>
    <caption>ตารางรหัสข้อผิดพลาดใน Microsoft Excel</caption>
    <thead>
      <tr>
        <th scope="col">รหัส Error</th>
        <th scope="col">สาเหตุที่เกิด</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row"><code>#####</code></th>
        <td>คอลัมน์แคบเกินไปจนแสดงตัวเลขหรือวันที่ไม่พอ (ไม่ใช่สูตรผิด เพียงขยายความกว้างคอลัมน์ก็หาย)</td>
      </tr>
      <tr>
        <th scope="row"><code>#DIV/0!</code></th>
        <td>นำตัวเลขไปหารด้วยศูนย์ (0) หรือหารด้วยเซลล์ว่าง</td>
      </tr>
      <tr>
        <th scope="row"><code>#NAME?</code></th>
        <td>พิมพ์ชื่อฟังก์ชันผิด (เช่น <code>=SUMM(A1:A5)</code>) หรือไม่ใส่เครื่องหมายคำพูดครอบข้อความ</td>
      </tr>
      <tr>
        <th scope="row"><code>#VALUE!</code></th>
        <td>ใช้ชนิดข้อมูลผิดประเภท เช่น นำตัวอักษรมาบวก/คูณกับตัวเลข</td>
      </tr>
      <tr>
        <th scope="row"><code>#REF!</code></th>
        <td>อ้างอิงเซลล์ที่ไม่ถูกต้อง เช่น เผลอลบคอลัมน์หรือแถวที่สูตรกำลังอ้างอิงอยู่</td>
      </tr>
      <tr>
        <th scope="row"><code>#N/A</code></th>
        <td>ไม่พบข้อมูลที่ต้องการค้นหา มักเกิดกับฟังก์ชัน <code>VLOOKUP</code> เมื่อไม่มีรหัสนั้นในตาราง</td>
      </tr>
    </tbody>
  </table>
</div>
`,
            mermaid: {
              title: 'แผนผังการเลือกใช้ฟังก์ชัน Excel ตามโจทย์ข้อสอบ',
              caption: 'จำแนกฟังก์ชันนับข้อมูล คำนวณตามเงื่อนไข และค้นหาข้อมูลในตาราง',
              code: `flowchart TD
  Q["ต้องการประมวลผลข้อมูลใน Excel"] --> T{"ลักษณะงานคืออะไร"}
  T -->|"นับจำนวน"| C1{"นับข้อมูลแบบใด"}
  C1 -->|"นับเฉพาะตัวเลข"| F1["COUNT(ช่วง)"]
  C1 -->|"นับทุกค่าที่ไม่ว่าง"| F2["COUNTA(ช่วง)"]
  C1 -->|"นับตามเงื่อนไข"| F3["COUNTIF(ช่วง, เงื่อนไข)"]
  T -->|"คำนวณผลรวม"| S1{"มีเงื่อนไขหรือไม่"}
  S1 -->|"รวมทั้งหมด"| F4["SUM(ช่วง)"]
  S1 -->|"รวมเฉพาะที่ตรงเงื่อนไข"| F5["SUMIF(ช่วงเงื่อนไข, เงื่อนไข, ช่วงบวก)"]
  T -->|"ค้นหาข้ามตาราง"| L1{"ทิศทางตารางค้นหา"}
  L1 -->|"คอลัมน์แนวตั้ง"| F6["VLOOKUP(ค่า, ตาราง, คอลัมน์, FALSE)"]
  L1 -->|"แถวแนวนอน"| F7["HLOOKUP(ค่า, ตาราง, แถว, FALSE)"]`
            }
          },
          {
            id: 'pol-it1-ppt',
            title: '4. Microsoft PowerPoint และหลักการนำเสนองาน',
            bodyHtml: `
<p>การใช้งาน Microsoft PowerPoint ในงานราชการเน้นความชัดเจน เป็นระเบียบ และควบคุมรูปแบบองค์กรได้ง่าย ข้อสอบมักถามความแตกต่างระหว่างฟีเจอร์สำคัญและปุ่มลัดขณะนำเสนอ</p>

<div class="table-wrap">
  <table>
    <caption>เปรียบเทียบฟีเจอร์และปุ่มลัดสำคัญใน Microsoft PowerPoint</caption>
    <thead>
      <tr>
        <th scope="col">หัวข้อ / คำสั่ง</th>
        <th scope="col">ความหมายและการใช้งาน</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Slide Master</th>
        <td>แม่แบบหลักของงานนำเสนอ ใช้กำหนดโลโก้หน่วยงาน ฟอนต์ สี และตำแหน่งหัวข้อครั้งเดียวเพื่อให้สไลด์ทุกหน้ามีมาตรฐานเดียวกัน</td>
      </tr>
      <tr>
        <th scope="row">Transition vs Animation</th>
        <td><strong>Transition</strong> คือเอฟเฟกต์ตอน<em>เปลี่ยนหน้าสไลด์</em>; <strong>Animation</strong> คือเอฟเฟกต์ของ<em>วัตถุภายในสไลด์</em> (ข้อความ รูปภาพ กราฟ)</td>
      </tr>
      <tr>
        <th scope="row"><code>F5</code> vs <code>Shift + F5</code></th>
        <td><code>F5</code> เริ่มฉายสไลด์ตั้งแต่<strong>หน้าแรก</strong>; <code>Shift + F5</code> เริ่มฉายจาก<strong>สไลด์ปัจจุบัน</strong>ที่กำลังแก้ไขอยู่</td>
      </tr>
      <tr>
        <th scope="row">Presenter View</th>
        <td>มุมมองผู้นำเสนอ (แสดงสไลด์ถัดไป บันทึกย่อของผู้นำเสนอ และเวลาบนหน้าจอผู้บรรยาย โดยผู้ชมเห็นเฉพาะสไลด์เต็มจอ)</td>
      </tr>
      <tr>
        <th scope="row"><code>Ctrl + M</code> vs <code>Ctrl + D</code></th>
        <td><code>Ctrl + M</code> เพิ่มสไลด์ใหม่; <code>Ctrl + D</code> ทำสำเนา (Duplicate) สไลด์หรือวัตถุที่เลือกไว้</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="callout callout-warn">
  <strong><i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i> จุดที่ข้อสอบมักนำมาสลับหลอก:</strong> <code>Ctrl + N</code> ใน PowerPoint คือการสร้าง<em>ไฟล์งานนำเสนอใหม่ทั้งไฟล์</em> ไม่ใช่การเพิ่มหน้าสไลด์ใหม่ หากต้องการเพิ่มสไลด์ใหม่ในไฟล์เดิมต้องใช้ <code>Ctrl + M</code>
</div>
`
          }
        ],
        quiz: [
          {
            id: 'q-polit1-1',
            question: 'หน่วยความจำใดมีคุณสมบัติเก็บข้อมูลแบบถาวรเพื่อใช้ตรวจสอบอุปกรณ์และเริ่มระบบเมื่อเปิดเครื่องคอมพิวเตอร์ (BIOS/UEFI)?',
            options: [
              'RAM (Random Access Memory)',
              'ROM (Read-Only Memory)',
              'L1 Cache',
              'Registers'
            ],
            correctIndex: 1,
            explanation: {
              summary: 'ROM เป็นหน่วยความจำแบบถาวร (Non-Volatile) ข้อมูลไม่สูญหายเมื่อปิดเครื่อง จึงใช้เก็บเฟิร์มแวร์ BIOS/UEFI สำหรับทำ POST และบูตระบบ',
              perOption: [
                'ก. ผิด RAM เป็นหน่วยความจำชั่วคราว ข้อมูลหายเมื่อปิดเครื่อง',
                'ข. ถูกต้อง ROM เก็บคำสั่งเริ่มต้นระบบไว้อย่างถาวร',
                'ค. ผิด L1 Cache เป็นหน่วยความจำความเร็วสูงภายใน CPU ที่เก็บข้อมูลชั่วคราว',
                'ง. ผิด Registers เป็นหน่วยความจำชั่วคราวในแกน CPU ที่ล้างค่าเมื่อปิดเครื่อง'
              ]
            }
          },
          {
            id: 'q-polit1-2',
            question: 'ข้อใดเรียงลำดับขนาดความจุข้อมูลจากน้อยที่สุดไปมากที่สุดได้ถูกต้อง?',
            options: [
              'Bit → Byte → KB → MB → GB → TB',
              'Byte → Bit → KB → GB → MB → TB',
              'Bit → KB → Byte → MB → TB → GB',
              'KB → MB → Byte → GB → TB → Bit'
            ],
            correctIndex: 0,
            explanation: {
              summary: 'ลำดับหน่วยวัดข้อมูลจากเล็กไปใหญ่คือ Bit (1 หลักฐานสอง) → Byte (8 Bits) → KB → MB → GB → TB (โดยแต่ละขั้นตั้งแต่ Byte ขึ้นไปห่างกัน 1,024 เท่า)',
              perOption: [
                'ก. ถูกต้อง เรียงตามลำดับความจุจากน้อยไปมากอย่างครบถ้วน',
                'ข. ผิด Byte ใหญ่กว่า Bit และ GB ใหญ่กว่า MB',
                'ค. ผิด KB ใหญ่กว่า Byte และ TB ใหญ่กว่า GB',
                'ง. ผิด สลับตำแหน่ง Byte และ Bit ซึ่งเล็กกว่า KB'
              ]
            }
          },
          {
            id: 'q-polit1-3',
            question: 'เจ้าหน้าที่ต้องการลบไฟล์เอกสารเก่าทิ้งอย่างถาวรโดยไม่ให้ไปค้างอยู่ในถังขยะ (Recycle Bin) ควรใช้คีย์ลัดใดใน Windows?',
            options: [
              'Ctrl + Delete',
              'Alt + Delete',
              'Shift + Delete',
              'Win + Delete'
            ],
            correctIndex: 2,
            explanation: {
              summary: 'การกด Shift + Delete ในระบบปฏิบัติการ Windows เป็นคำสั่งลบไฟล์ถาวรข้าม Recycle Bin',
              perOption: [
                'ก. ผิด Ctrl + Delete ใช้ลบคำถัดไปในโปรแกรมพิมพ์ข้อความบางชนิด',
                'ข. ผิด Alt + Delete ไม่ใช่คีย์ลัดลบไฟล์ถาวรของ Windows',
                'ค. ถูกต้อง Shift + Delete ลบไฟล์ออกทันทีโดยไม่ผ่าน Recycle Bin',
                'ง. ผิด ไม่มีคีย์ลัด Win + Delete สำหรับลบไฟล์'
              ]
            }
          },
          {
            id: 'q-polit1-4',
            question: 'ใน Microsoft Word หากต้องการจัดทำหนังสือราชการที่มีเนื้อหาเหมือนกัน 500 ฉบับ แต่เปลี่ยนเฉพาะชื่อ-ที่อยู่ผู้รับตามรายชื่อในไฟล์ Excel ควรใช้ฟีเจอร์ใด?',
            options: [
              'Track Changes',
              'Mail Merge (จดหมายเวียน)',
              'Format Painter',
              'Macro Recorder'
            ],
            correctIndex: 1,
            explanation: {
              summary: 'Mail Merge ใช้เชื่อมเทมเพลตเอกสารใน Word เข้ากับฐานข้อมูลรายชื่อใน Excel เพื่อสร้างเอกสารหรือซองจดหมายจำนวนมากโดยอัตโนมัติ',
              perOption: [
                'ก. ผิด Track Changes ใช้ติดตามประวัติการแก้ไขเอกสาร',
                'ข. ถูกต้อง Mail Merge ออกแบบมาเพื่อสร้างจดหมายเวียนจากฐานข้อมูลรายชื่อโดยตรง',
                'ค. ผิด Format Painter ใช้คัดลอกรูปแบบฟอนต์และย่อหน้า',
                'ง. ผิด Macro Recorder ใช้บันทึกชุดคำสั่งอัตโนมัติทั่วไป ไม่ใช่เครื่องมือเชื่อมรายชื่อมาตรฐาน'
              ]
            }
          },
          {
            id: 'q-polit1-5',
            question: 'กำหนดให้ช่วงเซลล์ A1:A5 เก็บค่าดังนี้: A1=100, A2="ผ่าน", A3=ว่าง, A4=50, A5="ไม่ผ่าน" ผลลัพธ์ของ =COUNT(A1:A5) และ =COUNTA(A1:A5) ตามลำดับคือข้อใด?',
            options: [
              '2 และ 4',
              '4 และ 2',
              '2 และ 5',
              '5 และ 4'
            ],
            correctIndex: 0,
            explanation: {
              summary: 'COUNT นับเฉพาะเซลล์ที่เป็นตัวเลข (A1 และ A4 = 2 เซลล์) ส่วน COUNTA นับทุกเซลล์ที่มีข้อมูลไม่ว่าง (A1, A2, A4, A5 = 4 เซลล์)',
              perOption: [
                'ก. ถูกต้อง COUNT ได้ 2 และ COUNTA ได้ 4',
                'ข. ผิด สลับค่ากันระหว่าง COUNT กับ COUNTA',
                'ค. ผิด A3 เป็นเซลล์ว่างจึงไม่ถูกนับใน COUNTA',
                'ง. ผิด COUNT ไม่นับข้อความและเซลล์ว่าง'
              ]
            }
          },
          {
            id: 'q-polit1-6',
            question: 'ใน Microsoft Excel หากต้องการล็อกตำแหน่งเซลล์ B2 ไม่ให้เลื่อนตามเมื่อคัดลอกสูตรไปยังเซลล์อื่น ควรเขียนอ้างอิงอย่างไร และกดปุ่มลัดใดเพื่อใส่เครื่องหมายล็อกได้อย่างรวดเร็ว?',
            options: [
              'เขียน $B$2 และกดปุ่ม F2',
              'เขียน $B$2 และกดปุ่ม F4',
              'เขียน #B#2 และกดปุ่ม F4',
              'เขียน B$2$ และกดปุ่ม F5'
            ],
            correctIndex: 1,
            explanation: {
              summary: 'Absolute Reference ใช้เครื่องหมาย $ นำหน้าทั้งคอลัมน์และแถว ($B$2) และกดปุ่ม F4 เพื่อสลับรูปแบบการใส่ $ อัตโนมัติ',
              perOption: [
                'ก. ผิด F2 ใช้เข้าสู่โหมดแก้ไขข้อความในเซลล์ (Edit Cell)',
                'ข. ถูกต้อง เขียน $B$2 และกด F4',
                'ค. ผิด เครื่องหมาย # ไม่ใช่สัญลักษณ์อ้างอิงเซลล์แบบคงที่',
                'ง. ผิด รูปแบบ $ ต้องนำหน้าตัวอักษรคอลัมน์และเลขแถว และ F5 เป็นคำสั่ง Go To'
              ]
            }
          },
          {
            id: 'q-polit1-7',
            question: 'หากพิมพ์สูตรใน Excel แล้วหน้าจอแสดงข้อผิดพลาด "#DIV/0!" เกิดจากสาเหตุใด?',
            options: [
              'ความกว้างของคอลัมน์แคบเกินไป',
              'พิมพ์ชื่อฟังก์ชันสะกดผิด',
              'สูตรมีการหารด้วยเลข 0 หรือเซลล์ว่าง',
              'ไม่พบข้อมูลที่ค้นหาด้วย VLOOKUP'
            ],
            correctIndex: 2,
            explanation: {
              summary: '#DIV/0! (Divide by Zero) เกิดจากตัวหารในสูตรเป็นเลข 0 หรืออ้างอิงไปยังเซลล์ว่างซึ่งมีค่าเทียบเท่า 0',
              perOption: [
                'ก. ผิด คอลัมน์แคบเกินไปจะแสดงเป็น #####',
                'ข. ผิด พิมพ์ชื่อฟังก์ชันผิดจะแสดงเป็น #NAME?',
                'ค. ถูกต้อง #DIV/0! เกิดจากการหารด้วยศูนย์',
                'ง. ผิด VLOOKUP หาข้อมูลไม่พบจะแสดงเป็น #N/A'
              ]
            }
          },
          {
            id: 'q-polit1-8',
            question: 'ในการใช้ Microsoft PowerPoint หากผู้บรรยายต้องการเริ่มนำเสนอสไลด์ตั้งแต่ "สไลด์หน้าปัจจุบัน" ที่กำลังเปิดแก้ไขอยู่ ควรใช้ปุ่มลัดใด และถ้าต้องการเพิ่มสไลด์ใหม่ต้องกดปุ่มใด?',
            options: [
              'Shift + F5 และเพิ่มสไลด์ใหม่ด้วย Ctrl + M',
              'F5 และเพิ่มสไลด์ใหม่ด้วย Ctrl + N',
              'Shift + F5 และเพิ่มสไลด์ใหม่ด้วย Ctrl + N',
              'Alt + F5 และเพิ่มสไลด์ใหม่ด้วย Ctrl + D'
            ],
            correctIndex: 0,
            explanation: {
              summary: 'Shift + F5 เริ่มฉายจากสไลด์ปัจจุบัน (ส่วน F5 เริ่มจากสไลด์แรก) และการแทรกสไลด์ใหม่ในไฟล์เดิมใช้ Ctrl + M (ส่วน Ctrl + N สร้างไฟล์ใหม่)',
              perOption: [
                'ก. ถูกต้อง Shift + F5 ฉายจากหน้าปัจจุบัน และ Ctrl + M เพิ่มสไลด์ใหม่',
                'ข. ผิด F5 เริ่มจากสไลด์แรก และ Ctrl + N สร้างไฟล์งานนำเสนอใหม่ทั้งไฟล์',
                'ค. ผิด Ctrl + N ไม่ใช่คำสั่งแทรกสไลด์ใหม่ในไฟล์เดิม',
                'ง. ผิด Alt + F5 เปิด Presenter View และ Ctrl + D ใช้ทำสำเนา'
              ]
            }
          }
        ]
      },

      // =======================================================================
      // POL-IT-02: pol-2-network-cyber
      // =======================================================================
      {
        id: 'pol-2-network-cyber',
        code: 'POL-IT-02',
        category: 'agency',
        agencyId: 'police-admin',
        order: 10,
        title: 'เครือข่าย อินเทอร์เน็ต อีเมล คลาวด์ AI และความมั่นคงปลอดภัยไซเบอร์',
        shortTitle: 'อินเทอร์เน็ต คลาวด์ & ไซเบอร์',
        subtitle: 'ระบบเครือข่าย IP/Domain/URL มารยาทอีเมลราชการ (To/Cc/Bcc) เทคโนโลยี Cloud & AI ภัยคุกคามไซเบอร์ และกฎหมายไอทีที่ออกสอบตำรวจสายอำนวยการ',
        estimatedMinutes: 18,
        icon: 'fa-solid fa-shield-halved',
        heroVisual: {
          image: 'assets/images/pol-it-office.png',
          alt: 'ภาพประกอบเครือข่ายคอมพิวเตอร์ คลาวด์ และความมั่นคงปลอดภัยทางไซเบอร์',
          caption: 'การใช้งานอินเทอร์เน็ต อีเมลราชการ ระบบคลาวด์ และแนวทางป้องกันภัยคุกคามทางไซเบอร์',
          aspectRatio: '16 / 9',
          width: 1200,
          height: 675,
          prompt: 'Clean flat isometric vector illustration in Cadastral GIS & Tech Studio palette (#0F5E4D emerald, #1E3A5F police navy, #D97706 amber, #F4F7F6 light neutral). Government administrative office desk with monitor showing spreadsheet chart and document editor connected to cloud sync, email, and cybersecurity shield icons.'
        },
        summaryTakeaways: [
          'IPv4 มีขนาด 32 บิต (4 ชุด 0–255) ส่วน IPv6 มีขนาด 128 บิต; Domain Name ภาครัฐไทยใช้ลงท้ายด้วย .go.th (เช่น royalthaipolice.go.th)',
          'ช่องส่งอีเมล: To (ผู้รับหลัก), Cc (ผู้รับสำเนา — ทุกคนเห็นอีเมลกันหมด), Bcc (สำเนาลับ — ผู้รับอื่นมองไม่เห็นรายชื่อในช่องนี้ ช่วยรักษาความลับข้อมูลส่วนบุคคล)',
          'Cloud 3 รูปแบบ: IaaS (เช่าโครงสร้างพื้นฐาน/VM), PaaS (เช่าแพลตฟอร์มพัฒนาแอป) และ SaaS (ใช้ซอฟต์แวร์สำเร็จรูปผ่านเว็บ เช่น Google Workspace, Microsoft 365)',
          'ภัยไซเบอร์ที่ออกสอบบ่อย: Phishing (หลอกเอาข้อมูลผ่านลิงก์/อีเมลปลอม), Ransomware (เรียกค่าไถ่เข้ารหัสไฟล์), Spyware (ดักข้อมูล), DDoS (ยิงทราฟฟิกให้ระบบล่ม)',
          'พ.ร.บ.คอมพิวเตอร์ พ.ศ. 2560 ม.14 (นำเข้าข้อมูลเท็จ/ลามก), ม.16 (ตัดต่อภาพให้เสียชื่อเสียง), ม.26 (เก็บ Log ไม่น้อยกว่า 90 วัน) และ PDPA คุ้มครองข้อมูลส่วนบุคคล'
        ],
        sections: [
          {
            id: 'pol-it2-internet',
            title: '1. พื้นฐานเครือข่าย อินเทอร์เน็ต IP Address และ Domain Name',
            bodyHtml: `
<p>การปฏิบัติงานธุรการและสารบรรณอิเล็กทรอนิกส์ต้องอาศัยระบบเครือข่ายและอินเทอร์เน็ตเป็นหลัก ข้อสอบจึงวัดความรู้พื้นฐานตั้งแต่ชนิดของเครือข่าย โครงสร้างที่อยู่บนอินเทอร์เน็ต ไปจนถึงโปรโตคอลมาตรฐาน</p>

<div class="table-wrap">
  <table>
    <caption>ประเภทเครือข่ายคอมพิวเตอร์และองค์ประกอบหลักของอินเทอร์เน็ต</caption>
    <thead>
      <tr>
        <th scope="col">หัวข้อ</th>
        <th scope="col">คำอธิบายสำคัญ</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">PAN / LAN / MAN / WAN</th>
        <td><strong>PAN</strong> (ระยะบุคคล เช่น Bluetooth), <strong>LAN</strong> (ภายในอาคาร/สถานีตำรวจ), <strong>MAN</strong> (ระดับเมือง/จังหวัด), <strong>WAN</strong> (เชื่อมข้ามจังหวัด/ประเทศ เช่น อินเทอร์เน็ต)</td>
      </tr>
      <tr>
        <th scope="row">IP Address (IPv4 vs IPv6)</th>
        <td>หมายเลขประจำตัวเครื่องบนเครือข่าย: <strong>IPv4</strong> ใช้ 32 บิต แบ่งเป็น 4 ชุดคั่นด้วยจุด (เช่น <code>192.168.1.10</code> ค่าแต่ละชุด 0–255); <strong>IPv6</strong> ใช้ 128 บิต แสดงเป็นเลขฐานสิบหกแก้ปัญหา IPv4 ขาดแคลน</td>
      </tr>
      <tr>
        <th scope="row">DNS (Domain Name System)</th>
        <td>ระบบแปลงชื่อโดเมนที่คนจำง่าย (เช่น <code>police.go.th</code>) ให้เป็นหมายเลข IP Address</td>
      </tr>
      <tr>
        <th scope="row">Domain ระดับบนสุดของไทย (.th)</th>
        <td><code>.go.th</code> (หน่วยงานราชการ), <code>.ac.th</code> (สถานศึกษา), <code>.co.th</code> (บริษัทเอกชน/พาณิชย์), <code>.or.th</code> (องค์กรไม่แสวงหากำไร), <code>.mi.th</code> (หน่วยงานทหาร)</td>
      </tr>
      <tr>
        <th scope="row">URL (Uniform Resource Locator)</th>
        <td>ที่อยู่เต็มของทรัพยากรบนเว็บ เช่น <code>https://www.royalthaipolice.go.th/news</code> (ประกอบด้วย โปรโตคอล + โดเมน + เส้นทางไฟล์)</td>
      </tr>
      <tr>
        <th scope="row">โปรโตคอลพื้นฐาน</th>
        <td><code>HTTP/HTTPS</code> (รับส่งเว็บ; HTTPS เข้ารหัสผ่าน TLS/SSL), <code>FTP/SFTP</code> (รับส่งไฟล์), <code>SMTP</code> (ส่งอีเมล), <code>POP3/IMAP</code> (รับอีเมล), <code>VPN</code> (สร้างท่อสื่อสารเข้ารหัสผ่านเครือข่ายสาธารณะ)</td>
      </tr>
    </tbody>
  </table>
</div>
`
          },
          {
            id: 'pol-it2-email-cloud',
            title: '2. การรับ-ส่งอีเมลราชการ ระบบ Cloud และเทคโนโลยีสมัยใหม่ (AI / IoT)',
            bodyHtml: `
<h3>หลักการใช้งานอีเมลราชการอย่างถูกต้อง</h3>
<div class="table-wrap">
  <table>
    <caption>เปรียบเทียบช่องผู้รับและคำสั่งตอบกลับในระบบอีเมล</caption>
    <thead>
      <tr>
        <th scope="col">องค์ประกอบ</th>
        <th scope="col">หน้าที่และการใช้งานที่เหมาะสม</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">To</th>
        <td><strong>ผู้รับหลัก</strong> ที่ต้องดำเนินการหรือรับผิดชอบเรื่องนั้นโดยตรง</td>
      </tr>
      <tr>
        <th scope="row">Cc (Carbon Copy)</th>
        <td><strong>สำเนาถึง</strong> ผู้ที่ควรรับทราบเรื่องด้วย โดยผู้รับทุกคนจะมองเห็นอีเมลแอดเดรสของกันและกันทั้งหมด</td>
      </tr>
      <tr>
        <th scope="row">Bcc (Blind Carbon Copy)</th>
        <td><strong>สำเนาลับ</strong> ผู้รับในช่องนี้จะไม่ปรากฏรายชื่อให้ผู้รับในช่อง To, Cc หรือ Bcc รายอื่นเห็น เหมาะสำหรับส่งหนังสือเวียนให้บุคคลภายนอกจำนวนมากเพื่อป้องกันข้อมูลอีเมลรั่วไหล (สอดคล้องกับ PDPA)</td>
      </tr>
      <tr>
        <th scope="row">Reply vs Reply All</th>
        <td><code>Reply</code> ตอบกลับเฉพาะผู้ส่งคนเดียว; <code>Reply All</code> ตอบกลับไปยังผู้ส่งและผู้รับทุกคนในช่อง To และ Cc (ควรใช้ด้วยความระมัดระวัง)</td>
      </tr>
      <tr>
        <th scope="row">Forward</th>
        <td>ส่งต่ออีเมลพร้อมไฟล์แนบไปยังบุคคลอื่นที่ไม่ได้อยู่ในรายการรับส่งเดิม</td>
      </tr>
    </tbody>
  </table>
</div>

<h3>Cloud Computing และเทคโนโลยีดิจิทัลยุคใหม่</h3>
<ul>
  <li><strong>IaaS (Infrastructure as a Service):</strong> เช่าทรัพยากรพื้นฐานอย่างเซิร์ฟเวอร์เสมือน พื้นที่จัดเก็บ และเครือข่าย (เช่น AWS EC2, Google Compute Engine)</li>
  <li><strong>PaaS (Platform as a Service):</strong> เช่าแพลตฟอร์มและเครื่องมือพร้อมรันโค้ดสำหรับนักพัฒนาซอฟต์แวร์</li>
  <li><strong>SaaS (Software as a Service):</strong> ใช้งานซอฟต์แวร์สำเร็จรูปผ่านเว็บเบราว์เซอร์ได้ทันที เช่น Google Workspace (Docs/Drive), Microsoft 365 (Word Online/OneDrive), ระบบสารบรรณกลางบนคลาวด์</li>
  <li><strong>AI &amp; Generative AI:</strong> ปัญญาประดิษฐ์ที่สามารถวิเคราะห์ข้อมูล สร้างข้อความ ภาพ หรือสรุปเอกสาร (เช่น Large Language Models) ผู้ใช้งานภาครัฐต้องตรวจสอบความถูกต้องของข้อมูล (<em>Hallucination</em>) และ<strong>ห้ามนำข้อมูลลับทางราชการหรือข้อมูลส่วนบุคคลไปป้อนในระบบ AI สาธารณะ</strong></li>
  <li><strong>IoT (Internet of Things):</strong> อุปกรณ์กายภาพที่ฝังเซ็นเซอร์และเชื่อมต่ออินเทอร์เน็ตได้ เช่น กล้องวงจรปิดอัจฉริยะ (CCTV AI), ระบบตรวจจับจราจร</li>
  <li><strong>Blockchain:</strong> ระบบจัดเก็บข้อมูลแบบกระจายศูนย์ เชื่อมต่อเป็นห่วงโซ่และแก้ไขย้อนหลังได้ยากมาก ใช้ตรวจสอบความถูกต้องของธุรกรรมและเอกสารดิจิทัล</li>
</ul>
`,
            mermaid: {
              title: 'สถาปัตยกรรมการส่งอีเมลราชการและการเลือกช่องผู้รับ',
              caption: 'ความแตกต่างการมองเห็นข้อมูลผู้รับระหว่าง To, Cc และ Bcc',
              code: `flowchart LR
  S["ผู้ส่งหนังสืออิเล็กทรอนิกส์"] --> TO["To: ผู้รับหลัก (เห็น To + Cc)"]
  S --> CC["Cc: ผู้รับทราบ (เห็น To + Cc)"]
  S -.->|"ซ่อนรายชื่อจากผู้อื่น"| BCC["Bcc: สำเนาลับ (เห็น To + Cc แต่ผู้อื่นไม่เห็น Bcc)"]`
            }
          },
          {
            id: 'pol-it2-security-law',
            title: '3. ความมั่นคงปลอดภัยไซเบอร์ (Cybersecurity) และกฎหมายไอทีที่เกี่ยวข้อง',
            bodyHtml: `
<h3>ภัยคุกคามทางไซเบอร์ที่พบบ่อยในข้อสอบ</h3>
<div class="table-wrap">
  <table>
    <caption>จำแนกชนิดมัลแวร์และการโจมตีทางไซเบอร์</caption>
    <thead>
      <tr>
        <th scope="col">ภัยคุกคาม</th>
        <th scope="col">กลไกการทำงานและอันตราย</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Phishing / Smishing / Vishing</th>
        <td><strong>Social Engineering</strong> หลอกลวงให้เหยื่อหลงเชื่อกรอกรหัสผ่าน/OTP ผ่านอีเมลหรือเว็บไซต์ปลอม (<em>Phishing</em>), SMS ปลอม (<em>Smishing</em>) หรือโทรศัพท์แอบอ้างเป็นเจ้าหน้าที่ (<em>Vishing</em>)</td>
      </tr>
      <tr>
        <th scope="row">Ransomware</th>
        <td>มัลแวร์เรียกค่าไถ่ที่เข้ารหัสไฟล์ทั้งหมดในเครื่องหรือเครือข่ายทำให้เปิดใช้งานไม่ได้ แล้วขู่เรียกเงินเพื่อแลกคีย์ถอดรหัส (วิธีรับมือที่ดีที่สุดคือมี <strong>Offline Backup</strong> ที่ไม่เชื่อมเครือข่ายค้างไว้)</td>
      </tr>
      <tr>
        <th scope="row">Trojan Horse</th>
        <td>มัลแวร์ที่ปลอมตัวเป็นโปรแกรมปกติหรือไฟล์เอกสารที่น่าเชื่อถือ เมื่อผู้ใช้เปิดรันจะลอบเปิดช่องทางให้ผู้โจมตีเข้าควบคุมเครื่อง</td>
      </tr>
      <tr>
        <th scope="row">Worm vs Virus</th>
        <td><strong>Virus</strong> ต้องอาศัยการแนบตัวกับไฟล์อื่นและต้องให้ผู้ใช้เปิดไฟล์จึงจะแพร่กระจาย; <strong>Worm</strong> แพร่กระจายข้ามเครือข่ายได้ด้วยตนเองอัตโนมัติผ่านช่องโหว่</td>
      </tr>
      <tr>
        <th scope="row">Spyware / Keylogger</th>
        <td>แอบฝังตัวดักเก็บข้อมูลพฤติกรรม รหัสผ่าน หรือบันทึกการกดแป้นพิมพ์ส่งกลับไปยังผู้โจมตี</td>
      </tr>
      <tr>
        <th scope="row">DDoS Attack</th>
        <td>ส่งคำขอจำนวนมหาศาลจากหลายเครื่องพร้อมกัน (Botnet) เพื่อทำให้เว็บไซต์หรือระบบบริการล่มจนประชาชนใช้งานไม่ได้</td>
      </tr>
    </tbody>
  </table>
</div>

<h3>หลักป้องกันความปลอดภัยพื้นฐานและกฎหมายไอที</h3>
<ul>
  <li><strong>การตั้งรหัสผ่านและยืนยันตัวตน:</strong> ใช้รหัสผ่านยาวซับซ้อนไม่ซ้ำกันในแต่ละระบบ และเปิดใช้งาน <strong>2FA / MFA (Two-Factor / Multi-Factor Authentication)</strong> ซึ่งต้องยืนยันอย่างน้อย 2 ปัจจัยต่างประเภท เช่น รหัสผ่าน (สิ่งที่รู้) + OTP/Token (สิ่งที่มี) หรือลายนิ้วมือ (สิ่งที่เป็น)</li>
  <li><strong>หลักสำรองข้อมูล 3-2-1:</strong> เก็บข้อมูลอย่างน้อย <strong>3 ชุด</strong>, บนสื่อบันทึกต่างชนิด <strong>2 แบบ</strong>, และแยกเก็บไว้นอกสถานที่/ออฟไลน์ <strong>1 ชุด</strong></li>
  <li><strong>พ.ร.บ.ว่าด้วยการกระทำความผิดเกี่ยวกับคอมพิวเตอร์ (ฉบับที่ 2) พ.ศ. 2560:</strong>
    <ul>
      <li><strong>มาตรา 5–8:</strong> เข้าถึงระบบหรือข้อมูลคอมพิวเตอร์โดยมิชอบ / ดักรับข้อมูลโดยมิชอบ</li>
      <li><strong>มาตรา 9–10:</strong> ทำให้เสียหาย ทำลาย แก้ไข หรือรบกวนระบบคอมพิวเตอร์ (รวมถึง DDoS และ Ransomware)</li>
      <li><strong>มาตรา 14:</strong> นำเข้าสู่ระบบคอมพิวเตอร์ซึ่งข้อมูลปลอม ข้อมูลเท็จที่ก่อความเสียหายต่อประชาชน/ความมั่นคง หรือข้อมูลลามก</li>
      <li><strong>มาตรา 16:</strong> ตัดต่อ เติม หรือดัดแปลงภาพของผู้อื่นให้เกิดความเสียหาย เสียชื่อเสียง ถูกดูหมิ่นเกลียดชัง หรืออับอาย</li>
      <li><strong>มาตรา 26:</strong> ผู้ให้บริการต้องเก็บรักษาข้อมูลจราจรทางคอมพิวเตอร์ (Log) ไว้<strong>ไม่น้อยกว่า 90 วัน</strong> (พนักงานเจ้าหน้าที่สั่งเก็บเพิ่มเป็นกรณีพิเศษได้ไม่เกิน 2 ปี)</li>
    </ul>
  </li>
  <li><strong>พ.ร.บ.คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA):</strong> คุ้มครองข้อมูลที่ระบุตัวบุคคลได้ทั้งทางตรงและทางอ้อม โดยแยก<strong>ข้อมูลอ่อนไหว (Sensitive Data ม.26)</strong> เช่น เชื้อชาติ ศาสนา พฤติกรรมทางเพศ ประวัติอาชญากรรม ข้อมูลสุขภาพ และชีวมิติ (Biometric) ซึ่งต้องขอความยินยอมโดยชัดแจ้งและดูแลเข้มงวดเป็นพิเศษ</li>
</ul>
`
          }
        ],
        quiz: [
          {
            id: 'q-polit2-1',
            question: 'ชื่อโดเมน (Domain Name) ในข้อใดแสดงว่าเป็นเว็บไซต์ของหน่วยงานราชการไทยอย่างถูกต้อง?',
            options: [
              'www.police.co.th',
              'www.police.or.th',
              'www.royalthaipolice.go.th',
              'www.police.ac.th'
            ],
            correctIndex: 2,
            explanation: {
              summary: 'โดเมนระดับที่สองของประเทศไทยสำหรับหน่วยงานภาครัฐและส่วนราชการคือ .go.th (Government)',
              perOption: [
                'ก. ผิด .co.th ใช้สำหรับองค์กรธุรกิจการค้า/บริษัทเอกชน',
                'ข. ผิด .or.th ใช้สำหรับองค์กรที่ไม่แสวงหากำไร',
                'ค. ถูกต้อง .go.th เป็นนามสกุลโดเมนสำหรับหน่วยงานราชการไทย',
                'ง. ผิด .ac.th ใช้สำหรับสถาบันการศึกษา'
              ]
            }
          },
          {
            id: 'q-polit2-2',
            question: 'เจ้าหน้าที่ต้องการส่งอีเมลแจ้งกำหนดการประชุมถึงประชาชน 100 ราย โดยไม่ต้องการให้ผู้รับแต่ละคนมองเห็นอีเมลของผู้อื่นเพื่อรักษาความลับข้อมูลส่วนบุคคล ควรใส่รายชื่อผู้รับในช่องใด?',
            options: [
              'ช่อง To',
              'ช่อง Cc',
              'ช่อง Bcc',
              'ช่อง Subject'
            ],
            correctIndex: 2,
            explanation: {
              summary: 'Bcc (Blind Carbon Copy) ใช้ซ่อนรายชื่อผู้รับในช่องนี้ไม่ให้ผู้รับคนอื่นเห็น จึงช่วยปกป้องข้อมูลส่วนบุคคลเมื่อส่งถึงผู้รับจำนวนมาก',
              perOption: [
                'ก. ผิด ผู้รับทุกคนจะเห็นอีเมลในช่อง To ทั้งหมด',
                'ข. ผิด ผู้รับทุกคนจะเห็นอีเมลในช่อง Cc ทั้งหมด',
                'ค. ถูกต้อง Bcc ซ่อนรายชื่ออีเมลผู้รับจากบุคคลอื่น',
                'ง. ผิด Subject เป็นช่องสำหรับระบุหัวข้อเรื่องของอีเมล'
              ]
            }
          },
          {
            id: 'q-polit2-3',
            question: 'การใช้งานบริการ Google Docs หรือ Microsoft Word Online ผ่านเว็บเบราว์เซอร์โดยไม่ต้องติดตั้งโปรแกรมลงเครื่อง จัดเป็นบริการ Cloud Computing รูปแบบใด?',
            options: [
              'IaaS (Infrastructure as a Service)',
              'PaaS (Platform as a Service)',
              'SaaS (Software as a Service)',
              'DaaS (Device as a Service)'
            ],
            correctIndex: 2,
            explanation: {
              summary: 'SaaS คือบริการซอฟต์แวร์สำเร็จรูปที่ผู้ใช้เปิดใช้งานผ่านอินเทอร์เน็ต/เบราว์เซอร์ได้ทันทีโดยผู้ให้บริการดูแลทั้งเซิร์ฟเวอร์และแอปพลิเคชัน',
              perOption: [
                'ก. ผิด IaaS เป็นการเช่าเครื่องเซิร์ฟเวอร์เสมือนและโครงสร้างพื้นฐาน',
                'ข. ผิด PaaS เป็นการเช่าแพลตฟอร์มสำหรับนักพัฒนาซอฟต์แวร์นำไปรันโค้ด',
                'ค. ถูกต้อง บริการแอปพลิเคชันสำเร็จรูปผ่านเว็บคือ SaaS',
                'ง. ผิด ไม่ใช่หมวดหลักของรูปแบบบริการคลาวด์ตามมาตรฐาน NIST'
              ]
            }
          },
          {
            id: 'q-polit2-4',
            question: 'ข้อใดอธิบายความหมายของโปรโตคอล HTTPS ได้ถูกต้องที่สุด?',
            options: [
              'โปรโตคอลสำหรับรับส่งไฟล์ความเร็วสูงเท่านั้น',
              'โปรโตคอลรับส่งหน้าเว็บที่มีการเข้ารหัสข้อมูลผ่าน TLS/SSL เพื่อป้องกันการดักฟัง',
              'โปรโตคอลสำหรับแจกจ่าย IP Address อัตโนมัติในเครือข่าย LAN',
              'โปรโตคอลสำหรับแปลชื่อโดเมนเป็นหมายเลข IP'
            ],
            correctIndex: 1,
            explanation: {
              summary: 'HTTPS (Hypertext Transfer Protocol Secure) คือ HTTP ที่ทำงานบนการเข้ารหัส TLS/SSL (Port 443) ช่วยยืนยันตัวตนเซิร์ฟเวอร์และป้องกันการดักอ่านข้อมูลระหว่างทาง',
              perOption: [
                'ก. ผิด โปรโตคอลรับส่งไฟล์คือ FTP/SFTP',
                'ข. ถูกต้อง HTTPS เข้ารหัสการสื่อสารเว็บผ่าน TLS/SSL',
                'ค. ผิด โปรโตคอลแจก IP อัตโนมัติคือ DHCP',
                'ง. ผิด โปรโตคอลแปลงชื่อโดเมนเป็น IP คือ DNS'
              ]
            }
          },
          {
            id: 'q-polit2-5',
            question: 'กรณีมีคนร้ายส่ง SMS แนบลิงก์ปลอมแอบอ้างเป็นหน่วยงานรัฐเพื่อหลอกให้กรอกรหัสผ่านและรหัส OTP การโจมตีลักษณะนี้เรียกว่าอะไร?',
            options: [
              'DDoS Attack',
              'Smishing (SMS Phishing)',
              'Ransomware',
              'SQL Injection'
            ],
            correctIndex: 1,
            explanation: {
              summary: 'การหลอกเอาข้อมูลผ่านข้อความ SMS ปลอมเรียกว่า Smishing (SMS + Phishing) ซึ่งเป็นรูปแบบหนึ่งของ Social Engineering',
              perOption: [
                'ก. ผิด DDoS เป็นการยิงทราฟฟิกจำนวนมากให้ระบบล่ม',
                'ข. ถูกต้อง Smishing คือการทำ Phishing ผ่านข้อความ SMS',
                'ค. ผิด Ransomware เป็นมัลแวร์เข้ารหัสไฟล์เพื่อเรียกค่าไถ่',
                'ง. ผิด SQL Injection เป็นการโจมตีช่องโหว่ฐานข้อมูลผ่านช่องกรอกข้อมูลบนเว็บ'
              ]
            }
          },
          {
            id: 'q-polit2-6',
            question: 'ข้อใดถือเป็น "การยืนยันตัวตนแบบสองปัจจัย (2FA)" ที่ถูกต้องตามหลักความมั่นคงปลอดภัย?',
            options: [
              'การกรอกรหัสผ่านชุดเดียวกันซ้ำ 2 ครั้ง',
              'การกรอกรหัสผ่าน (สิ่งที่รู้) ร่วมกับรหัส OTP จากแอปหรือ SMS (สิ่งที่มี)',
              'การกรอกรหัสผ่านร่วมกับรหัส PIN ที่จำไว้ในสมอง',
              'การใช้บัตรสมาร์ตการ์ด 2 ใบพร้อมกันโดยไม่ใส่รหัส'
            ],
            correctIndex: 1,
            explanation: {
              summary: '2FA ต้องใช้ปัจจัยยืนยันตัวตนอย่างน้อย 2 ประเภทที่แตกต่างกัน จาก 3 กลุ่มหลัก คือ สิ่งที่รู้ (Knowledge), สิ่งที่มี (Possession) และสิ่งที่เป็น (Inherence/Biometric)',
              perOption: [
                'ก. ผิด ใช้เพียงปัจจัยเดียวคือสิ่งที่รู้',
                'ข. ถูกต้อง ใช้ทั้งสิ่งที่รู้ (Password) และสิ่งที่มี (อุปกรณ์รับ OTP)',
                'ค. ผิด ทั้งรหัสผ่านและ PIN ต่างจัดอยู่ในกลุ่ม "สิ่งที่รู้" ประเภทเดียวกัน',
                'ง. ผิด บัตรทั้งสองใบอยู่ในกลุ่ม "สิ่งที่มี" ประเภทเดียวกัน'
              ]
            }
          },
          {
            id: 'q-polit2-7',
            question: 'ตาม พ.ร.บ.ว่าด้วยการกระทำความผิดเกี่ยวกับคอมพิวเตอร์ (ฉบับที่ 2) พ.ศ. 2560 มาตรา 26 ผู้ให้บริการต้องเก็บรักษาข้อมูลจราจรทางคอมพิวเตอร์ (Log) ไว้เป็นระยะเวลาอย่างน้อยเท่าใด?',
            options: [
              'ไม่น้อยกว่า 30 วัน',
              'ไม่น้อยกว่า 60 วัน',
              'ไม่น้อยกว่า 90 วัน',
              'ไม่น้อยกว่า 180 วัน'
            ],
            correctIndex: 2,
            explanation: {
              summary: 'มาตรา 26 กำหนดให้ผู้ให้บริการเก็บรักษาข้อมูลจราจรทางคอมพิวเตอร์ไว้ไม่น้อยกว่า 90 วันนับแต่วันที่ข้อมูลเข้าสู่ระบบคอมพิวเตอร์ (และพนักงานเจ้าหน้าที่อาจสั่งให้เก็บเพิ่มได้ไม่เกิน 2 ปี)',
              perOption: [
                'ก. ผิด 30 วันสั้นกว่าที่กฎหมายกำหนด',
                'ข. ผิด 60 วันไม่ถูกต้องตามมาตรา 26',
                'ค. ถูกต้อง กฎหมายกำหนดไว้ไม่น้อยกว่า 90 วัน',
                'ง. ผิด 180 วันไม่ใช่เกณฑ์ขั้นต่ำตามมาตรา 26'
              ]
            }
          },
          {
            id: 'q-polit2-8',
            question: 'ตาม พ.ร.บ.คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA) ข้อมูลใดจัดเป็น "ข้อมูลส่วนบุคคลที่มีความอ่อนไหว (Sensitive Data)" ตามมาตรา 26 ที่ต้องดูแลเข้มงวดเป็นพิเศษ?',
            options: [
              'ชื่อ-นามสกุล และหมายเลขโทรศัพท์',
              'ที่อยู่ตามทะเบียนบ้าน และอีเมล',
              'ข้อมูลลายนิ้วมือ ประวัติอาชญากรรม และข้อมูลสุขภาพ',
              'ตำแหน่งงานและชื่อหน่วยงานที่สังกัด'
            ],
            correctIndex: 2,
            explanation: {
              summary: 'มาตรา 26 ของ PDPA กำหนดข้อมูลอ่อนไหว ได้แก่ เชื้อชาติ เผ่าพันธุ์ ความคิดเห็นทางการเมือง ศาสนา พฤติกรรมทางเพศ ประวัติอาชญากรรม ข้อมูลสุขภาพ ความพิการ ข้อมูลสหภาพแรงงาน ข้อมูลพันธุกรรม และข้อมูลชีวมิติ (เช่น ลายนิ้วมือ ใบหน้า)',
              perOption: [
                'ก. ผิด เป็นข้อมูลส่วนบุคคลทั่วไป',
                'ข. ผิด เป็นข้อมูลส่วนบุคคลทั่วไป',
                'ค. ถูกต้อง ข้อมูลชีวมิติ ประวัติอาชญากรรม และข้อมูลสุขภาพเป็นข้อมูลอ่อนไหวตาม ม.26',
                'ง. ผิด เป็นข้อมูลส่วนบุคคลทั่วไป'
              ]
            }
          }
        ]
      }
    ]
  });
})(window);
