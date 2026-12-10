@echo off
chcp 65001 > nul
echo [구름 노트] 로컬 웹 서버를 시작합니다...
echo 브라우저가 자동으로 열리지 않으면 http://localhost:5173/ 에 접속해 주세요.
start "" "http://localhost:5173/"
call npm.cmd run dev
pause
