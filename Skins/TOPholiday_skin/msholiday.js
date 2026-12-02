// MS Holiday Skin Code
// author: robwest, jon munro, don olson of Tattoo Media, Inc.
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

function chkView()
{
var currView = theme.loadPreference('currView')
if (currView=="--"){
currView='Globe';
}	
	theme.currentViewID=currView;
}

function saveVars()
{
	theme.savePreference('vidIsRunning',vidIsRunning)
	var currView = 'gingerbread'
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
	if (player.playState==3 && btnPlay.visible){
		btnPlay.visible=false;
		btnPause.visible=true;
	}
	if (player.playState==1 && btnPause.visible){
		btnPlay.visible=true;
		btnPause.visible=false;
		
	}
	if (btnPlay.visible){
		btnViz.visible=false;
		prevViz.visible=false;
		nextViz.visible=false;			
	}
	if (btnPause.visible){
		btnViz.visible=true;	
		prevViz.visible=true;
		nextViz.visible=true;			
	}			
    metadataBandWidth2.value = bw;
}

function OnClose()
{
	view.close();
	bePokey()
	currView = 'Globe';
	theme.savePreference('currView',currView);
	vidIsRunning = 'false';
	theme.savePreference('vidIsRunning',vidIsRunning);
	var currPlay = '--';
	theme.savePreference('currPlay',currPlay);
	var currViz = "--";
	theme.savePreference('currViz',currViz);	

}

function Init()
{
	// load registry preferences
	vidIsRunning = theme.loadPreference('vidIsRunning');
	var currView = theme.loadPreference('currView')
	bePokey();
	if (theme.loadPreference('currView')!="--"){
		var vidIsRunning = theme.loadPreference('vidIsRunning');
		if (vidIsRunning == false) video.visible = true;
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
		vizTop.visible=true;
	}	
	if (btnPlay.visible){
		btnViz.visible=false;	
		prevViz.visible=false;
		nextViz.visible=false;			
	}
	if (btnPause.visible){
		btnViz.visible=true;	
		prevViz.visible=true;
		nextViz.visible=true;			
	}	
}

function updateMetaData()
{
/*
	if (theme.currentViewID=="Globe") {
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


function onEndPLMove()
{
		PLLayer.visible=playlistIsVisible;
		eqLayer.visible=eqIsVisible;
}

function openLarge()
{
	if (theme.currentViewID != 'Globe') {
		theme.currentViewID = 'Globe'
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
}
function Pause()
{
	player.controls.pause();
	btnPause.visible=false;
	btnPlay.visible=true;
}
function Stop()
{
	player.controls.stop();
	EndVideo();
	vidIsPlaying = 'False';
	currPlay = '--';
	vizLayer.visible=false;
	vizTop.visible=false;
	btnPause.visible=false;
	btnPlay.visible=true;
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
    vidIsRunning=true;
	video.visible=true;
	btnPlay.visible=false;
	btnPause.visible=true;
}

function EndVideo() {
    vidIsRunning = false;
    currPlay = '--';
	theme.savePreference('vidIsRunning',vidIsRunning);
	video.visible=false;
	btnPlay.visible=true;
	btnPause.visible=false;
	theme.savePreference('currPlay',currPlay);
}

function fullScreen() {
	video.fullscreen="true";
}


/* ------------------------MEDIA SOURCE-------------------------*/
function checkLocality() {
	var strSourceURL = player.currentMedia.sourceURL;
	if (theme.currentViewID=="Globe"){
		if (strSourceURL.search(/cd\:/i) != -1) {
			tLocal.foregroundColor = "#FFFFCC";
			tCD.foregroundColor = "#FF0000";
			tNet.foregroundColor = "#FFFFCC";

		} else if (strSourceURL.search(/\\/i) != -1) {
			tLocal.foregroundColor = "#FF0000";
			tCD.foregroundColor = "#FFFFCC";
			tNet.foregroundColor = "#FFFFCC";
		} else {
			tLocal.foregroundColor = "#FFFFCC";
			tCD.foregroundColor = "#FFFFCC";
			tNet.foregroundColor = "#FF0000";
		}
	}
}




/* ------------------------DELAY FUNCTION-------------------------*/
function bePokey() {
	var i=0;
	for (i=0;i<1e5;i++);
	i = 69566.9807 / 3456.899080;
}

