//animationsite xxx坊 management（以发展blockchain animation而进行的必要参数和过程之交流讨论软件）
//server is an individual as root. c/s means protocol.
//individual如果多了，就是乱码；如果集中简短，就是范式模式。
//1 all commands(命令，无时间点特征，只有执行时间特征) consist of driver stored as 编号tree
//2 all orders(相反) consist of linear （同步异步均可能）timeline/streamline 
import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import {BlockchainService} from './server-modules/blockchain.service';
import express from 'express';
import { join} from 'node:path';
import path from 'node:path'; 
import { MongoClient, ObjectId, WithId, Filter, UpdateFilter } from 'mongodb';
import { readFile } from "node:fs/promises";
import { EABI } from './app/eabi.message';
import {  SportsEquation } from './app/genericsofclient.inf';
//import { fileURLToPath } from 'node:url';
//cloud
//1data piper
//2command loader
const app = express();
const angularApp = new AngularNodeAppEngine();
const blockchainservice= new BlockchainService();
const browserDistFolder = join(import.meta.dirname, '../browser');//both for managerment and react
//import.meta代表该ts所被import的其他ts的情况
//const __dirname=path.dirname(fileURLToPath(import.meta.url));

interface selftestonlaunch {
  selftest():string;
}

interface plugin extends selftestonlaunch{
  plugin():void;
  plugout():void;
}
//displayed as an variety of iconbutton
interface addon extends selftestonlaunch{
    register():void;
  deregister():void;

}
interface devicedriver extends selftestonlaunch{
  devicedrivername:string;
    precommand():void;/*presence state life cycle ,i.e. ecosystem cause,"WHY" problem*/
  timerstart():void;
  timerstop():void;
  command():void;
  postcommand():void;
}


class MixedRealityDevice implements devicedriver {
   declare public devicedrivername:string;
  constructor(name:string){this.devicedrivername=name;}
  selftest():string{return "pass";}
  precommand():void{}
  timerstart():void{}
  timerstop():void{}
  command():void{}
  postcommand():void{}

}
class ShoppingDevice implements devicedriver {
   declare public devicedrivername:string;
  constructor(name:string){this.devicedrivername=name;}
  selftest():string{return "pass";}
  precommand():void{}
  timerstart():void{}
  timerstop():void{}
  command():void{}
  postcommand():void{}
}
class WordingDevice implements devicedriver {
 declare public devicedrivername:string;
  constructor(name:string){this.devicedrivername=name;}
  selftest():string{return "pass";}
  precommand():void{}
  timerstart():void{}
  timerstop():void{}
  command():void{}
  postcommand():void{}

}



/*
interface Measurement extends tool{

}
interface Estimation extends tool{

}*/
interface TableHead {//"+" location
    selectrow():void;
    selectcol():void;
}
interface TableTail {
    connectbyrow():void;//addition operator
    connectbycol():void;
}//use for template or view

const user1id=new ObjectId();
const user2id=new ObjectId();

const user1time = new Date();
const user2time = new Date();
const user1={_id: user1id, dateandtime: user1time ,name:"Anold",password:"999",email:"anold@movie.com"};
const user2={_id: user2id, dateandtime: user2time ,name:"Stalong",password:"777",email:"stalong@movie.com"};


type UserId = ObjectId;
export interface User {//consistent with Command/driver
    _id: UserId;
    dateandtime: Date;
    role: {};
    name: string;
    email: string;
    password: string;
}
class UserRecords implements TableHead,TableTail,User{//as form's model
 
    constructor(public _id: UserId, public role: {}, public dateandtime: Date, public name: string, public email: string, public password: string){
	this._id=_id;//born date
	this.role = role;
	this.name=name;
	this.email=email;
	this.dateandtime= dateandtime;
	this.password= password;
    }
    shortid():string{return this._id.toString().slice(0,7);}
    selectrow():void{}
    selectcol():void{}
    connectbyrow():void{}//addition operator
    connectbycol():void{}
}
type IssueId = ObjectId;
interface Issue {
  _id?: IssueId; //born date
  name: string;
    issuetext: string;
    issuefragment:any;
    _userid: UserId;
}//view1:
//view2:operator
//view3:manager viewpoint,css组件(dom容器(js用户代码code))


class IssueRecord implements TableHead,TableTail, Issue{
     
