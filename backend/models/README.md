# CyanoScan Trained Model Weights

Place trained artifacts from `backend/scripts/` here so `backend/optics.py` and `backend/server.py` load them automatically on startup:

- `yolov8n_cyanoscan.pt` — YOLOv8-nano detector trained on synthetic pre/post frames
- `cnn_6ch_cyanoscan.onnx` — Exported 6-channel `[pre_RGB, post_RGB]` ONNX classifier (`CUDAExecutionProvider` with `CPUExecutionProvider` fallback)
- `cnn_6ch_cyanoscan.pt` — PyTorch checkpoint for the 6-channel CNN
- `xgb_signature.json` — Trained XGBoost signature classifier (`brightness_delta`, `contrast_delta`, `area_change`, `vertical_velocity`)
