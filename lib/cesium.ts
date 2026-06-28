import * as Cesium from "cesium";
import "cesium/Build/Cesium/Widgets/widgets.css";

(window as any).CESIUM_BASE_URL =
  process.env.CESIUM_BASE_URL ?? "/cesium";

export default Cesium;