    constructor(public _id: IssueId, public _userid: UserId,  public name: string, public issuetext: string,public issuefragment:any){
	this._id=_id;
	this._userid=_userid;
	this.name=name;
	this.issuetext=issuetext;
	this.issuefragment=issuefragment;
     }

    
   selectrow():void{}
   selectcol():void{}
   connectbyrow():void{}//addition operator
   connectbycol():void{}

}
type CodeId = ObjectId;/*代码是思维产品*/
interface Code{
    _id: CodeId;
    dateandtime: Date;
    _userid: UserId;
    codelevel:any;
    codebody:any;

}

class CodeRecord implements TableHead,TableTail,Code
{
    constructor(public _id: CodeId, public _userid: UserId, public dateandtime: Date ,
		public codelevel: string,public codebody:string){
    this._id=_id;
    this.dateandtime=dateandtime;
    this._userid=_userid;
    this.codelevel=codelevel;
    this.codebody=codebody;//store as a graph
	
    }
    selectrow():void{}
    selectcol():void{}
    connectbyrow():void{}//addition operator
    connectbycol():void{}
    
}
type MessageId = ObjectId;//换位原理
interface Message {
    _id: MessageId;
    name: string;
    messagelevel:any;//trace的原型：routing/streamline
    messagebody:any;

    _from: UserId;//role的原型
    _to: UserId;
    about: any;
}

class MessageRecord implements TableHead,TableTail,Message
{
    
    constructor(public _id: MessageId, public name: string, public messagelevel: string,public messagebody:string,
		public    _from: UserId,
   public	_to: UserId,
   public about: any
	       ){
	    this._id=_id;
    this.name=name;
    this.messagelevel=messagelevel;
	this.messagebody=messagebody;
	this._from=_from;
	this._to=_to;
	this.about=about;
    }
    selectrow():void{}
    selectcol():void{}
    connectbyrow():void{}//addition operator
    connectbycol():void{}
}//很明显，消息来自于三角关系：USER，Issue，Code
//message称为包括了smartcontract，order，cart等各种与客户设备交互的复杂信息。
//本系统的use case，就是 message
				   const id=new ObjectId();
				   const uidfrom=new ObjectId();
const uidto=new ObjectId();


const about=JSON.stringify({html:{element:'circle',properties:[[]],attributes:[['cx',"50"],['cy',"50"],['r',"20"],['id',"MyCircle"],['class',"circle"]],smilcontent:{html:{element:'animate',attributes:[['attributeName',"cx"],['from',"50"],['to',"100"],['dur',"5s"],['repeatCount',"indefinite"]]}}},styles:[['fill',"blue"]]});
const testmessage1=new MessageRecord(id,EABI.genom,"smil","",uidfrom,uidto,about);

const id2=new ObjectId();
const uidfrom2=new ObjectId();
const uidto2=new ObjectId();

const about2=JSON.stringify({html:{element:'rect',attributes:[['x',"10"],['height',"180"],['y',"10"],['width',"180"],['id',"MyRect"],['class',"rect"]]},styles:[['stroke', "black"],['fill',"blue"],['paint-order',"stroke"],['animation',"grow-and-color 10s ease-in-out forwards"]],cssacontent:'@keyframes grow-and-color{from {transform:scale(0.2);background-color:#4285f4;}to {transform:scale(1);background-color: #f44336;}}'});
const testmessage2=new MessageRecord(id2,EABI.genom,"css","",uidfrom2,uidto2,about2);




const about3=JSON.stringify({html:{element:'circle',properties:[[]],attributes:[['cx',"50"],['cy',"50"],['r',"20"],['id',"MyCircle"],['class',"circle"]],smilcontent:{html:{element:'animate',attributes:[['attributeName',"cx"],['attributeType',"auto"],['from',"50"],['to',"150"],['dur',"5s"],['repeatCount',"indefinite"]]}}},styles:[['fill',"blue"],['animation',"grow-and-color 10s ease-in-out forwards"]],cssacontent:'@keyframes grow-and-color{from {transform:scale(0.2);background-color:#4285f4;}to {transform:scale(1);background-color: #f44336;}}'});
							



