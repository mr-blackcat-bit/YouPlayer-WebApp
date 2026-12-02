// gingerbread house Skin Code
// author: robwest of Tattoo Media, Inc.
// version: 1.0

// define constants

var speed = 500;
var currentPane = 0;

// define globals
var playlistIsVisible = false;
var largeVideoIsOpen = false;
var eqSpacer=15;

// load registry preferences
var currView = theme.loadPreference('currView')
if (theme.loadPreference('currView')!="--") vidIsRunning= theme.loadPreference('vidIsRunning');

function saveVars()
{
theme.savePreference('vidIsRunning',vidIsRunning)
var currView = 'Globe';
theme.savePreference('currView',currView)
	if (player.playState == 3){
		var currPlay = 'noPause';
		theme.savePreference('currPlay',currPlay)
		}
	if (player.playState == 2){
		var currPlay = 'yesPause';
		theme.savePreference('currPlay',currPlay)
		}
	if (vizLayer.visible != false){
		var currViz = 'true';
		theme.savePreference('currViz',currViz)
		}				
}

function OnTimerTick()
{
	 metadataBandWidth2.value = 'Hi!';
    var bw = player.network.bandWidth / 1000;
	bw = bw.toString();
	var intDecimal = bw.indexOf('.');
	bw = bw.substring(0,intDecimal+2)

    metadataBandWidth2.value = bw;
	if (player.playState==3 && btnPlay.visible){
		btnPlay.visible=false;
		btnPause.visible=true;
	}
	if (player.playState==1 && btnPause.visible){
		btnPlay.visible=true;
		btnPause.visible=false;
	}
	
}

function OnClose()
{
	view.close();	
	bePokey()
	currView = 'Globe';
	theme.savePreference('currView',currView);
	vidIsRunning = 'false';
	theme.savePreference('vidIsRunning',vidIsRunning);
	theme.savePreference('currPlay',currPlay);	
	var currViz = "--";
	theme.savePreference('currViz',currViz);		

}

function Init()
{
	// load registry preferences
	vidIsRunning = theme.loadPreference('vidIsRunning');
	var currView = theme.loadPreference('currView') 
	bePokey()
	if (theme.loadPreference('currView')!="--"){ 
		var vidIsRunning = theme.loadPreference('vidIsRunning');
		if (vidIsRunning) videoLayer.visible = true;
		}
	PLList.setColumnResizeMode(0, "Stretches");
	PLList.setColumnResizeMode(1, "AutoSizeData");
	 checkLocality();
	 updateMetaData();	
	vidIsRunning = (player.currentMedia.ImageSourceWidth>0);
	if (vidIsRunning){
		StartVideo();
		}
	else {
		EndVideo();
		}
	if  (theme.loadPreference('currPlay')=='noPause'){
		btnPlay.visible=false;
		btnPause.visible=true;	
	}
	if  (theme.loadPreference('currPlay')=='yesPause'){
		btnPlay.visible=true;
		btnPause.visible=false;	
	}
	if  (theme.loadPreference('currViz')=='true'){
		vizLayer.visible=true;
	}	
	if (player.playState==1){
	nextViz.visible=false;
	btnViz.visible=false;	
	}
}

function updateMetaData()
{
/*
	if (theme.currentViewID=="gingerbread") {
	if (player.currentmedia.getiteminfo("artist")!="") {
		metadataName.value=player.currentmedia.getiteminfo("artist");
		metadataName.value+=" : ";
		metadataName.value += player.currentmedia.name ;
	}
	metadataName.value = player.currentmedia.name ;
	metadataName.scrolling = metadataName.textWidth>metadataName.width;
	}
*/
}

function OnOpenStateChange()
{
    if(player.OpenState =! MediaOpen)
    {
		Init();
		if (player.playState==3){
		btnPlay.visible=false;
		btnPause.visible=true;
		}		
    }else{
		updateMetaData();
		checkLocality();
		if (player.playState==3){
		btnPlay.visible=false;
		btnPause.visible=true;
		}		
    }
}

function OnPlayStateChange()
{
    vidIsRunning = (player.currentMedia.ImageSourceWidth>0);
    checkLocality();
		if (player.playState==3){
		btnPlay.visible=false;
		btnPause.visible=true;
		}
    switch(player.PlayState)
    {
	    case psStopped:
		btnPlay.visible=true;
		btnPause.visible=false;
		theme.savePreference('currPlay')='--';

		break;
	    case psPaused:
	        break;
	    case psPlaying:
			if(vidIsRunning){
				openLarge();
				bePokey();
				Startvideo();
		btnPlay.visible=false;
		btnPause.visible=true;		
			}
	}
}
// Visibility Togglers
function hideShowViz() {
		vizLayer.visible = !vizLayer.visible;
		hvEffects.visible = !hvEffects.visible;		
}
function slideDrawer()
{
	if (drawerIsOpen) {
		drawerLayer.moveTo(76,90,300);
		drawerIsOpen=false;
	} else {
		drawerLayer.moveTo(76,331,300);
		drawerIsOpen=true;
	}
}

function hideShowEQ() {
	if (drawerIsOpen) {
		if (eqIsVisible) {
			eqLayer.visible=eqIsVisible=false;
			slideDrawer();
		} else {
			playlistIsVisible=false;
			eqIsVisible=true;
			onEndPLMove();
		}
	} else {
		eqIsVisible=true;
		slideDrawer();
	}
}

