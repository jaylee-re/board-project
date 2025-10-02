from flask import Flask, jsonify, request, abort
from flask_cors import CORS
from pymongo import MongoClient
from bson.objectid import ObjectId
from bson.errors import InvalidId
import datetime 
import pytz

app = Flask(__name__)
# 프론트 백 주소 다르므로 CORS 허용
CORS(app) 


client = MongoClient('mongodb://localhost:27017/') 
db = client['board_db']
posts_collection = db['board'] 
KST = pytz.timezone('Asia/Seoul') 
kst_time_aware = datetime.datetime.now(KST)
# KST 시간을 UTC로 변환하고, 시간대 정보(tzinfo)를 제거합니다.
# KST 16:00 -> UTC 07:00 (tzinfo=None)이 됩니다.
utc_time_naive = kst_time_aware.astimezone(pytz.utc).replace(tzinfo=None)

@app.route('/api/posts', methods=['GET']) #모든 포스트 /posts 에서  read
def get_posts():
    all_posts=[]
    for post in posts_collection.find({}):
        # JSON 응답을 위해 _id를 문자열로 변환합니다.
        post['_id']=str(post['_id'])
        
        all_posts.append(post)
    
    return jsonify(all_posts)

@app.route('/api/posts/<post_id>', methods=['GET'])  # 포스트 하나를 /post/post_id에  read
def show_posts(post_id):
    
    post = posts_collection.find_one({'_id': ObjectId(post_id)})
    
    post['_id'] = str(post['_id']) 

    # try:
    #     # ID 형식이 올바른지 먼저 확인
    #     object_id = ObjectId(post_id)
    # except InvalidId:
    #     # ID 형식이 잘못된 경우 400 Bad Request 반환
    #     return jsonify({'error': 'Invalid ID format'}), 400 

    # post = posts_collection.find_one({'_id': object_id})
    
    # if post:
    #     post['_id'] = str(post['_id']) 
    #     return jsonify(post)
    # else:
    #     # 게시물을 찾지 못한 경우 404 Not Found 반환
    #     return jsonify({'error': 'Post not found'}), 404

    return jsonify(post)

@app.route('/api/posts', methods=['POST'])  # 새 포스트는 /posts 컬렉션에 create
def add_post():
    # # title과 content가 요청에 있는지 검사
    # if 'title' not in request.json or 'content' not in request.json:
    #     return jsonify({'error': 'Missing title or content'}), 400 # 400 Bad Request
    # ★ 한국 시간대(KST) 정의
  

    new_post = {
        'title': request.json['title'], #필수
        'content': request.json['content'],#필수
        'author': request.json.get('author', 'Unknown'), #없으면 기본값사용/None
        'views': 0, 
        'created_at': utc_time_naive
    }
    # db에 새 포스트 insert
    result = posts_collection.insert_one(new_post)
    
    # db에서 몽고_id로 저장된 포스트 find
    created_post = posts_collection.find_one({'_id': result.inserted_id})
    # db id를 json용 str 변환
    created_post['_id'] = str(created_post['_id'])

    return jsonify(created_post), 201

@app.route('/api/posts/<post_id>', methods=['PUT']) # /post/post_id 에서 포스트 update
def update_post(post_id):
    
    object_id= ObjectId(post_id)
    # ★ 한국 시간대(KST) 정의
    # KST = pytz.timezone('Asia/Seoul') 
    
 

    updated_contents={
        'title': request.json.get('title'),
        'content': request.json.get('content'),
        'author': request.json.get('author', 'Unknown'),
        'views': 0, 
        'created_at': utc_time_naive
    }

    result = posts_collection.update_one(
        {'_id': object_id},
        {'$set': updated_contents}
    )

    updated_post=posts_collection.find_one({'_id':object_id})
    updated_post['_id']=str(updated_post['_id'])
    return jsonify(updated_post), 200


@app.route('/api/posts/<post_id>', methods=['DELETE']) # /post/post_id 에서 포스트 delete
def delete_post(post_id):
    object_id= ObjectId(post_id)

    result=posts_collection.delete_one({'_id':object_id}) #삭제작업결과를 반환
    
    return '', 204


if __name__ == '__main__':
    # 디버그 모드로 서버 실행 (코드 수정 시 자동 재시작)
    app.run(debug=True)