//reshuffling starting point
class MotherBoard implements plugin,addon,devicedriver{
 public brandname:string;
  public typename:string;
  declare public devicedrivername:string;
    public animationsyntaxobject!:string;
  constructor(brandname:string,typename:string,devicedrivername:string){
    this.brandname=brandname;
    this.typename=typename;
    this.devicedrivername=devicedrivername;
  }
  selftest():string{




      return "brandname:"+this.brandname+"typename:"+this.typename+"devicedrivername:"+this.devicedrivername+"state:"+"pass";}
  plugin():void{}
  plugout():void{}
  register():void{}
  deregister():void{}
   
    precommand():void{
	let thismotherboard=this;
    (async function():Promise<any>{
      const text= await readFile(join(browserDistFolder,'/../../../animation.json'),"utf8");
	console.log("text",text);
	if(text != undefined) thismotherboard.animationsyntaxobject=text;
   })();
      
  const uri = process.env['MONGO_URI'] || 'mongodb://localhost:27017';
  const client = new MongoClient(uri);
  client.connect();

  const messagedb = client.db('messagedb');
      const dbmessages = messagedb.collection<Message>('messages');
      dbmessages.drop();
      const insertmessage1=testmessage1 as Message;
      const insertmessage2=testmessage2 as Message;
   
      (async function():Promise<any>{
	 
	  const insertResult1 = await dbmessages.insertMany([insertmessage1,insertmessage2]);	  
      })();

      const supercubedb = client.db('supercubedb');
      //superblock超级块一个综合性视图索引，也就是视图cache或者cart与数据索引index合二为一，方便“buzzword再来一单”
      const userdb = client.db('userdb');
      const dbusers = userdb.collection<User>('users');
      dbusers.drop();
      const insertuser1=user1 as User;
      const insertuser2=user2 as User;
   
      (async function():Promise<any>{
	 
	  const insertResult2 = await dbusers.insertMany([insertuser1,insertuser2]);	  
      })();
      
/**
 * Serve static files from /browser
 */
      app.use(
	  express.static(browserDistFolder, {
	      maxAge: '1y',
	      index: false,
	      redirect: false,
	  }),
      );
 /*     app.use('/mediaplayer',
	      express.static(path.join(import.meta.dirname,'../browser')));*/
	/**
 * Handle all other requests by rendering the Angular application.
 */
      app.use((req, res, next) => {
	  console.log("req.path:",req.path);
	  console.log("req.baseUrl:",req.baseUrl);
	  console.log("req.url:",req.url);
	  console.log("browserDistFolder:",browserDistFolder);
	  console.log(":",join(browserDistFolder,'/../../../src/index.html'));
	  console.log("import.meta.dirname:",import.meta.dirname);
	  console.log("import.meta.url:",import.meta.url);
		  
	  angularApp
	      .handle(req)
	      .then((response) =>
		  response ? writeResponseToNodeResponse(response, res) : next(),
		   ).catch(next);
      
      });


      app.use(express.json());
	  
      app.get('/api/animation/syntaxtree', async (req, res) => {
//	  await res.status(200).json({regextitle:"startpoint",regexbody:"/O\{\d{1,3}\,\d{1,3}\};/"});/*"what" problem*/
	  await res.status(200).json({command:"placeholder",example:"<p>code <B>here</B></p>"} as SportsEquation);
      });
      app.get('/api/animation/syntaxtree/:command', async (req, res) => {
	  //	  await res.status(200).json({regextitle:"startpoint",regexbody:"/O\{\d{1,3}\,\d{1,3}\};/"});/*"what" problem*/
          let style=JSON.parse(this.animationsyntaxobject,function(key,value){
	      if(key == req.params.command) {
		  return value;}
	  });
	  
	  await res.status(200).json({command:req.params.command,style:style} as SportsEquation);
      });

      
      app.get('/api/selftest/:syntax', async (req, res) => {
   
       await res.status(200).json({selftest:[{position:1,name:"motherboard",status:instance.selftest()}]});
      });
      app.get('/api/manager/:messagehistory', async (req, res) => {

	await res.status(200).json({messagehistoryserver:[{position:1,name:"w",phase:"genom",status:"dev"},
					      {position:2,name:"e",phase:"cart",status:"2020"}]});
      });
      
      app.get('/api/repl/:syntax', (req, res) => {
	  // Handle API request
	  res.status(200).json({code:"2"});
      });

	app.get('/api/blockchain/:status', async(req,res,next) => {
	    // Handle API request

	    try{
		res.status(200).json(await blockchainservice.getStatus());
	    } catch(error){next(error) }
	});
	app.get('/abi/message/:name',async (req, res,next) => {
	 
	    const messagename=req.params.name;
	    const messageoptions=req.query;
	    try{
		const allmessages = await dbmessages.find({ name: messagename }).toArray();
		let resjson={messagesserver:allmessages};
		console.log(resjson);
		res.status(200).json(resjson);
	    } catch(error){next(error) }
	});
      
	app.post('/abi/messagehub/:id', async (req, res, next) => {
	    console.log("concern params:",req.params);
	    console.log("concern body:",req.body);
	    console.log("concern query:",req.query); 
	    const messageid= new ObjectId(req.params.id);
	    const messageconcern:any = await req.body;

	    try{
		const result = dbmessages.updateOne({ _id: messageid} as Filter<Message>,{$set: {messagebody:{concern:{star:messageconcern.star}}}})as UpdateFilter<Message>;
		console.log(result); 
		res.status(200).json({confirmed:messageconcern.star});
	    } catch(error){next(error) }
	});

       	app.post('/abi/userspoke/:id', async (req, res, next) => {
	    console.log("concern params:",req.params);
	    console.log("concern body:",req.body);
	    console.log("concern query:",req.query); 
	 //   const userid= new ObjectId(req.params.id);
	    const password= req.body.password;
	    const name=req.body.name;
	    const email=req.body.email;
	    const role=req.body.role;
	    

	    try{
	/*	const possibles= await dbusers.find({name:name,email:email} as Filter<User>).toArray();
		res.status(200).json({confirmed:possibles});*/
		const result =await dbusers.updateOne({ name: name} as Filter<User>,{$set: {role:role,password:password,email:email}})as UpdateFilter<User>;
		console.log(result); 
		res.status(200).json({confirmed:result});
	    } catch(error){next(error) }
	});
	app.get('/absi/stream/:start', async(req, res,next) => {
	    try{
		res.status(200).json(await blockchainservice.startStream());
	    } catch(error){next(error)}
	});
	app.get('/absi/stream/:end', async(req, res,next) => {
	    try{
		res.status(200).json(await blockchainservice.endStream());
	    } catch(error){next(error)}
	});



	/**
	 * Start the server if this module is the main entry point, or it is ran via PM2.
	 * The server listens on the port defined by the `PORT` environment variable, or defaults to 4000.
	 */
	if (isMainModule(import.meta.url) || process.env['pm_id']) {
	    const port = process.env['PORT'] || 4000;
	    app.listen(port, (error) => {
		if (error) {
		    throw error;
		}

		console.log(`Node Express server listening on http://localhost:${port}`);
	    });
}

  }
  timerstart():void{}
  timerstop():void{}
  command():void{}
  postcommand():void{}

}






