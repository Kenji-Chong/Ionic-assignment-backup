import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import {
    Camera,
    CameraResultType,
    CameraSource
} from '@capacitor/camera'

@Component({
  selector: 'app-takephoto',
  templateUrl: './takephoto.page.html',
  styleUrls: ['./takephoto.page.scss'],
  standalone: false,
})
export class TakephotoPage implements OnInit {

  photo :string [] = []
   async takephoto(){
    try{
      const photo = await Camera.getPhoto({
        quality : 90,
        resultType : CameraResultType.DataUrl,
        source : CameraSource.Camera
      })
      if(photo.dataUrl){
        this.photo.push(photo.dataUrl);
      }
        this.cdr.detectChanges()

    }

    catch{
      alert("camera cancelled or error");
    }
   }

   async selectphoto(){
    try{
      const photo = await Camera.getPhoto({
        quality : 90,
        resultType : CameraResultType.DataUrl,
        source : CameraSource.Photos
      })
      if(photo.dataUrl){
        this.photo.push(photo.dataUrl);
        this.cdr.detectChanges()
      }
    }

    catch{
      alert("camera cancelled or error");
    }
   }

   checkPhoto(){
    console.log(this.photo)
   }

   removePhoto(index :number){
    this.photo = this.photo.filter((pair,i) => i !== index)
    this.cdr.detectChanges();
   }

  constructor(private cdr : ChangeDetectorRef) { }

  ngOnInit() {
  }

}
