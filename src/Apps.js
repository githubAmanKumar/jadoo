import React from 'react'

function Apps() {
  return (
    <>
    //////////route//////////
<?php

use App\Http\Controllers\Controller;
use App\Http\Controllers\StudentController;
use App\Models\Student;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/student', [StudentController::class , 'view']);
Route::post('/student', [StudentController::class , 'store']);
Route::get('/student/list', [StudentController::class,'list']);
Route::put('/student/{id}',[StudentController::class , 'update']);
Route::delete('/student/{id}',[StudentController::class , 'destroy']);

//////////controller///////////////

<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Models\Student;
use GuzzleHttp\Promise\Create;
use Illuminate\Http\Request;

class StudentController extends Controller
{

    public function view(){
        $data = Course::all();
        return view('view', ['data' => $data]);
    }

    public function list(){
        return response()->json(Student::with('course')->get());
    }
    public function store(Request $request){

        $data = $request->validate([
            'name' => 'required|string',
            'email' => 'required|string',
            'course_id' => 'required|string'
        ]);
          Student::create($data);
        return response()->json(['message' => 'student added successfully']);
    }

    public function update(Request $request , Student $id){

        $data = $request->validate([
            'name' => 'required|string',
            'email' => 'required|string',
            'course_id' => 'required|string'
        ]);
          $id->update($data);
        return response()->json(['message' => 'student updated successfully']);
    }

    public function destroy( Student $id){
      $id->delete($id);
      return response()->json(['message' => 'Student deleted successfully']);
    }
}

///////////////////view//////////////////

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title></title>
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <script src="https://code.jquery.com/jquery-4.0.0.min.js"
        integrity="sha256-OaVG6prZf4v69dPg6PhVattBXkcOWQB62pdZ3ORyrao=" crossorigin="anonymous"></script>
    <style>
        #edit-div {
            display: none;
        }
    </style>
</head>

<body>
    <input type="hidden" id="id">
    Name<input type="text" id="name"><br>
    Email<input type="text" id="email"><br>
    Course<select id="course_id">
        <option value="" selected disabled>select course</option>
        @foreach ($data as $content)
            <option value="{{ $content->id }}">
                {{  $content->course_name }}
            </option>
        @endforeach
    </select>
    <input type="submit" id="create-btn" value="Create">

    <table border="1">
        <tbody id="rows"></tbody>
    </table>
    <div id="edit-div">
        <input type="hidden" id="eid">
        Name<input type="text" id="ename"><br>
        Email<input type="text" id="eemail"><br>
        Course<select id="ecourse_id">
            <option value="" selected disabled>select course</option>
            @foreach ($data as $content)
                <option value="{{ $content->id }}">
                    {{  $content->course_name }}
                </option>
            @endforeach
        </select>
        <input type="submit" id="update-btn" value="Update">
    </div>
    <Script>
        $(document).ready(function () {

            $.ajaxSetup({
                headers: { 'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content') }
            });

            loadtable();

            function loadtable() {
                $.ajax({
                    url: '/student/list',
                    type: 'GET',
                    success: function (data) {
                        var html = '<tr>' + '<td>' + 'Name' + '</td>' +
                            '<td>' + 'Email' + '</td>' +
                            '<td>' + 'Course' + '</td>' +
                            '<td>' + 'Edit' + '</td>' +
                            '<td>' + 'Delete' + '</td>' +
                            '</td></tr>';
                        $.each(data, function (i, s) {
                            html += '<tr>' +
                                '<td>' + s.name + '</td>' +
                                '<td>' + s.email + '</td>' +
                                '<td>' + s.course.course_name + '</td>' +
                                '<td>' + '<button id="edit-btn" data-id="' + s.id + '" data-name="' + s.name + '" data-email="' + s.email + '" data-course_id="' + s.course_id + '">Edit</button>' + '</td>' +
                                '<td>' + '<button id="delete-btn" data-id="' + s.id + '">Delete</button>' +
                                '</td></tr>';
                        });
                        $('#rows').html(html);
                    }
                });
            }
            $('#create-btn').click(function (e) {
                e.preventDefault();
                var name = $('#name').val();
                var email = $('#email').val();
                var course_id = $('#course_id').val();
                $.ajax({
                    url: '/student',
                    type: 'POST',
                    data: { name: name, email: email, course_id: course_id },
                    success: function (data) {
                        $('#id,#name,#email,#course_id').val('');
                        loadtable();
                        alert(data.message);
                    }
                });
            });
            $(document).on('click', '#edit-btn', function () {
                $('#edit-div').show();
                $('#eid').val($(this).data('id'));
                $('#ename').val($(this).data('name'));
                $('#eemail').val($(this).data('email'));
                $('#ecourse_id').val($(this).data('course_id'));
            });
            $('#update-btn').click(function (e) {
                e.preventDefault();
                $('#edit-div').hide();
                var id = $('#eid').val();
                var name = $('#ename').val();
                var email = $('#eemail').val();
                var course_id = $('#ecourse_id').val();

                $.ajax({
                    url: '/student/' + id,
                    type: 'PUT',
                    data: { id: id, name: name, email: email, course_id: course_id },
                    success: function (data) {
                        loadtable();
                        console.log(data.message);
                    },
                    error: function (xhr) {
                        console.log(xhr.responseJSON.errors);
                    }
                });
                //loadtable();
            })
            $(document).on('click', '#delete-btn', function () {
                var id = $(this).data('id');
                $.ajax({
                    url: '/student/' + id,
                    type: 'Delete',
                    data: { id: id },
                    success: function (data) {
                        alert(data.message);
                    },
                    error: function (xhr) {
                        console.log(xhr.responseJSON.errors);
                    }
                });
                loadtable();
            })
        });
    </Script>
</body>

</html>

////////Models////////////////
/////////////////Student////////////////

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;



class Student extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'email',
        'course_id'
    ];

    public function course(){
          return $this->belongsTo(Course::class);
    }
}
/////////////////course///////////////////

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Course extends Model
{
    use HasFactory;

    protected $fillable = [
        'cousre_name'
    ];

    public function student(){
        return $this->hasMany(Student::class);
    }
}
    </>
  )
}

export default Apps