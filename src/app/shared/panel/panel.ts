import { Component } from '@angular/core';

// [توضیح ch5] Panel یک «قاب عمومی» است: انتخابگر، استایل و دو جای خالی دارد
// و هیچ داده‌ای نمی‌گیرد (نه input نه output) — برای همین در shared است، نه در features.
// محتوایش را والد با ng-content داخلش می‌ریزد (پایین‌تر توضیح داده شده).
@Component({
  imports: [],
  selector: 'app-panel',
  styleUrl: './panel.css',
  templateUrl: './panel.html',
})
export class Panel {}