async function mdbstartup() {
  const uri = process.env['MONGO_URI'] || 'mongodb://localhost:27017';
  const client = new MongoClient(uri);
  await client.connect();

  const db = client.db('mydb');
  const users = db.collection<User>('users'); // collection typed as User

    // Insert
    const aliceid: UserId =new ObjectId();
    const currentDate: Date = new Date();
    const insertResult = await users.insertOne({ name: 'Alice',_id: aliceid ,role:{},dateandtime: currentDate ,email: 'alice@example.com',password:"" });
  const newId: ObjectId = insertResult.insertedId;

  // Find one (result type is WithId<User> | null)
  const user = await users.findOne({ _id: newId } as Filter<User>) as WithId<User> | null;

  // Find many -> WithId<User>[]
  const all = await users.find({}).toArray();

  // Update (typed UpdateFilter)
  const updateRes = await users.updateOne(
    { _id: newId } as Filter<User>,
    { $set: { email: 'alice@new.com' } } as UpdateFilter<User>,
  );

  await client.close();
}






/**
 * Example Express Rest API endpoints can be defined here.
 * Uncomment and define endpoints as necessary.
 *
 * Example:
 * ```ts
 * app.get('/api/{*splat}', (req, res) => {
 *   // Handle API request
 * });
 * ```
 */

const instance=new MotherBoard("prod","com","org");
instance.precommand();




/**
 * Request handler used by the Angular CLI (for dev-server and during build) or Firebase Cloud Functions.
 */
export const reqHandler = createNodeRequestHandler(app);
