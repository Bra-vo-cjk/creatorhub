
import { useEffect } from "react";
import { fabric } from "fabric";

export default function Editor(){
  useEffect(()=>{
    const canvas = new fabric.Canvas("canvas");
  },[]);

  return <canvas id="canvas" width="500" height="400"></canvas>;
}
