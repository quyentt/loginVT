/*----------------------------------------------
--Author: nnthuong
--Phone: 01692602793
--Date of created: 17/05/2018
--Input: 
--Output:
--API URL: SMS_DoiTuong
--Note:
--Updated by:
--Date of updated:
----------------------------------------------*/
function TinNhanDiem() { };
TinNhanDiem.prototype = {
    valid_TND: [],
    html_TND: {},
    input_TND: {},
    dtTinNhan: '',

    init: function () {
        var me = this;
        /*------------------------------------------
		--Discription: Initial system
		-------------------------------------------*/
        edu.system.page_load();
        /*------------------------------------------
		--Discription: config DoiTuong
		-------------------------------------------*/
        me.input_TND = {
            table_id: "tblTinNhanDiem",
            strTieuDe: "txtTieuDe",
            strHocKy: "txtHocKy",
            strNguoiThucHien_Id: edu.system.userId,
            strLoaiTin_Id: "DIEM",
            strKyHieuPhanCach: "txtKyTuPhanCach",
            strTuKhoa_Search: "txtTuKhoa_TinNhanDiem",
        };
        me.valid_TND = [
            { "MA": me.input_TND.strTieuDe, "THONGTIN1": "1" },
            { "MA": me.input_TND.strHocKy, "THONGTIN1": "1" },
            { "MA": me.input_TND.strKyHieuPhanCach, "THONGTIN1": "1" },
			//1-empty, 2-float, 3-int, 4-date, seperated by "#" character...
        ];

        /*------------------------------------------
		--Discription: Action_main DoiTuong
		--Order: thêm/xóa/sửa/tìm kiếm/tải lại/khác
		-------------------------------------------*/
        $(document).delegate('a[href="#tab2_diemdatao"]', 'click', function () {
            //Load 1 lan khi click ao tab
            if (me.dtTinNhan.length == 0) {
                me.getList_TinNhan();
            }
        });
        $("#btnSave_KhoiTaoDiem").click(function () {
            var valid = edu.util.checkInputForm_Valid(me.valid_TND);
            if (valid == true) {
                me.TaoHangDoi_Diem_TuDong();
            }
        });
        $("#btnRefresh_TinNhanDiem").click(function () {
            me.getList_TinNhan();
        });
        $("#btnRewite_KhoiTaoDiem").click(function () {
            me.rewrite();
        });
        $("#btnSearch_Diem").click(function () {
            me.getList_TinNhan();
        });
        /*------------------------------------------
		--Discription: Load Select DoiTuong
		-------------------------------------------*/
    },
    rewrite: function () {
        //reset id
        var me = this;
        //
        var arrId = ["txtTieuDe", "txtHocKy", "txtKyTuPhanCach"];
        edu.util.resetValByArrId(arrId);
    },
    /*------------------------------------------
	--Discription: ThongBao
	-------------------------------------------*/
    TaoHangDoi_Diem_TuDong: function () {
        var me = this;
        var obj_notify = {};
        //--Edit
        var obj_save = {
            'action': 'SMS_NhiemVu_HangDoi/TaoHangDoi_Diem_TuDong',
            
            'strTieuDe': edu.util.getValById(me.input_TND.strTieuDe),
            'strHocKy': edu.util.getValById(me.input_TND.strHocKy),
            'strNguoiThucHien_Id': me.input_TND.strNguoiThucHien_Id,
            'strLoaiTin_Id': me.input_TND.strLoaiTin_Id,
            'strKyHieuPhanCach': edu.util.getValById(me.input_TND.strKyHieuPhanCach),
            'strHeDaoTao_Ma': "",
            'strKhoaDaoTao_Ma': "",
            'strNganhDaoTao_Ma': ""
        };
        //default
        
        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    edu.system.alert("Khởi tạo dữ liệu thành công, vui lòng chạy tiến trình trên thanh taskbar!");
                    edu.extend.getList_HangDoi();
                }
                else {
                    edu.system.alert("SMS_NhiemVu_HangDoi/TaoHangDoi_Diem_TuDong: " + data.Message, "w");
                }
                
            },
            error: function (er) {
                
                edu.system.alert("SMS_NhiemVu_HangDoi/TaoHangDoi_Diem_TuDong (er): " + JSON.stringify(er), "w");
            },
            type: "POST",
            action: obj_save.action,
            
            contentType: true,
            data: obj_save,
            fakedb: [
            ]
        }, false, false, false, null);
    },
    getList_TinNhan: function () {
        var me = this;

        //--Edit
        var obj_list = {
            'action': 'SMS_QuanLyTinNhan/LayDanhSach',
            
            'strSMS_DoiTuong_Id': "",
            'strTinhTrang_Id': 0,//1 da gui, 0 chua gui, -1 da gui nhung loi
            'strLoaiTin_Id': me.input_TND.strLoaiTin_Id,
            'iChiLayKhiConTien': 1,// 1 con tien, 0 khong con tien
            'strNguoiThucHien_Id': "",
            'strTuKhoa': edu.util.getValById(me.input_TND.strTuKhoa_Search),
            'pageIndex': edu.system.pageIndex_default,
            'pageSize': edu.system.pageSize_default,
        }

        
        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    if (edu.util.checkValue(data.Data)) {
                        me.dtTinNhan = data.Data;
                        me.genTable_TinNhan(data.Data, data.Pager);
                    }
                }
                else {
                    edu.system.alert("SMS_QuanLyTinNhan/LayDanhSach: " + data.Message, "w");
                }
                
            },
            error: function (er) {
                
                edu.system.alert("SMS_QuanLyTinNhan/LayDanhSach (er): " + JSON.stringify(er), "w");
            },
            type: "GET",
            action: obj_list.action,
            
            contentType: true,
            data: obj_list,
            fakedb: [

            ]
        }, false, false, false, null);
    },
    genTable_TinNhan: function (data, iPager) {
        var me = this;
        $("#tab2_total_tnd").html(iPager);
        var jsonForm = {
            strTable_Id: me.input_TND.table_id,
            aaData: data,
            bPaginate: {
                strFuntionName: "main_doc.TinNhanDiem.getList_TinNhan()",
                iDataRow: iPager,
            },
            sort: true,
            colPos: {
                left: [2, 4, 5],
                center: [1, 3],
                fix: [0]
            },
            aoColumns: [
                {
                    "mDataProp": "SMS_DOITUONG_MASO"
                },
                {
                    "mRender": function (nRow, aData) {
                        var strHoTen = edu.util.returnEmpty(aData.SMS_DOITUONG_HODEM) + " " + edu.util.returnEmpty(aData.SMS_DOITUONG_TEN);
                        return '<span>' + strHoTen + '</span>';
                    }
                },
                {
                    "mDataProp": "SODIENTHOAI"
                },
                {
                    "mDataProp": "TIEUDE"
                },
                {
                    "mDataProp": "NOIDUNG"
                }
            ]
        };
        edu.system.loadToTable_data(jsonForm);
        /*III. Callback*/
    },
}