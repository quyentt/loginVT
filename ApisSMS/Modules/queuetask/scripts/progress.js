/*----------------------------------------------
--Author: nnthuong
--Phone: 0169 260 2793
--Date of created: 06/11/2018
--Input:
--Output:
--Note:
----------------------------------------------*/
function Progress() { };
Progress.prototype = {
    dtListQueue: '',

    init: function () {
        var me = this;
        /*------------------------------------------
		--Discription: Initial system
		-------------------------------------------*/
        edu.system.page_load();
        /*------------------------------------------
		--Discription: config
		-------------------------------------------*/
        me.getList_HangDoi();

        $("#btnRefresh").click(function () {
            me.getList_HangDoi();
        });
        //auto complete NamHoc, Hocky, DotHoc and searh html
        $("#txtQuickSearch").on("keyup", function () {
            var value = $(this).val().toLowerCase();
            $("#tbldataQueueTask tbody tr").filter(function () {
                $(this).toggle($(this).text().toLowerCase().indexOf(value) > -1)
            }).css("color", "red");
        });
    },
    getList_HangDoi: function () {
        var me = this;

        var strLoaiNhiemVu_Id = "";
        var strNguoiThucHien_Id = edu.system.userId;
        var strTuKhoa = "";
        var pageIndex = 1;
        var pageSize = 1000;

        
        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    var myResult = JSON.stringify(data.Data);
                    var dtResult = $.parseJSON(myResult);
                    me.dtListQueue = dtResult;
                    me.genTable_HangDoi();
                }
                else {
                    console.log(data.Message);
                }
                
            },
            error: function (er) {
                
            },
            type: 'GET',
            action: 'CMS_HangDoiTuTao/LayDanhSach',
            
            contentType: true,
            data: {
                'strLoaiNhiemVu_Id': strLoaiNhiemVu_Id,
                'strNguoiThucHien_Id': strNguoiThucHien_Id,// phai co trong csdl
                'strTuKhoa': strTuKhoa,
                'pageIndex': pageIndex,
                'pageSize': pageSize
            },
            fakedb: [

            ]
        }, false, false, false, null);
    },
    genTable_HangDoi: function () {
        var me = this;
        $("#tbldataQueueTask tbody").html("");
        var stt = 0;
        var strTenLop = "";
        var strNgayKetThuc = "";
        var strTenHocPhan = "";
        var html_row_span = "";
        var iTinhTrang = "";
        var color = "";

        if (me.dtListQueue.length > 0) {
            for (var lhp = 0; lhp < me.dtListQueue.length; lhp++) {
                stt++;
                html_row_span += "<tr>";
                html_row_span += "<td style='text-align:center'>" + stt + "</td>";
                html_row_span += "<td style='text-align:left'>" + me.dtListQueue[lhp].TEN + "</td>";
                html_row_span += "<td style='text-align:left'>" + me.dtListQueue[lhp].NGUOITHUCHIEN_TENDAYDU + "</td>";
                html_row_span += "<td style='text-align:center'>" + me.dtListQueue[lhp].NGAYTAO_DD_MM_YYYY_HHMMSS + "</td>";
                html_row_span += "<td style='text-align:center'>" + me.dtListQueue[lhp].TONGDULIEUCANTHUCHIEN + "</td>";
                html_row_span += "<td style='text-align:center'>" + me.dtListQueue[lhp].TONGDULIEUDAHOANTHANH + "</td>";
                if (me.dtListQueue[lhp].TONGDULIEUCANTHUCHIEN == me.dtListQueue[lhp].TONGDULIEUDAHOANTHANH) {
                    iTinhTrang = "Đã hoàn thành";
                    color = "blue";
                }
                else {
                    iTinhTrang = "Chưa hoàn thành";
                    color = "red";
                }
                html_row_span += "<td style='text-align:center; color: " + color + "'>" + iTinhTrang + "</td>";
                html_row_span += "</tr>";
            }
            $("#tbldataQueueTask tbody").append(html_row_span);
            html_row_span = "";

        }
        else {
            $("#tbldataDTDuocKS tbody").append("<tr><td colspan = '6'>Không có dữ liệu tìm kiếm</td></tr>");
            console.log("Not found data!");
        }
        
    },
};