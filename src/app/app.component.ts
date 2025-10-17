import { Component } from '@angular/core';

import { KENDO_BUTTONS } from '@progress/kendo-angular-buttons';
import { KENDO_UTILS } from '@progress/kendo-angular-utils';

@Component({
  selector: 'my-app',
  standalone: true,
  imports: [KENDO_BUTTONS, KENDO_UTILS],
  template: `
    <div
      kendoDragTargetContainer
      dragTargetFilter=".drag-target"
      class="drag-container"
    >
    <div class="drag-target purple">Logo</div>
      <div class="drag-target pink">Cards panel !</div>
      <div class="drag-target yellow">Heatmap</div>
      <div class="drag-target blue">Usage Chart</div>
      <div class="drag-target green">Disagg Chart</div>
      <div class="drag-target purple">Footer</div>
    </div>
  `,
  styleUrls: ['./styles.css'],
})
export class AppComponent {}