function hideShowPL() {
	if (drawerIsOpen) {
		if (playlistIsVisible) {
			PLLayer.visible=playlistIsVisible=false;
			slideDrawer();
		} else {
			eqIsVisible=false;
			playlistIsVisible=true;
			onEndPLMove();
		}
	} else {
		playlistIsVisible=true;
		slideDrawer();
	}
}

function hideShowVideo() {
videoScreen.visible;
}

function onEndPLMove()
{
		PLLayer.visible=playlistIsVisible;
		eqLayer.visible=eqIsVisible;
}

function openLarge()
{
	if (theme.currentViewID != 'gingerbread') {
		theme.currentViewID = 'gingerbread'
	}
}

// Transport functions
function Play()
{
	player.controls.play();
	updateMetaData();
	if (player.currentMedia.ImageSourceWidth>0){
		vidIsPlaying=true;
		StartVideo();
		}
	btnPlay.visible=false;
	btnPause.visible=true;
	btnViz.visible=true;
	nextViz.visible=true;	
}
function Pause()
{
	player.controls.pause();
	btnPlay.visible=true;
	btnPause.visible=false;	
}
function Stop()
{
	player.controls.stop();
	EndVideo();
	vidIsPlaying = 'False';
	currPlay = '--';
	videoScreen.visible=false;
	videoLayer.visible=false;
	vizLayer.visible=false;
	nextViz.visible=false;
	btnViz.visible=false;
	btnPlay.visible=true;
	btnPause.visible=false;
	hvEffects.visible=false;
	var currViz = '--';
	theme.savePreference('currViz',currViz)			
}


/* ------------------------EQUALIZER-------------------------*/
function resetEqualizerSettings() {
	eq1.value = 0;
	eq2.value = 0;
	eq3.value = 0;
	eq4.value = 0;
	eq5.value = 0;
	eq6.value = 0;
	eq7.value = 0;
	eq8.value = 0;
	eq9.value = 0;
	eq10.value = 0;
	player.settings.balance=0;
	bHighlight1.visible = false;
	bHighlight2.visible = false;
	bHighlight3.visible = false;
}

function rockEqualizerSettings() {
	eq1.value = 1;
	eq2.value = 4;
	eq3.value = 1;
	eq4.value = 3;
	eq5.value = 6;
	eq6.value = 3;
	eq7.value = 6;
	eq8.value = 7;
	eq9.value = 8;
	eq10.value = 9;
	bHighlight1.visible = true;
	bHighlight2.visible = false;
	bHighlight3.visible = false;
}

function popEqualizerSettings() {
	eq1.value = -8;
	eq2.value = -4;
	eq3.value = 0;
	eq4.value = 2;
	eq5.value = 3;
	eq6.value = 6;
	eq7.value = 2;
	eq8.value = 3;
	eq9.value = 5;
	eq10.value = 7;
	bHighlight1.visible = false;
	bHighlight2.visible = true;
	bHighlight3.visible = false;
}

function danceEqualizerSettings() {
	eq1.value = 2;
	eq2.value = 5;
	eq3.value = 8;
	eq4.value = 5;
	eq5.value = 2;
	eq6.value = 0;
	eq7.value = 4;
	eq8.value = 6;
	eq9.value = 4;
	eq10.value = 0;
	bHighlight1.visible = false;
	bHighlight2.visible = false;
	bHighlight3.visible = true;
}

function clearHighlight(){
	bHighlight1.visible = false;
	bHighlight2.visible = false;
	bHighlight3.visible = false;
}

/* ------------------------VIDEO STUFF-------------------------*/

function StartVideo() {
    vidIsRunning = true;
	vEffects.visible=false;
	videoLayer.visible=true;
	videoScreen.visible=true;
	btnPlay.visible=false;
	btnPause.visible=true;	
}

function EndVideo() {
    vidIsRunning = false;
    currPlay = '--';
	theme.savePreference('vidIsRunning',vidIsRunning);
	videoLayer.visible=false;
	videoScreen.visible=false;
	btnPlay.visible=true;
	btnPause.visible=false;
	theme.savePreference('currPlay',currPlay);		
}

function fullScreen() {
	videoScreen.fullscreen="true";
}


/* ------------------------MEDIA SOURCE-------------------------*/
function checkLocality() {
	var strSourceURL = player.currentMedia.sourceURL;
	if (theme.currentViewID=="gingerbread"){
		if (strSourceURL.search(/cd\:/i) != -1) {
			tLocal.foregroundColor = "#FFFFFF";
			tCD.foregroundColor = "#00FF00";
			tNet.foregroundColor = "#FFFFFF";

		} else if (strSourceURL.search(/\\/i) != -1) {
			tLocal.foregroundColor = "#00FF00";
			tCD.foregroundColor = "#FFFFFF";
			tNet.foregroundColor = "#FFFFFF";
		} else {
			tLocal.foregroundColor = "#FFFFFF";
			tCD.foregroundColor = "#FFFFFF";
			tNet.foregroundColor = "#00FF00";
		}
	}
}




/* ------------------------DELAY FUNCTION-------------------------*/
function bePokey() {
	var i=0;
	for (i=0;i<1e5;i++);
	i = 69566.9807 / 3456.899080;
}