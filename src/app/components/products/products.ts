import {CdkDrag} from '@angular/cdk/drag-drop';
import {Component} from '@angular/core';
/**
 * @title Basic Drag&Drop
 */
@Component({
  selector: 'cdk-drag-drop-overview-example',
  templateUrl: 'products.html',
  styleUrl: 'products.css',
  imports: [CdkDrag],
})
export class ProductsComponent {
  
}